import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createItem } from '../../services/apiClient'
import Input from '../../components/ui/Input/Input'
import Button from '../../components/ui/Button/Button'

function CreateItem() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', body: '' })
  const [touched, setTouched] = useState({ title: false, body: false })
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const errors = {
    title:
      form.title.trim().length === 0
        ? 'Гарчиг шаардлагатай'
        : form.title.trim().length < 3
          ? 'Гарчиг хамгийн багадаа 3 тэмдэгт'
          : '',
    body:
      form.body.trim().length === 0
        ? 'Агуулга шаардлагатай'
        : form.body.trim().length < 10
          ? 'Агуулга хамгийн багадаа 10 тэмдэгт'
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ title: true, body: true })
    if (!isValid) return

    setServerError('')
    setSubmitting(true)
    try {
      await createItem(form)
      navigate('/items')
    } catch (err) {
      setServerError(err.message || 'Хадгалахад алдаа гарлаа')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-xl">
      <p className="text-blue text-2xl mb-1">✦</p>
      <h1 className="font-bebas text-4xl text-dark mb-8">CREATE ITEM</h1>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <Input
          name="title"
          label="ГАРЧИГ"
          value={form.title}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Item-ийн нэр"
          error={touched.title ? errors.title : ''}
        />
        <Input
          name="body"
          label="АГУУЛГА"
          value={form.body}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Дэлгэрэнгүй тайлбар..."
          error={touched.body ? errors.body : ''}
        />

        {serverError && <p className="text-red-600 text-sm">⚠ {serverError}</p>}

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
  )
}

export default CreateItem
