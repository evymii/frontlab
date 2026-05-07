import { memo } from 'react'
import { useFavorites } from '../../context/FavoritesContext'
import Card, { CardBody } from '../ui/Card/Card'

const CATEGORY_STYLES = {
  journey: 'bg-blue/10 text-blue',
  experience: 'bg-dark/10 text-dark',
  tech: 'bg-green-100 text-green-700',
  project: 'bg-purple-100 text-purple-700',
}

const CATEGORY_LABELS = {
  journey: 'JOURNEY',
  experience: 'EXPERIENCE',
  tech: 'TECH STACK',
  project: 'PROJECT',
}

function NoteCard({ note }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const starred = isFavorite(note._id)

  const toggle = () => {
    if (starred) removeFavorite(note._id)
    else addFavorite(note)
  }

  const cat = note.category || 'journey'

  return (
    <Card variant="elevated">
      <CardBody>
        <div className="flex items-start justify-between gap-3 mb-3">
          <span
            className={`px-2 py-1 rounded font-bebas text-[10px] tracking-widest ${CATEGORY_STYLES[cat]}`}
          >
            {CATEGORY_LABELS[cat]}
          </span>
          <button
            onClick={toggle}
            aria-label={starred ? 'Unstar' : 'Star'}
            className={`text-2xl leading-none transition-transform hover:scale-110 cursor-pointer ${
              starred ? 'text-yellow-500' : 'text-dark/30 hover:text-yellow-500'
            }`}
          >
            {starred ? '★' : '☆'}
          </button>
        </div>
        <h3 className="font-bebas text-xl text-dark mb-2">{note.title}</h3>
        <p className="font-inter text-sm text-dark/70 whitespace-pre-line">
          {note.content}
        </p>
      </CardBody>
    </Card>
  )
}

export default memo(NoteCard)
