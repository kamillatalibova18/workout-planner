import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { fetchStats } from '../api';

export default function Stats() {
  const nav = useNavigate();
  const [from, setFrom] = useState('2024-01-01');
  const [to,   setTo]   = useState('2026-12-31');
  const [s, setS] = useState<any>(null);

  useEffect(() => { fetchStats(from, to).then(setS); }, [from, to]);
  if (!s) return <div className="p-6">Загрузка...</div>;

  const max = Math.max(1, ...s.by_type.map((t: any) => t.minutes));

  return (
    <div className="max-w-2xl mx-auto p-6">
      <button onClick={() => nav('/')} className="mb-4 text-blue-600 text-sm">← Назад</button>
      <h1 className="text-xl font-bold mb-4">Статистика</h1>
      
      <div className="flex gap-2 mb-4">
        <input type="date" className="border p-2 rounded" value={from} onChange={e=>setFrom(e.target.value)} />
        <span>—</span>
        <input type="date" className="border p-2 rounded" value={to} onChange={e=>setTo(e.target.value)} />
      </div>

      <div className="bg-blue-50 rounded p-4 mb-6">
        <div>Всего тренировок: <b>{s.total.count}</b></div>
        <div>Общая длительность: <b>{s.total.total_minutes} мин</b></div>
      </div>

      <h2 className="font-semibold mb-2">Распределение по типам</h2>
      <ul className="space-y-2">
        {s.by_type.map((t: any) => (
          <li key={t.type}>
            <div className="flex justify-between text-sm mb-1">
              <span>{t.type}</span>
              <span>{t.count} шт. · {t.minutes} мин</span>
            </div>
            <div className="h-2 bg-gray-200 rounded">
              <div className="h-2 bg-blue-500 rounded" style={{ width: `${(t.minutes / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}