import { memo } from 'react'
import { useTodos } from '../../../context/TodoContext'

function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTodos()

  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="w-4 h-4 rounded border-gray-300 cursor-pointer accent-blue"
      />
      <span
        className={`flex-1 text-sm ${
          task.completed ? 'line-through text-gray-400' : 'text-gray-800'
        }`}
      >
        {task.text}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
      >
        Delete
      </button>
    </div>
  )
}

export default memo(TaskItem)
