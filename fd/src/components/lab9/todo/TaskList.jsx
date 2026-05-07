import { useTodos } from '../../../context/TodoContext'
import TaskItem from './TaskItem'

function TaskList() {
  const { filteredTasks, totalCount, filter } = useTodos()

  if (totalCount === 0) {
    return (
      <p className="text-center text-sm text-gray-500 py-4">
        No tasks yet. Add one above!
      </p>
    )
  }

  if (filteredTasks.length === 0) {
    const msg =
      filter === 'active'
        ? 'No active tasks.'
        : filter === 'completed'
          ? 'No completed tasks yet.'
          : 'No tasks.'
    return <p className="text-center text-sm text-gray-500 py-4">{msg}</p>
  }

  return (
    <div className="flex flex-col gap-2">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}

export default TaskList
