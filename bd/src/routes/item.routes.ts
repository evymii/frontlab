import { Router } from 'express'
import { createItem, getItem, getItems } from '../controllers/item.controller.js'

const router = Router()

router.post('/', createItem)
router.get('/', getItems)
router.get('/:id', getItem)

export default router
