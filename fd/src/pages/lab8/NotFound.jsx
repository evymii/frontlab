import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button/Button'

function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="font-bebas text-7xl text-blue mb-2">404</p>
      <h1 className="font-bebas text-3xl text-dark mb-4">PAGE NOT FOUND</h1>
      <p className="font-inter text-dark/60 mb-8">
        Хайсан хуудас тань алга байна.
      </p>
      <Link to="/">
        <Button variant="primary">НҮҮР РҮҮ БУЦАХ</Button>
      </Link>
    </div>
  )
}

export default NotFound
