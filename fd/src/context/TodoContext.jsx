import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'lab9:todos'
const TodoContext = createContext(null)

function readFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState(readFromStorage)
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  const filteredTasks =
    filter === 'active'
      ? tasks.filter((t) => !t.completed)
      : filter === 'completed'
        ? tasks.filter((t) => t.completed)
        : tasks

  const totalCount = tasks.length
  const completedCount = tasks.filter((t) => t.completed).length

  const value = {
    tasks,
    filter,
    filteredTasks,
    totalCount,
    completedCount,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  }

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}

export function useTodos() {
  const ctx = useContext(TodoContext)
  if (!ctx) {
    throw new Error('useTodos() must be used inside <TodoProvider>')
  }
  return ctx
}
