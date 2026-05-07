import { useState } from 'react'
import Button from '../components/ui/Button'
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card'
import Input from '../components/ui/Input'

function Section({ title, children }) {
  return (
    <section className="mb-12">
      <h2 className="font-bebas text-3xl text-blue tracking-widest mb-6 border-b-2 border-blue pb-2">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }) {
  return (
    <div className="mb-6">
      <p className="font-bebas text-xs tracking-widest text-gray-500 mb-3">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

function Demo() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('John')
  const [touched, setTouched] = useState(false)

  const emailError =
    touched && email && !email.includes('@') ? 'Зөв имэйл хаяг оруулна уу' : ''

  return (
    <div className="min-h-screen bg-cream px-6 sm:px-12 py-10">
      <header className="mb-12">
        <p className="font-bebas text-xs tracking-widest text-gray-500">
          LAB 4 ✦ UI KIT
        </p>
        <h1 className="font-bebas text-blue text-5xl sm:text-7xl leading-none">
          COMPONENT DEMO
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <Section title="BUTTON / VARIANT">
            <Row label="PRIMARY / SECONDARY / OUTLINE">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
            </Row>
          </Section>

          <Section title="BUTTON / SIZE">
            <Row label="SM / MD / LG">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Row>
          </Section>

          <Section title="BUTTON / STATE">
            <Row label="HOVER / FOCUS / DISABLED / LOADING">
              <Button>Hover me</Button>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </Row>
          </Section>

          <Section title="INPUT">
            <Input
              label="НЭР"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Таны нэр"
              helperText="Албан бүрэн нэрээ оруулна уу"
            />
            <div className="h-4" />
            <Input
              label="ИМЭЙЛ"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setTouched(true)
              }}
              placeholder="email@example.com"
              error={emailError}
            />
            <div className="h-4" />
            <Input
              label="DISABLED"
              value="Засаж болохгүй"
              onChange={() => {}}
              disabled
            />
          </Section>
        </div>

        <div>
          <Section title="CARD / OUTLINED">
            <Card variant="outlined">
              <CardHeader>
                <h3 className="font-bebas text-2xl text-dark">PROJECT ALPHA</h3>
                <p className="text-xs text-gray-500 font-inter">
                  Outlined хувилбар
                </p>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-dark/70 font-inter leading-relaxed">
                  Энэ нь outlined card. Хүрээтэй, цэвэр дизайн. Дотор нь ямар ч
                  контент байж болно.
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm" variant="outline">
                  ДЭЛГЭРЭНГҮЙ
                </Button>
              </CardFooter>
            </Card>
          </Section>

          <Section title="CARD / ELEVATED">
            <Card variant="elevated" onClick={() => alert('Card clicked!')}>
              <CardHeader>
                <h3 className="font-bebas text-2xl text-dark">PROJECT BETA</h3>
                <p className="text-xs text-gray-500 font-inter">
                  Elevated + interactive (дарж үзээрэй)
                </p>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-dark/70 font-inter leading-relaxed">
                  Сүүдэртэй, hover хийх үед өргөгдөнө. onClick prop-той тул
                  курсор pointer болж, дарж болно.
                </p>
              </CardBody>
              <CardFooter>
                <span className="font-bebas text-sm text-blue tracking-widest">
                  VIEW →
                </span>
              </CardFooter>
            </Card>
          </Section>

          <Section title="RESPONSIVE">
            <p className="text-sm font-inter text-dark/70">
              Mobile-д нэг багана, <code className="bg-white px-1">md:</code>{' '}
              breakpoint-аас дээш 2 багана. Цонхоо багасгаж шалгана уу.
            </p>
          </Section>
        </div>
      </div>
    </div>
  )
}

export default Demo
