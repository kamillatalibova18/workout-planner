import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { fetchWorkouts, deleteWorkout, completeWorkout } from './api';

type W = { id:number; title:string; type:string; date:string; duration_minutes:number; completed:boolean };

export default function App() {
  const [list, setList] = useState<W[]>([]);
  const load = () => fetchWorkouts().then(setList);
  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Мои тренировки</h1>
        <div className="flex gap-2">
          <Link to="/new" className="bg-blue-600 text-white px-3 py-2 rounded">+ Новая</Link>
          <Link to="/stats" className="border px-3 py-2 rounded">Статистика</Link>
        </div>
      </div>
      {list.length === 0 && <p className="text-gray-500">Пока нет тренировок.</p>}
      <ul className="space-y-2">
        {list.map(w => (
          <li key={w.id} className="border rounded p-3 flex justify-between items-center">
            <div>
              <div className="font-semibold">{w.title}</div>
              <div className="text-sm text-gray-600">
                {w.type} · {w.date} · {w.duration_minutes} мин
                {w.completed && <span className="ml-2 text-green-600">✓ выполнено</span>}
              </div>
            </div>
            <div className="flex gap-2 text-sm">
              <Link to={`/workout/${w.id}`} className="text-gray-700">Упражнения</Link>
              {!w.completed && (
                <button onClick={() => completeWorkout(w.id).then(load)} className="text-green-600">Выполнено</button>
              )}
              <Link to={`/edit/${w.id}`} className="text-blue-600">Ред.</Link>
              <button onClick={() => deleteWorkout(w.id).then(load)} className="text-red-600">Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}