import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(formData) {
  const errors = {}

  if (!formData.fullName.trim()) {
    errors.fullName = 'Бүтэн нэрээ оруулна уу'
  } else if (formData.fullName.trim().length < 2) {
    errors.fullName = 'Хамгийн багадаа 2 тэмдэгт'
  }

  if (!formData.email.trim()) {
    errors.email = 'Имэйл хаягаа оруулна уу'
  } else if (!EMAIL_RE.test(formData.email)) {
    errors.email = 'Зөв имэйл хаяг оруулна уу'
  }

  if (!formData.password) {
    errors.password = 'Нууц үг оруулна уу'
  } else if (formData.password.length < 8) {
    errors.password = 'Хамгийн багадаа 8 тэмдэгт'
  } else if (
    !/\d/.test(formData.password) ||
    !/[a-zA-Z]/.test(formData.password)
  ) {
    errors.password = 'Үсэг ба тоо хоёулаа орсон байх ёстой'
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Нууц үгээ давтан оруулна уу'
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Нууц үг таарахгүй байна'
  }

  if (!formData.agree) {
    errors.agree = 'Та нөхцлийг зөвшөөрөх ёстой'
  }

  return errors
}

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    const next = { ...formData, [name]: type === 'checkbox' ? checked : value }
    setFormData(next)
    console.log('formData →', next)
    if (touched[name]) {
      setErrors(validate(next))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched({ ...touched, [name]: true })
    setErrors(validate(formData))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const v = validate(formData)
    setErrors(v)
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
      agree: true,
    })
    if (Object.keys(v).length > 0) return

    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsSubmitting(false)
    setSuccess(true)
  }

  const reset = () => {
    setFormData(INITIAL_FORM)
    setErrors({})
    setTouched({})
    setSuccess(false)
  }

  const showError = (field) => (touched[field] ? errors[field] : '')

  // ── Success UI ──────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-cream flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue flex items-center justify-center">
            <span className="text-white text-4xl">✓</span>
          </div>
          <p className="font-bebas text-xs tracking-widest text-gray-500">
            ROUTE ✦ /register
          </p>
          <h1 className="font-bebas text-blue text-4xl sm:text-6xl leading-none mb-4">
            АМЖИЛТТАЙ!
          </h1>
          <p className="font-inter text-dark/70 mb-8">
            <strong>{formData.fullName}</strong>, бүртгэл амжилттай үүсгэгдлээ.
            <br />
            <span className="text-sm text-dark/50">{formData.email}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={reset} variant="outline">
              ШИНЭ БҮРТГЭЛ
            </Button>
            <Button onClick={() => navigate('/')}>HOME →</Button>
          </div>
        </div>
      </div>
    )
  }

  // ── Form UI ─────────────────────────────────────────
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream px-6 sm:px-12 py-12 sm:py-16">
      <div className="max-w-md mx-auto">
        <p className="font-bebas text-xs tracking-widest text-gray-500">
          ROUTE ✦ /register
        </p>
        <h1 className="font-bebas text-blue text-4xl sm:text-6xl leading-none mb-2">
          REGISTER
        </h1>
        <p className="font-inter text-sm text-dark/60 mb-8">
          Шинэ бүртгэл үүсгэх. Бүх талбар заавал бөглөгдөнө.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6"
        >
          <Input
            name="fullName"
            label="БҮТЭН НЭР"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Жнь: Мөнхпүрэв Н."
            error={showError('fullName')}
          />

          <Input
            name="email"
            label="ИМЭЙЛ"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="email@example.com"
            error={showError('email')}
          />

          <Input
            name="password"
            label="НУУЦ ҮГ"
            type={showPwd ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Хамгийн багадаа 8 тэмдэгт"
            helperText={
              !showError('password') ? '8+ тэмдэгт, үсэг ба тоо орсон' : ''
            }
            error={showError('password')}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="px-2 py-1 font-bebas text-xs tracking-widest text-blue hover:opacity-70"
              >
                {showPwd ? 'HIDE' : 'SHOW'}
              </button>
            }
          />

          <Input
            name="confirmPassword"
            label="НУУЦ ҮГ ДАВТАХ"
            type={showConfirm ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Дээрх нууц үгийг дахин"
            error={showError('confirmPassword')}
            endAdornment={
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="px-2 py-1 font-bebas text-xs tracking-widest text-blue hover:opacity-70"
              >
                {showConfirm ? 'HIDE' : 'SHOW'}
              </button>
            }
          />

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1 w-4 h-4 accent-blue cursor-pointer"
              />
              <span className="text-sm font-inter text-dark/80">
                Би үйлчилгээний нөхцөл болон нууцлалын бодлогыг зөвшөөрч байна
              </span>
            </label>
            {showError('agree') && (
              <p className="text-xs font-inter text-red-500 mt-2 ml-7">
                {showError('agree')}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'БҮРТГЭЖ БАЙНА…' : 'БҮРТГҮҮЛЭХ'}
          </Button>

          <p className="text-center text-sm font-inter text-dark/60">
            Аль хэдийн бүртгэлтэй юу?{' '}
            <Link to="/" className="text-blue underline hover:opacity-70">
              Home руу буцах
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
