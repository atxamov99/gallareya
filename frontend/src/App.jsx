import { Routes, Route, NavLink } from 'react-router-dom';
import TodoPage from './pages/TodoPage';
import GalleryPage from './pages/GalleryPage';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Навбар */}
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            MyApp
          </span>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-medium transition ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`
            }
          >
            ✅ Todo
          </NavLink>
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-medium transition ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`
            }
          >
            🖼️ Галерея
          </NavLink>
        </div>
      </nav>

      {/* Страницы */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<TodoPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
