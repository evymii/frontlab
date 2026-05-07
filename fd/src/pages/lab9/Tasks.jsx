import { useState } from 'react'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

function formatDate(d) {
  return new Date(d).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [filter, setFilter] = useState('all')

  const titleError =
    title.trim().length === 0
      ? 'Title is required'
      : title.trim().length < 3
        ? 'Title must be at least 3 characters'
        : ''
  const isValid = !titleError

  const handleAdd = (e) => {
    e.preventDefault()
    setTouched(true)
    if (!isValid || submitting) return

    setSubmitting(true)
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
    setTitle('')
    setTouched(false)
    setTimeout(() => setSubmitting(false), 200)
  }

  const toggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const remove = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const filtered =
    filter === 'active'
      ? tasks.filter((t) => !t.completed)
      : filter === 'completed'
        ? tasks.filter((t) => t.completed)
        : tasks

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-sm dark:shadow-none dark:border dark:border-gray-800 p-5 flex flex-col gap-4">
      <h1 className="text-center text-base font-bold text-gray-900 dark:text-white">
        Tasks
      </h1>

      <form onSubmit={handleAdd} noValidate className="flex flex-col gap-1.5">
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all placeholder:text-gray-400"
          />
          <button
            type="submit"
            disabled={!isValid || submitting}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-blue text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
          >
            {submitting ? '...' : 'Add'}
          </button>
        </div>
        {touched && titleError && (
          <p className="text-xs text-red-500">{titleError}</p>
        )}
      </form>

      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              filter === f.key
                ? 'bg-blue text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-sm text-gray-500 py-4">
          No tasks yet. Add one above!
        </p>
      )}

      {tasks.length > 0 && filtered.length === 0 && (
        <p className="text-center text-sm text-gray-500 py-4">
          No tasks in this filter.
        </p>
      )}

      {filtered.length > 0 && (
        <div className="flex flex-col gap-2">
          {filtered.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggle(task.id)}
                className="w-4 h-4 rounded border-gray-300 cursor-pointer accent-blue"
              />
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm truncate ${
                    task.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-800 dark:text-gray-100'
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500">
                  {formatDate(task.createdAt)} ·{' '}
                  {task.completed ? 'done' : 'undone'}
                </p>
              </div>
              <button
                onClick={() => remove(task.id)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Tasks
