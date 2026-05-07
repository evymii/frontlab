// LAB 2  Interactive Navbar
//  props, useState, onClick, conditional className

import { useState } from 'react'
import MarqueeBar from '../components/MarqueeBar'
import Hero from '../components/Hero'
import About from '../components/About'

// navLinks — props-оор дамжуулах өгөгдөл
const NAV_LINKS = ['About', 'Projects', 'Contact']

// Navbar — links болон activeLink-ийг props-оор авна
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

      {/* Links — onClick дарахад activeLink өөрчлөгдөнө */}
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

function Lab2() {
  // useState — аль nav link идэвхтэй байгааг санадаг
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
      <About />
    </div>
  )
}

export default Lab2
