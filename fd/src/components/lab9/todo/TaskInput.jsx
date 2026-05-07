import { useState } from 'react'
import { useTodos } from '../../../context/TodoContext'

function TaskInput() {
  const { addTask } = useTodos()
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTask(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 bg-white outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all placeholder:text-gray-400"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="px-4 py-2 text-sm font-medium rounded-lg bg-blue text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
      >
        Add
      </button>
    </form>
  )
}

export default TaskInput
