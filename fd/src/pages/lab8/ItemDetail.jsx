import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getItem } from '../../services/apiClient'
import Spinner from '../../components/lab8/Spinner'
import Button from '../../components/ui/Button/Button'
import Card, { CardBody } from '../../components/ui/Card/Card'

const FAV_KEY = 'lab8:favorites'

function readFavs() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]')
  } catch {
    return []
  }
}

function writeFavs(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list))
}

function ItemDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isFav, setIsFav] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    getItem(id)
      .then((data) => {
        if (!cancelled) setItem(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Item олдсонгүй')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    setIsFav(readFavs().includes(id))

    return () => {
      cancelled = true
    }
  }, [id])

  const toggleFav = () => {
    const favs = readFavs()
    const next = favs.includes(id)
      ? favs.filter((x) => x !== id)
      : [...favs, id]
    writeFavs(next)
    setIsFav(next.includes(id))
  }

  return (
    <div>
      <Link
        to="/items"
        className="font-inter text-sm text-blue hover:underline"
      >
        ← Жагсаалт руу буцах
      </Link>

      <div className="mt-6">
        {loading && <Spinner />}
        {error && !loading && <p className="text-red-600 text-sm">⚠ {error}</p>}

        {item && !loading && !error && (
          <Card variant="elevated">
            <CardBody>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="font-bebas text-4xl text-dark">{item.title}</h1>
                <Button
                  variant={isFav ? 'primary' : 'outline'}
                  size="sm"
                  onClick={toggleFav}
                >
                  {isFav ? '★ ТЭМДЭГЛЭСЭН' : '☆ ТЭМДЭГЛЭХ'}
                </Button>
              </div>
              <p className="font-inter text-dark/80 whitespace-pre-line">
                {item.body}
              </p>
              <p className="font-inter text-xs text-dark/40 mt-6">
                ID: {item._id}
              </p>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  )
}

export default ItemDetail
