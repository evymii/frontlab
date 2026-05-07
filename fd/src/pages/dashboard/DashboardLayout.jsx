import { NavLink, Outlet } from 'react-router-dom'

const SIDEBAR_LINKS = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/reports', label: 'Reports' },
  { to: '/dashboard/settings', label: 'Settings' },
]

const linkClass = ({ isActive }) =>
  `block px-4 py-3 font-bebas text-sm tracking-widest border-l-4 transition-colors ${
    isActive
      ? 'border-blue bg-blue/10 text-blue'
      : 'border-transparent text-dark/70 hover:text-blue hover:border-blue/40'
  }`

function DashboardLayout() {
  return (
    <div className="bg-cream min-h-[calc(100vh-4rem)]">
      <div className="px-6 sm:px-12 pt-10 sm:pt-12">
        <p className="font-bebas text-xs tracking-widest text-gray-500">
          ROUTE ✦ /dashboard/*
        </p>
        <h1 className="font-bebas text-blue text-4xl sm:text-6xl leading-none mb-6 sm:mb-8">
          DASHBOARD
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 px-6 sm:px-12 pb-16">
        <aside className="border-y md:border md:border-l-0 border-black/10 bg-white">
          <nav className="flex md:flex-col">
            {SIDEBAR_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <section className="bg-white border border-black/10 p-6 sm:p-8 min-h-[300px]">
          <Outlet />
        </section>
      </div>
    </div>
  )
}

export default DashboardLayout
