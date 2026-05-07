import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { Item } from '../models/Item.model.js'

export async function createItem(req: Request, res: Response) {
  try {
    const { title, body } = req.body
    if (!title || !body) {
      return res.status(400).json({ error: 'title and body are required' })
    }
    const created = await Item.create({ title, body })
    return res.status(201).json(created)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}

export async function getItems(_req: Request, res: Response) {
  try {
    const items = await Item.find().sort({ createdAt: -1 })
    return res.json(items)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}

export async function getItem(req: Request, res: Response) {
  try {
    const id = String(req.params.id)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid id' })
    }
    const item = await Item.findById(id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    return res.json(item)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}
