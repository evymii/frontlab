import { useState } from 'react'

function Notes() {
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState({ title: '', body: '' })
  const [touched, setTouched] = useState({ title: false, body: false })
  const [submitting, setSubmitting] = useState(false)

  const errors = {
    title:
      form.title.trim().length === 0
        ? 'Title is required'
        : form.title.trim().length < 3
          ? 'Title must be at least 3 characters'
          : '',
    body:
      form.body.trim().length === 0
        ? 'Body is required'
        : form.body.trim().length < 10
          ? 'Body must be at least 10 characters'
          : '',
  }
  const isValid = !errors.title && !errors.body

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    setTouched({ title: true, body: true })
    if (!isValid || submitting) return

    setSubmitting(true)
    const newNote = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      body: form.body.trim(),
    }
    setNotes((prev) => [newNote, ...prev])
    setForm({ title: '', body: '' })
    setTouched({ title: false, body: false })
    setTimeout(() => setSubmitting(false), 200)
  }

  const remove = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-sm dark:shadow-none dark:border dark:border-gray-800 p-5 flex flex-col gap-4">
      <h1 className="text-center text-base font-bold text-gray-900 dark:text-white">
        Notes
      </h1>

      <form onSubmit={handleAdd} noValidate className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Note title..."
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all placeholder:text-gray-400"
          />
          {touched.title && errors.title && (
            <p className="text-xs text-red-500">{errors.title}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={3}
            placeholder="Body (min 10 characters)..."
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all placeholder:text-gray-400 resize-none"
          />
          {touched.body && errors.body && (
            <p className="text-xs text-red-500">{errors.body}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid || submitting}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-blue text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
        >
          {submitting ? 'Adding...' : 'Add note'}
        </button>
      </form>

      {notes.length === 0 && (
        <p className="text-center text-sm text-gray-500 py-4">
          No notes yet. Add one above!
        </p>
      )}

      {notes.length > 0 && (
        <div className="flex flex-col gap-2">
          {notes.map((note) => (
            <div
              key={note.id}
              className="px-3 py-2.5 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                  {note.title}
                </h3>
                <button
                  onClick={() => remove(note.id)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer shrink-0"
                >
                  Delete
                </button>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                {note.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Notes
