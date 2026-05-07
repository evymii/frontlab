// LAB 4  Styling  UI
// Button, Card, Input reusable components, responsive grid

import { useState, useEffect, useRef } from 'react'
import MarqueeBar from '../components/MarqueeBar'
import About from '../components/About'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card'

// ── Project card — generic Card composition + dark glass theme ────
function ProjectCard({ title, description, year, tags = [], onView }) {
  return (
    <Card
      onClick={onView}
      className="text-white border border-white/20 bg-white/10 hover:bg-white/20"
    >
      <CardHeader className="flex items-start justify-between border-white/10">
        <h3 className="text-2xl text-white font-bebas">{title}</h3>
        <span className="text-xs text-white/50 font-inter">{year}</span>
      </CardHeader>
      <CardBody>
        <p className="mb-4 text-sm leading-relaxed text-white/80">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs border border-white/30 text-white/70 font-inter"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardBody>
      <CardFooter className="border-white/10">
        <span className="text-sm tracking-widest text-white transition-opacity border-b border-white font-bebas hover:opacity-60">
          VIEW PROJECT →
        </span>
      </CardFooter>
    </Card>
  )
}

// ── Projects data ─────────────────────────────────────────
const PROJECTS = [
  {
    title: 'Movie Web',
    description:
      'TMDB API-тай холбогдсон responsive кино мэдээллийн вэб апп. Advanced search, genre filter, дэлгэрэнгүй мэдээлэл.',
    year: '2025',
    tags: ['Next.js 15', 'TypeScript', 'React 19', 'Tailwind'],
  },
  {
    title: 'ARD Arena',
    description:
      'Блокчейн дээр суурилсан тоглоомын платформ. NFT шагнал, крипто хөрөнгө оруулалт, real-time multiplayer.',
    year: '2025',
    tags: ['Next.js', 'Supabase', 'Wagmi', 'Web3'],
  },
  {
    title: 'Weather Web',
    description:
      'Дэлхийн аль ч хотын цаг агаарын мэдээллийг бодит цагт харуулах веб апп. 2 секундын дотор ачаалагддаг.',
    year: '2024',
    tags: ['Next.js', 'MongoDB', 'shadcn/ui', 'TypeScript'],
  },
]

