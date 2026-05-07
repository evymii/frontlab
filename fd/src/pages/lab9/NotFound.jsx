import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-sm dark:shadow-none dark:border dark:border-gray-800 p-8 flex flex-col items-center gap-3 text-center">
      <p className="text-4xl font-bold text-blue">404</p>
      <h1 className="text-base font-bold text-gray-900 dark:text-white">
        Page not found
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/tasks"
        className="mt-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue text-white hover:opacity-90 transition-opacity"
      >
        Go to Tasks
      </Link>
    </div>
  )
}

export default NotFound
