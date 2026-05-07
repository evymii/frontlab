import { NavLink, Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive
      ? 'text-blue'
      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
  }`

function Navbar() {
  const { theme, toggleTheme } = useApp()

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-2xl mx-auto px-5 py-3 flex items-center gap-5">
        <Link
          to="/tasks"
          className="text-sm font-bold text-gray-900 dark:text-white"
        >
          Mini TaskHub
        </Link>

        <div className="flex items-center gap-4 ml-auto">
          <NavLink to="/tasks" className={linkClass}>
            Tasks
          </NavLink>
          <NavLink to="/notes" className={linkClass}>
            Notes
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="px-2.5 py-1 text-sm rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
