import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { query } from '../db.js';
import { workoutSchema } from '../validators.js';

const workouts = new Hono();

workouts.get('/', async (c) => {
  const res = await query('SELECT * FROM workouts ORDER BY date DESC');
  return c.json(res.rows);
});

workouts.post('/', zValidator('json', workoutSchema), async (c) => {
  const d = c.req.valid('json');
  const res = await query(
    `INSERT INTO workouts (title, type, date, duration_minutes, completed)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [d.title, d.type, d.date, d.duration_minutes, d.completed ?? false]
  );
  return c.json(res.rows[0], 201);
});

workouts.put('/:id', zValidator('json', workoutSchema.partial()), async (c) => {
  const d = c.req.valid('json');
  const res = await query(
    `UPDATE workouts SET title=COALESCE($1,title), type=COALESCE($2,type),
     date=COALESCE($3,date), duration_minutes=COALESCE($4,duration_minutes),
     completed=COALESCE($5,completed) WHERE id=$6 RETURNING *`,
    [d.title, d.type, d.date, d.duration_minutes, d.completed, c.req.param('id')]
  );
  if (!res.rows.length) return c.json({ error: 'Not found' }, 404);
  return c.json(res.rows[0]);
});

workouts.delete('/:id', async (c) => {
  await query('DELETE FROM workouts WHERE id=$1', [c.req.param('id')]);
  return c.body(null, 204);
});

workouts.patch('/:id/complete', async (c) => {
  const res = await query(
    'UPDATE workouts SET completed=TRUE WHERE id=$1 RETURNING *',
    [c.req.param('id')]
  );
  return c.json(res.rows[0]);
});

workouts.get('/stats', async (c) => {
  const from = c.req.query('from') || '1970-01-01';
  const to   = c.req.query('to')   || '2100-01-01';
  const total = await query(
    `SELECT COUNT(*)::int AS count, COALESCE(SUM(duration_minutes),0)::int AS total_minutes
     FROM workouts WHERE date BETWEEN $1 AND $2`, [from, to]);
  const byType = await query(
    `SELECT type, COUNT(*)::int AS count, COALESCE(SUM(duration_minutes),0)::int AS minutes
     FROM workouts WHERE date BETWEEN $1 AND $2 GROUP BY type ORDER BY type`, [from, to]);
  return c.json({ total: total.rows[0], by_type: byType.rows });
});

export default workouts;