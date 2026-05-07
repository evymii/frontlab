import { Schema, model } from 'mongoose'

const itemSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    body: { type: String, required: true, trim: true, minlength: 10 },
  },
  { timestamps: true }
)

export const Item = model('Item', itemSchema)
