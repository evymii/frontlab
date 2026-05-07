import { useTodos } from '../../../context/TodoContext'

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

function FilterTabs() {
  const { filter, setFilter } = useTodos()

  return (
    <div className="flex gap-2">
      {TABS.map((t) => {
        const active = filter === t.key
        return (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              active
                ? 'bg-blue text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

export default FilterTabs
