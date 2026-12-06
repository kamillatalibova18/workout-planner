import { z } from 'zod';

export const workoutSchema = z.object({
  title: z.string().min(1),
  type: z.enum(['strength', 'cardio', 'running', 'other']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  duration_minutes: z.number().int().positive(),
  completed: z.boolean().optional().default(false),
});

export const exerciseSchema = z.object({
  name: z.string().min(1),
  sets: z.number().int().positive().optional(),
  reps: z.number().int().positive().optional(),
  weight_kg: z.number().positive().optional(),
  order_index: z.number().int().optional().default(0),
});