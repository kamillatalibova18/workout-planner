const B = '/api';

export const fetchWorkouts = () => fetch(`${B}/workouts`).then(r => r.json());
export const fetchWorkout  = (id: number) => fetch(`${B}/workouts/${id}`).then(r => r.json());
export const createWorkout = (d: any) =>
  fetch(`${B}/workouts`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(d) }).then(r => r.json());
export const updateWorkout = (id: number, d: any) =>
  fetch(`${B}/workouts/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(d) }).then(r => r.json());
export const deleteWorkout = (id: number) => fetch(`${B}/workouts/${id}`, { method: 'DELETE' });
export const completeWorkout = (id: number) => fetch(`${B}/workouts/${id}/complete`, { method: 'PATCH' }).then(r => r.json());
export const fetchStats = (from: string, to: string) => fetch(`${B}/workouts/stats?from=${from}&to=${to}`).then(r => r.json());
export const fetchExercises = (wid: number) => fetch(`${B}/exercises/workout/${wid}`).then(r => r.json());
export const addExercise = (wid: number, d: any) =>
  fetch(`${B}/exercises/workout/${wid}`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(d) }).then(r => r.json());
export const deleteExercise = (id: number) => fetch(`${B}/exercises/${id}`, { method: 'DELETE' });