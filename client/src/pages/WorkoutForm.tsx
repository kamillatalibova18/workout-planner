import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { createWorkout, updateWorkout, fetchWorkout } from '../api';

export default function WorkoutForm() {
  const nav = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);
  const [f, setF] = useState({
    title: '', type: 'strength',
    date: new Date().toISOString().slice(0,10),
    duration_minutes: 60,
  });

  useEffect(() => {
    if (editing) fetchWorkout(Number(id)).then((w: any) =>
      setF({ title:w.title, type:w.type, date:w.date.slice(0,10), duration_minutes:w.duration_minutes }));
  }, [id, editing]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) await updateWorkout(Number(id), f);
    else await createWorkout(f);
    nav('/');
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-6 space-y-3">
      <h1 className="text-xl font-bold">{editing ? 'Редактирование' : 'Новая тренировка'}</h1>
      <input className="w-full border p-2 rounded" placeholder="Название"
        value={f.title} onChange={e => setF({...f, title:e.target.value})} required />
      <select className="w-full border p-2 rounded" value={f.type}
        onChange={e => setF({...f, type:e.target.value})}>
        <option value="strength">Силовая</option>
        <option value="cardio">Кардио</option>
        <option value="running">Бег</option>
        <option value="other">Другое</option>
      </select>
      <input type="date" className="w-full border p-2 rounded" value={f.date}
        onChange={e => setF({...f, date:e.target.value})} />
      <input type="number" className="w-full border p-2 rounded" placeholder="Длительность, мин"
        value={f.duration_minutes} onChange={e => setF({...f, duration_minutes:Number(e.target.value)})} />
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editing ? 'Сохранить' : 'Создать'}</button>
        <button type="button" onClick={() => nav('/')} className="border px-4 py-2 rounded">Отмена</button>
      </div>
    </form>
  );
}