// ── Hero (Lab 4 хувилбар — fade-in + buttons) ─────────────
function Hero({ onViewProjects, onContact }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative flex flex-col justify-between min-h-screen px-6 py-8 overflow-hidden bg-cream sm:px-12">
      <p className="relative z-10 text-sm tracking-widest text-center">
        by Н.МӨНХПҮРЭВ
      </p>

      <div className="relative z-10 flex items-center justify-center flex-1">
        <p className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 font-bebas text-blue tracking-[0.25em] text-base whitespace-nowrap">
          FULL-STACK ENGINEER
        </p>

        <div
          className={`text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <h1
            className="font-bebas text-blue leading-[0.85]"
            style={{ fontSize: 'clamp(4rem, 18vw, 16rem)' }}
          >
            PORT 20
            <br />
            FOLIO 25
          </h1>
          <div className="flex flex-col justify-center gap-3 mt-8 sm:flex-row sm:gap-4 sm:mt-10">
            <Button size="lg" onClick={onViewProjects}>
              VIEW PROJECTS
            </Button>
            <Button size="lg" variant="outline" onClick={onContact}>
              CONTACT ME
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-2 text-xl font-bebas shrink-0">
          <span className="flex items-center justify-center text-sm border-2 rounded-full w-9 h-9 border-dark">
            N
          </span>
          <span className="flex items-center justify-center text-sm border-2 rounded-full w-9 h-9 border-dark">
            ✦
          </span>
        </div>
        <div className="flex-1 h-px bg-dark opacity-30" />
        <p className="hidden text-xs tracking-widest text-gray-500 shrink-0 sm:block">
          2025 — All rights are reserved
        </p>
      </div>

      <div className="absolute -left-[220px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue rounded-full" />
      <div className="absolute -right-[220px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue rounded-full" />
    </section>
  )
}

// ── Navbar (Lab 4 — interactive version) ─────────────────
const NAV_LINKS = ['About', 'Projects', 'Contact']

function Navbar({ links, activeLink, onSelect }) {
  return (
    <nav className="flex items-center justify-between w-full gap-4 px-6 py-4 border-b sm:px-12 sm:py-5 bg-cream border-black/10">
      <div className="flex items-center gap-2 text-xl font-bebas">
        <span className="flex items-center justify-center w-8 h-8 text-xs border-2 rounded-full border-dark">
          N
        </span>
        <span className="flex items-center justify-center w-8 h-8 text-xs border-2 rounded-full border-dark">
          ✦
        </span>
      </div>
      <ul className="flex flex-wrap justify-end gap-4 list-none sm:gap-8">
        {links.map((link) => (
          <li key={link}>
            <button
              onClick={() => onSelect(link)}
              className={`font-bebas text-sm sm:text-base tracking-widest transition-colors ${
                activeLink === link
                  ? 'text-blue border-b-2 border-blue pb-0.5'
                  : 'text-dark hover:text-blue'
              }`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// ── Projects section ──────────────────────────────────────
const Projects = ({ sectionRef }) => (
  <section
    ref={sectionRef}
    id="projects"
    className="px-6 py-16 bg-blue sm:px-12 sm:py-20 scroll-mt-20"
  >
    <div className="flex items-center gap-4 mb-8 sm:mb-12">
      <p className="text-2xl text-white">✦</p>
      <h2 className="text-4xl text-white font-bebas sm:text-5xl">PROJECTS</h2>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
      {PROJECTS.map((project) => (
        <ProjectCard
          key={project.title}
          {...project}
          onView={() => alert(`Opening ${project.title}…`)}
        />
      ))}
    </div>
  </section>
)

// ── Contact section ───────────────────────────────────────
function Contact({ sectionRef }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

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

  const handleChange = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    setSending(true)
    await new Promise((r) => setTimeout(r, 900))
    setSending(false)
    alert('Мессеж илгээгдлээ! ✦')
    setForm({ name: '', email: '', message: '' })
    setSubmitted(false)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="px-6 py-16 bg-cream sm:px-12 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-xl mx-auto sm:mx-0">
        <p className="mb-1 text-2xl text-blue">✦</p>
        <h2 className="mb-8 text-4xl font-bebas sm:text-5xl text-blue sm:mb-10">
          CONTACT
        </h2>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6 sm:gap-8"
        >
          <Input
            label="НЭР"
            value={form.name}
            onChange={handleChange('name')}
            placeholder="Таны нэр"
            error={submitted ? errors.name : ''}
          />
          <Input
            label="ИМЭЙЛ"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="email@example.com"
            helperText="Бид зөвхөн хариу илгээхэд ашиглана"
            error={submitted ? errors.email : ''}
          />
          <Input
            label="МЕССЕЖ"
            value={form.message}
            onChange={handleChange('message')}
            placeholder="Та юу хэлэх вэ?"
            error={submitted ? errors.message : ''}
          />
          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              loading={sending}
              disabled={submitted && !isValid}
            >
              {sending ? 'ИЛГЭЭЖ БАЙНА…' : 'ИЛГЭЭХ'}
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}

// ── Lab4 ─────────────────────────────────────────────────
function Lab4() {
  const [activeLink, setActiveLink] = useState('About')
  const projectsRef = useRef(null)
  const contactRef = useRef(null)

  const scrollTo = (ref, link) => {
    setActiveLink(link)
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleNavSelect = (link) => {
    setActiveLink(link)
    if (link === 'Projects')
      projectsRef.current?.scrollIntoView({ behavior: 'smooth' })
    else if (link === 'Contact')
      contactRef.current?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <Navbar
        links={NAV_LINKS}
        activeLink={activeLink}
        onSelect={handleNavSelect}
      />
      <Hero
        onViewProjects={() => scrollTo(projectsRef, 'Projects')}
        onContact={() => scrollTo(contactRef, 'Contact')}
      />
      <MarqueeBar />
      <About />
      <MarqueeBar />
      <Projects sectionRef={projectsRef} />
      <MarqueeBar />
      <Contact sectionRef={contactRef} />
    </div>
  )
}

export default Lab4
