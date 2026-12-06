import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { query } from '../db.js';
import { exerciseSchema } from '../validators.js';

const exercises = new Hono();

exercises.get('/workout/:workoutId', async (c) => {
  const res = await query(
    'SELECT * FROM exercises WHERE workout_id=$1 ORDER BY order_index',
    [c.req.param('workoutId')]);
  return c.json(res.rows);
});

exercises.post('/workout/:workoutId', zValidator('json', exerciseSchema), async (c) => {
  const d = c.req.valid('json');
  const res = await query(
    `INSERT INTO exercises (workout_id,name,sets,reps,weight_kg,order_index)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [c.req.param('workoutId'), d.name, d.sets, d.reps, d.weight_kg, d.order_index]);
  return c.json(res.rows[0], 201);
});

exercises.delete('/:id', async (c) => {
  await query('DELETE FROM exercises WHERE id=$1', [c.req.param('id')]);
  return c.body(null, 204);
});

export default exercises;