import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getNotes } from '../../services/apiClient'
import NoteCard from './NoteCard'
import Button from '../ui/Button/Button'
import Spinner from '../lab8/Spinner'

const FILTERS = [
  { key: 'all', label: 'БҮГД' },
  { key: 'journey', label: 'JOURNEY' },
  { key: 'experience', label: 'EXPERIENCE' },
  { key: 'tech', label: 'TECH' },
  { key: 'project', label: 'PROJECT' },
]

function NotesSection({ sectionRef }) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getNotes()
      setNotes(data)
    } catch (err) {
      setError(err.message || 'Алдаа гарлаа')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const filtered =
    filter === 'all' ? notes : notes.filter((n) => n.category === filter)

  return (
    <section
      ref={sectionRef}
      id="notes"
      className="bg-cream px-6 sm:px-12 py-16 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-blue text-2xl mb-1">✦</p>
            <h2 className="font-bebas text-4xl sm:text-5xl text-blue">
              JOURNEY & NOTES
            </h2>
            <p className="font-inter text-sm text-dark/60 mt-2">
              Миний аяллаас хадгалсан товч тэмдэглэлүүд. Таалагдсаныг ★ дарж
              хадгалаарай.
            </p>
          </div>
          <Link to="/notes/new">
            <Button variant="outline" size="sm">
              + ШИНЭ ТЭМДЭГЛЭЛ
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`font-bebas text-xs tracking-widest px-3 py-1 rounded border transition-colors cursor-pointer ${
                filter === f.key
                  ? 'bg-blue text-white border-blue'
                  : 'border-dark/20 text-dark/70 hover:border-blue hover:text-blue'
              }`}
            >
              {f.label}
            </button>
          ))}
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
              {notes.length === 0
                ? 'Одоохондоо тэмдэглэл алга. Эхнийхээ нэмэх үү?'
                : 'Энэ ангилалд тэмдэглэл байхгүй байна.'}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default NotesSection
