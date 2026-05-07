import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button/Button'

function Home() {
  return (
    <div className="text-center py-16">
      <p className="text-blue text-3xl mb-2">✦</p>
      <h1 className="font-bebas text-5xl sm:text-6xl text-dark mb-4">
        MINI CATALOG
      </h1>
      <p className="font-inter text-dark/70 max-w-md mx-auto mb-8">
        Жижиг каталог: API-аас item татаж, шинээр нэмэх, дэлгэрэнгүй харах.
      </p>
      <div className="flex gap-4 justify-center">
        <Link to="/items">
          <Button variant="primary">ITEMS ҮЗЭХ</Button>
        </Link>
        <Link to="/create">
          <Button variant="outline">ШИНЭЭР НЭМЭХ</Button>
        </Link>
      </div>
    </div>
  )
}

export default Home
