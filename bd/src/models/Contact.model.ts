import { Schema, model } from 'mongoose'

const contactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true, minlength: 5 },
  },
  { timestamps: true }
)

export const Contact = model('Contact', contactSchema)
