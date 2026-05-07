import { Link, useLocation } from 'react-router-dom'
import Button from '../components/ui/Button'

function NotFound() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream flex flex-col items-center justify-center text-center px-6 py-16">
      <p className="font-bebas text-xs tracking-widest text-gray-500">
        ROUTE ✦ {pathname}
      </p>
      <h1
        className="font-bebas text-blue leading-none my-4"
        style={{ fontSize: 'clamp(6rem, 22vw, 18rem)' }}
      >
        404
      </h1>
      <p className="font-inter text-dark/70 max-w-md mb-8">
        Уучлаарай, энэ хуудас байхгүй байна. URL-ээ дахин шалгана уу.
      </p>
      <Link to="/">
        <Button size="lg">← БУЦАХ HOME</Button>
      </Link>
    </div>
  )
}

export default NotFound
