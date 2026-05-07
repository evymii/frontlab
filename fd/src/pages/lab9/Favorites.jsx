import { Link } from 'react-router-dom'
import { useFavorites } from '../../context/FavoritesContext'
import NoteCard from '../../components/lab9/NoteCard'
import Button from '../../components/ui/Button/Button'

function Favorites() {
  const { items, totalCount, clearFavorites } = useFavorites()

  return (
    <section className="bg-cream px-6 sm:px-12 py-16 sm:py-20 min-h-[60vh]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-blue text-2xl mb-1">★</p>
            <h1 className="font-bebas text-4xl sm:text-5xl text-blue">
              ХАДГАЛСАН ТЭМДЭГЛЭЛҮҮД
            </h1>
            <p className="font-inter text-sm text-dark/60 mt-2">
              Та нийт <span className="font-bold text-dark">{totalCount}</span>{' '}
              тэмдэглэл хадгалсан байна.
            </p>
          </div>
          {totalCount > 0 && (
            <Button variant="outline" size="sm" onClick={clearFavorites}>
              БҮГДИЙГ АРИЛГАХ
            </Button>
          )}
        </div>

        {totalCount === 0 ? (
          <div className="text-center py-16">
            <p className="text-6xl mb-4">☆</p>
            <p className="font-inter text-dark/60 mb-6">
              Та одоохондоо тэмдэглэл хадгалаагүй байна.
            </p>
            <Link to="/">
              <Button variant="primary">ТЭМДЭГЛЭЛ ҮЗЭХ</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Favorites
