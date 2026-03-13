import { useState, useEffect } from 'react';

const API = 'http://localhost:3001/api/todos';

const priorityColors = {
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const priorityLabels = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  const fetchTodos = async () => {
    const res = await fetch(API);
    setTodos(await res.json());
  };

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, priority }),
    });
    setText('');
    setPriority('medium');
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await fetch(`${API}/${todo._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchTodos();
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const doneCount = todos.filter((t) => t.completed).length;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">✅ Задачи</h1>
      <p className="text-gray-500 mb-6">
        {doneCount} из {todos.length} выполнено
      </p>

      {/* Форма */}
      <form onSubmit={addTodo} className="flex gap-2 mb-6 flex-wrap">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Новая задача..."
          className="flex-1 min-w-[200px] bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-500"
          required
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="low">🟢 Низкий</option>
          <option value="medium">🟡 Средний</option>
          <option value="high">🔴 Высокий</option>
        </select>
        <button
          type="submit"
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium transition cursor-pointer"
        >
          Добавить
        </button>
      </form>

      {/* Фильтры */}
      <div className="flex gap-2 mb-6">
        {[['all', 'Все'], ['active', 'Активные'], ['done', 'Готовые']].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
              filter === key
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Список */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-gray-600 text-center py-10">Задач нет 🎉</p>
        )}
        {filtered.map((todo) => (
          <div
            key={todo._id}
            className={`flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 group transition ${
              todo.completed ? 'opacity-50' : ''
            }`}
          >
            <button
              onClick={() => toggleTodo(todo)}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition cursor-pointer ${
                todo.completed
                  ? 'bg-indigo-600 border-indigo-600'
                  : 'border-gray-600 hover:border-indigo-500'
              }`}
            >
              {todo.completed && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <span className={`flex-1 text-sm ${todo.completed ? 'line-through text-gray-500' : ''}`}>
              {todo.text}
            </span>

            <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityColors[todo.priority]}`}>
              {priorityLabels[todo.priority]}
            </span>

            <button
              onClick={() => deleteTodo(todo._id)}
              className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition cursor-pointer text-lg"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
