// ============================================================
// LAB 7 — REST API: GET list + POST create
// /api/contacts endpoint-ийг ашигласан жишээ
// (loading / error / empty / success + retry + optimistic UI)
// ============================================================

import { useEffect, useState } from 'react'
import { getContacts, createContact } from '../services/apiClient'
import Button from '../components/ui/Button/Button'
import Input from '../components/ui/Input/Input'
import Card, { CardBody } from '../components/ui/Card/Card'
import Spinner from '../components/lab8/Spinner'

function Lab7() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getContacts()
      setItems(data)
    } catch (err) {
      setError(err.message || 'Алдаа гарлаа')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    setSubmitting(true)
    try {
      const created = await createContact(form)
      setItems((prev) => [created, ...prev])
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setServerError(err.message || 'Хадгалахад алдаа гарлаа')
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  return (
    <div className="min-h-screen px-6 py-12 bg-cream">
      <div className="max-w-3xl mx-auto">
        <p className="mb-1 text-2xl text-blue">✦</p>
        <h1 className="mb-2 text-5xl font-bebas text-dark">LAB 7 — REST API</h1>
        <p className="mb-10 font-inter text-dark/60">
          GET /api/contacts + POST /api/contacts
        </p>

        <Card variant="elevated" className="mb-12">
          <CardBody>
            <h2 className="mb-6 text-2xl font-bebas text-dark">CONTACT INFO</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Input
                name="name"
                label="НЭР"
                value={form.name}
                onChange={handleChange}
                placeholder="Таны нэр"
              />
              <Input
                name="email"
                label="ИМЭЙЛ"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
              <Input
                name="message"
                label="МЕССЕЖ"
                value={form.message}
                onChange={handleChange}
                placeholder="Та юу хэлэх вэ?"
              />
              {serverError && (
                <p className="text-sm text-red-600">⚠ {serverError}</p>
              )}
              <div className="pt-2">
                <Button
                  type="submit"
                  loading={submitting}
                  disabled={submitting}
                >
                  {submitting ? 'ИЛГЭЭЖ БАЙНА…' : 'НЭМЭХ'}
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bebas text-dark">ЖАГСААЛТ</h2>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            ШИНЭЧЛЭХ
          </Button>
        </div>
        {loading && <Spinner />}
        {error && !loading && (
          <div className="flex items-center justify-between p-4 border border-red-200 rounded bg-red-50">
            <p className="text-sm text-red-600">⚠ {error}</p>
            <Button variant="outline" size="sm" onClick={load}>
              ДАХИН АЧААЛАХ
            </Button>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="py-10 text-center text-dark/50">
            <p className="font-inter">байхгүй байна</p>
          </div>
        )}
        {!loading && !error && items.length > 0 && (
          <div className="flex flex-col gap-4">
            {items.map((it) => (
              <Card key={it._id} variant="outlined">
                <CardBody>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bebas text-dark">{it.name}</h3>
                    <span className="text-xs font-inter text-dark/40">
                      {it.email}
                    </span>
                  </div>
                  <p className="text-sm font-inter text-dark/70">
                    {it.message}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Lab7
