import { useState } from 'react'
import Button from './ui/Button'
import Input from './ui/Input'
import { createContact } from '../services/apiClient'

function Contact({ sectionRef }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState('')

  const errors = {
    name:
      form.name.trim().length < 2 ? 'Нэр хамгийн багадаа 2 тэмдэгт байна' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? 'Зөв имэйл хаяг оруулна уу'
      : '',
    message:
      form.message.trim().length < 5
        ? 'Мессеж хамгийн багадаа 5 тэмдэгт байна'
        : '',
  }
  const isValid = !errors.name && !errors.email && !errors.message

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    setServerError('')
    if (!isValid) return

    setSending(true)
    try {
      await createContact(form)
      alert('Мессеж илгээгдлээ! ✦')
      setForm({ name: '', email: '', message: '' })
      setSubmitted(false)
    } catch (err) {
      setServerError(err.message || 'Илгээхэд алдаа гарлаа')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-cream px-6 sm:px-12 py-16 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-xl mx-auto sm:mx-0">
        <p className="text-blue text-2xl mb-1">✦</p>
        <h2 className="font-bebas text-4xl sm:text-5xl text-blue mb-8 sm:mb-10">
          CONTACT
        </h2>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6 sm:gap-8"
        >
          <Input
            name="name"
            label="НЭР"
            value={form.name}
            onChange={handleChange}
            placeholder="Таны нэр"
            error={submitted ? errors.name : ''}
          />
          <Input
            name="email"
            label="ИМЭЙЛ"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@example.com"
            helperText="Бид зөвхөн хариу илгээхэд ашиглана"
            error={submitted ? errors.email : ''}
          />
          <Input
            name="message"
            label="МЕССЕЖ"
            value={form.message}
            onChange={handleChange}
            placeholder="Та юу хэлэх вэ?"
            error={submitted ? errors.message : ''}
          />
          {serverError && (
            <p className="text-red-600 text-sm">⚠ {serverError}</p>
          )}
          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              loading={sending}
              disabled={sending || (submitted && !isValid)}
            >
              {sending ? 'ИЛГЭЭЖ БАЙНА…' : 'ИЛГЭЭХ'}
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
