import { useTodos } from '../../../context/TodoContext'
import TaskInput from './TaskInput'
import FilterTabs from './FilterTabs'
import TaskList from './TaskList'

function TodoBoard() {
  const { totalCount, completedCount, clearCompleted } = useTodos()

  return (
    <div className="w-full max-w-sm bg-white rounded-xl shadow-sm p-5 flex flex-col gap-4">
      <h1 className="text-center text-base font-bold text-gray-900">
        To-Do list
      </h1>

      <TaskInput />
      <FilterTabs />
      <TaskList />

      {totalCount > 0 && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            {completedCount} of {totalCount} tasks completed
          </span>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-red-500 hover:text-red-600 font-medium cursor-pointer"
            >
              Clear completed
            </button>
          )}
        </div>
      )}

      <p className="text-center text-xs text-gray-400">
        Powered by{' '}
        <a href="#" className="text-blue hover:underline">
          Pinecone academy
        </a>
      </p>
    </div>
  )
}

export default TodoBoard
