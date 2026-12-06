import pg from 'pg';

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL ||
    'postgresql://postgres:8808@localhost:5432/workout_planner',
});

export async function query(text: string, params?: any[]) {
  return pool.query(text, params);
}