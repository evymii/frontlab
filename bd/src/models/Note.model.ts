import { Schema, model } from 'mongoose'

const CATEGORIES = ['journey', 'experience', 'tech', 'project'] as const

const noteSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    content: { type: String, required: true, trim: true, minlength: 5 },
    category: {
      type: String,
      enum: CATEGORIES,
      default: 'journey',
    },
  },
  { timestamps: true }
)

export const Note = model('Note', noteSchema)
