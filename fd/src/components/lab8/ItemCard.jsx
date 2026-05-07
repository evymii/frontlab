import { Link } from 'react-router-dom'
import Card, { CardBody, CardFooter } from '../ui/Card/Card'
import Button from '../ui/Button/Button'

function ItemCard({ item }) {
  const shortBody =
    item.body.length > 80 ? item.body.slice(0, 80) + '…' : item.body

  return (
    <Card variant="elevated">
      <CardBody>
        <h3 className="font-bebas text-xl text-dark mb-2">{item.title}</h3>
        <p className="font-inter text-sm text-dark/70">{shortBody}</p>
      </CardBody>
      <CardFooter>
        <Link to={`/items/${item._id}`}>
          <Button variant="outline" size="sm">
            ДЭЛГЭРЭНГҮЙ
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

export default ItemCard
