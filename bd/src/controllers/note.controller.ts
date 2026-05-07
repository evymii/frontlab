import type { Request, Response } from 'express'
import { Note } from '../models/Note.model.js'

export async function createNote(req: Request, res: Response) {
  try {
    const { title, content, category } = req.body
    if (!title || !content) {
      return res.status(400).json({ error: 'title and content are required' })
    }
    const created = await Note.create({ title, content, category })
    return res.status(201).json(created)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}

export async function getNotes(_req: Request, res: Response) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 })
    return res.json(notes)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: msg })
  }
}
