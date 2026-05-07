import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/register', label: 'Register' },
]

const linkClass = ({ isActive }) =>
  `font-bebas text-sm sm:text-base tracking-widest transition-colors ${
    isActive
      ? 'text-blue border-b-2 border-blue pb-0.5'
      : 'text-dark hover:text-blue'
  }`

function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="w-full bg-cream border-b border-black/10 sticky top-0 z-50">
      <div className="flex justify-between items-center gap-4 px-6 sm:px-12 py-4 sm:py-5">
        <Link to="/" className="flex items-center gap-2 font-bebas text-xl">
          <span className="w-8 h-8 border-2 border-dark rounded-full flex items-center justify-center text-xs">
            N
          </span>
          <span className="w-8 h-8 border-2 border-dark rounded-full flex items-center justify-center text-xs">
            ✦
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden sm:flex flex-wrap justify-end gap-6 sm:gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`w-6 h-0.5 bg-dark transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`w-6 h-0.5 bg-dark transition-opacity ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`w-6 h-0.5 bg-dark transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <ul className="sm:hidden flex flex-col gap-4 px-6 pb-4 list-none border-t border-black/10">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default NavBar
