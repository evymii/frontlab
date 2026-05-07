import { useState, useEffect } from 'react'
import Button from './ui/Button'

function Hero({ onViewProjects, onContact }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen bg-cream flex flex-col justify-between px-6 sm:px-12 py-8 overflow-hidden">
      <p className="text-center text-sm tracking-widest relative z-10">
        by Н.МӨНХПҮРЭВ
      </p>

      <div className="flex-1 flex items-center justify-center relative z-10">
        <p className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 font-bebas text-blue tracking-[0.25em] text-base whitespace-nowrap">
          FULL-STACK ENGINEER
        </p>

        <div
          className={`text-center transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h1
            className="font-bebas text-blue leading-[0.85]"
            style={{ fontSize: 'clamp(4rem, 18vw, 16rem)' }}
          >
            PORT 20
            <br />
            FOLIO 25
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 sm:mt-10">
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
        <div className="flex items-center gap-2 font-bebas text-xl shrink-0">
          <span className="w-9 h-9 border-2 border-dark rounded-full flex items-center justify-center text-sm">
            N
          </span>
          <span className="w-9 h-9 border-2 border-dark rounded-full flex items-center justify-center text-sm">
            ✦
          </span>
        </div>
        <div className="flex-1 h-px bg-dark opacity-30" />
        <p className="text-xs text-gray-500 tracking-widest shrink-0 hidden sm:block">
          2025 — All rights are reserved
        </p>
      </div>

      <div className="absolute -left-[220px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue rounded-full" />
      <div className="absolute -right-[220px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue rounded-full" />
    </section>
  )
}

export default Hero
