import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createNote } from '../../services/apiClient'
import Input from '../../components/ui/Input/Input'
import Button from '../../components/ui/Button/Button'

const CATEGORIES = [
  { value: 'journey', label: 'JOURNEY' },
  { value: 'experience', label: 'EXPERIENCE' },
  { value: 'tech', label: 'TECH STACK' },
  { value: 'project', label: 'PROJECT' },
]

function NoteCreate() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'journey',
  })
  const [touched, setTouched] = useState({ title: false, content: false })
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const errors = {
    title:
      form.title.trim().length === 0
        ? 'Гарчиг шаардлагатай'
        : form.title.trim().length < 3
          ? 'Хамгийн багадаа 3 тэмдэгт'
          : '',
    content:
      form.content.trim().length === 0
        ? 'Агуулга шаардлагатай'
        : form.content.trim().length < 5
          ? 'Хамгийн багадаа 5 тэмдэгт'
          : '',
  }
  const isValid = !errors.title && !errors.content

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ title: true, content: true })
    if (!isValid) return

    setServerError('')
    setSubmitting(true)
    try {
      await createNote(form)
      navigate('/')
    } catch (err) {
      setServerError(err.message || 'Хадгалахад алдаа гарлаа')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="bg-cream px-6 sm:px-12 py-16 min-h-[60vh]">
      <div className="max-w-xl mx-auto">
        <Link to="/" className="font-inter text-sm text-blue hover:underline">
          ← Буцах
        </Link>

        <div className="mt-6">
          <p className="text-blue text-2xl mb-1">✦</p>
          <h1 className="font-bebas text-4xl text-dark mb-2">ШИНЭ ТЭМДЭГЛЭЛ</h1>
          <p className="font-inter text-sm text-dark/60 mb-8">
            Аяллын тухай товч тэмдэглэл нэмэх.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <Input
              name="title"
              label="ГАРЧИГ"
              value={form.title}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Жишээ нь: First React component"
              error={touched.title ? errors.title : ''}
            />

            <div className="flex flex-col gap-2">
              <label className="font-bebas text-sm tracking-widest text-gray-500">
                АНГИЛАЛ
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() =>
                      setForm((f) => ({ ...f, category: c.value }))
                    }
                    className={`font-bebas text-xs tracking-widest px-3 py-2 rounded border transition-colors cursor-pointer ${
                      form.category === c.value
                        ? 'bg-blue text-white border-blue'
                        : 'border-dark/20 text-dark/70 hover:border-blue hover:text-blue'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="content"
                className="font-bebas text-sm tracking-widest text-gray-500"
              >
                АГУУЛГА
              </label>
              <textarea
                id="content"
                name="content"
                value={form.content}
                onChange={handleChange}
                onBlur={handleBlur}
                rows={6}
                placeholder="Юу сурсан вэ? Юу хийсэн вэ?"
                className={`bg-transparent border-b py-3 text-sm font-inter outline-none resize-none transition-colors placeholder:text-gray-300 ${
                  touched.content && errors.content
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-gray-400 focus:border-blue'
                }`}
              />
              {touched.content && errors.content && (
                <p className="text-xs text-red-500 font-inter">
                  {errors.content}
                </p>
              )}
            </div>

            {serverError && (
              <p className="text-red-600 text-sm">⚠ {serverError}</p>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                loading={submitting}
                disabled={!isValid || submitting}
              >
                {submitting ? 'ХАДГАЛЖ БАЙНА…' : 'ХАДГАЛАХ'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default NoteCreate
