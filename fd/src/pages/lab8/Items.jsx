import { useEffect, useState } from 'react'
import { getItems } from '../../services/apiClient'
import ItemCard from '../../components/lab8/ItemCard'
import Spinner from '../../components/lab8/Spinner'
import Input from '../../components/ui/Input/Input'
import Button from '../../components/ui/Button/Button'

function Items() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getItems()
      setItems(data)
    } catch (err) {
      setError(err.message || 'Алдаа гарлаа')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  // 300ms debounce
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(t)
  }, [search])

  const q = debouncedSearch.trim().toLowerCase()
  const filtered = q
    ? items.filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.body.toLowerCase().includes(q)
      )
    : items

  return (
    <div>
      <div className="mb-8">
        <p className="text-blue text-2xl mb-1">✦</p>
        <h1 className="font-bebas text-4xl text-dark mb-6">ITEMS</h1>
        <Input
          name="search"
          label="ХАЙХ"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Гарчиг эсвэл агуулгаар хайх..."
        />
      </div>

      {loading && <Spinner />}

      {error && !loading && (
        <div className="bg-red-50 border border-red-200 rounded p-4 flex items-center justify-between">
          <p className="text-red-600 text-sm">⚠ {error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            ДАХИН АЧААЛАХ
          </Button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-12 text-dark/50">
          <p className="font-inter">
            {q
              ? `"${q}" гэсэн хайлтад тохирох item олдсонгүй.`
              : 'Одоохондоо item байхгүй байна.'}
          </p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Items
