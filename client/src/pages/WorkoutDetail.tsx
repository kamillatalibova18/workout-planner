import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { fetchExercises, addExercise, deleteExercise } from '../api';

type E = { id:number; name:string; sets?:number; reps?:number; weight_kg?:number };

export default function WorkoutDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const wid = Number(id);
  const [list, setList] = useState<E[]>([]);
  const [name, setName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  const load = () => fetchExercises(wid).then(setList);
  useEffect(() => { load(); }, [wid]);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await addExercise(wid, {
      name,
      sets: sets ? Number(sets) : undefined,
      reps: reps ? Number(reps) : undefined,
      weight_kg: weight ? Number(weight) : undefined,
    });
    setName(''); setSets(''); setReps(''); setWeight('');
    load();
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <button onClick={() => nav('/')} className="mb-4 text-blue-600 text-sm">← Назад</button>
      <h1 className="text-xl font-bold mb-4">Упражнения тренировки #{wid}</h1>
      
      <form onSubmit={add} className="grid grid-cols-4 gap-2 mb-4">
        <input className="border p-2 rounded col-span-4" placeholder="Название упражнения" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="border p-2 rounded" placeholder="Подходы" value={sets} onChange={e=>setSets(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Повторы" value={reps} onChange={e=>setReps(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Вес, кг" value={weight} onChange={e=>setWeight(e.target.value)} />
        <button className="bg-blue-600 text-white rounded py-2">Добавить</button>
      </form>

      <ul className="space-y-2">
        {list.map(x => (
          <li key={x.id} className="border rounded p-2 flex justify-between">
            <span>{x.name} {x.sets && `· ${x.sets}×${x.reps}`} {x.weight_kg && `· ${x.weight_kg} кг`}</span>
            <button onClick={() => deleteExercise(x.id).then(load)} className="text-red-600 text-sm">Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}