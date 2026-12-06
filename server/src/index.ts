import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import workouts from './routes/workouts.js';
import exercises from './routes/exercises.js';

const app = new Hono();

app.use('*', cors({ origin: 'http://localhost:5173' }));

app.get('/', (c) => c.json({ up: true }));

app.route('/api/workouts', workouts);
app.route('/api/exercises', exercises);

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`Server on http://localhost:${info.port}`);
});