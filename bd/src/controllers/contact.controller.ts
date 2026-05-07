import type { Request, Response } from 'express'
import { Contact } from '../models/Contact.model.js'

export async function createContact(req: Request, res: Response) {
  try {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, message are required' })
    }

    const created = await Contact.create({ name, email, message })
    return res.status(201).json(created)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}

export async function getContacts(_req: Request, res: Response) {
  try {
    const items = await Contact.find().sort({ createdAt: -1 })
    return res.json(items)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}
