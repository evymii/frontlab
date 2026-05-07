// LAB 8 list + detail + create + search)
// Routes: /, /items, /items/:id, /create,

import { Routes, Route } from 'react-router-dom'
import AppLayout from '../components/lab8/AppLayout'
import Home from '../pages/lab8/Home'
import Items from '../pages/lab8/Items'
import ItemDetail from '../pages/lab8/ItemDetail'
import CreateItem from '../pages/lab8/CreateItem'
import NotFound from '../pages/lab8/NotFound'

function Lab8() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="items" element={<Items />} />
        <Route path="items/:id" element={<ItemDetail />} />
        <Route path="create" element={<CreateItem />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default Lab8
