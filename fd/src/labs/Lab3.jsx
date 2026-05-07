// LAB 3  useEffect
// useEffect, dependency array, cleanup, DOM manipulation

import { useState, useEffect, useRef } from 'react'
import MarqueeBar from '../components/MarqueeBar'
import About from '../components/About'

// Hero — useEffect-ээр fade-in animation нэмэгдсэн
function Hero() {
  const [visible, setVisible] = useState(false)

  // useEffect(fn, []) — component анх render болоход НЭГ УДАА ажиллана
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)

    // Cleanup — component unmount болоход timer-ийг цэвэрлэнэ
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative flex items-center justify-center min-h-screen px-8 overflow-hidden bg-cream">
      <div className="absolute -translate-y-1/2 rounded-full -left-28 top-1/2 w-72 h-72 bg-blue" />
      <div className="absolute -translate-y-1/2 rounded-full -right-28 top-1/2 w-72 h-72 bg-blue" />

      {/* visible state өөрчлөгдөхөд Tailwind class нэмэгдэнэ */}
      <div
        className={`relative z-10 text-center transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p className="mb-4 text-sm tracking-widest">by Н.МӨНХПҮРЭВ</p>
        <h1
          className="leading-none font-bebas text-blue"
          style={{ fontSize: 'clamp(5rem, 18vw, 14rem)' }}
        >
          PORT 20
          <br />
          FOLIO 25
        </h1>
      </div>

      <p className="absolute text-sm tracking-widest -rotate-90 -translate-y-1/2 left-16 top-1/2 font-bebas text-blue whitespace-nowrap">
        FULL-STACK ENGINEER
      </p>
    </section>
  )
}

// ExperienceYears — useEffect + Date-аар тооцсон жилийн тоо
function ExperienceYears() {
  const [years, setYears] = useState(0)

  // useEffect([years]) — years өөрчлөгдөх бүрт ажиллана
  useEffect(() => {
    if (years >= 2) return
    const timer = setTimeout(() => setYears((y) => y + 1), 400)
    return () => clearTimeout(timer)
  }, [years])

  return (
    <div className="py-16 text-center text-white bg-blue">
      <p className="font-bebas text-8xl">{years}+</p>
      <p className="text-xl tracking-widest font-bebas">ЖИЛИЙН ТУРШЛАГА</p>
    </div>
  )
}

// Navbar — Lab 2-ийн хувилбараас авсан
const NAV_LINKS = ['About', 'Projects', 'Contact']

function Navbar({ links, activeLink, onSelect }) {
  return (
    <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-12 py-6">
      <div className="flex items-center gap-2 text-2xl font-bebas">
        <span className="flex items-center justify-center w-8 h-8 text-sm border-2 rounded-full border-dark">
          N
        </span>
        <span className="flex items-center justify-center w-8 h-8 text-sm border-2 rounded-full border-dark">
          ✦
        </span>
      </div>
      <ul className="flex gap-8 list-none">
        {links.map((link) => (
          <li key={link}>
            <button
              onClick={() => onSelect(link)}
              className={`font-bebas text-lg tracking-widest transition-colors ${
                activeLink === link
                  ? 'text-blue border-b-2 border-blue'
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

function Lab3() {
  const [activeLink, setActiveLink] = useState('About')

  return (
    <div>
      <Navbar
        links={NAV_LINKS}
        activeLink={activeLink}
        onSelect={setActiveLink}
      />
      <Hero />
      <MarqueeBar />
      <ExperienceYears />
      <About />
    </div>
  )
}

export default Lab3
