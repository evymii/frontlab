import { NavLink, Outlet } from 'react-router-dom'

function AppLayout() {
  const linkBase = 'font-bebas tracking-widest text-sm transition-colors px-1'
  const linkClass = ({ isActive }) =>
    isActive
      ? `${linkBase} text-blue border-b-2 border-blue`
      : `${linkBase} text-dark hover:text-blue`

  return (
    <div className="min-h-screen bg-cream">
      <nav className="border-b border-dark/10 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-6">
          <p className="font-bebas text-blue text-2xl">✦ MINI CATALOG</p>
          <div className="flex gap-6 ml-auto">
            <NavLink to="/" end className={linkClass}>
              HOME
            </NavLink>
            <NavLink to="/items" className={linkClass}>
              ITEMS
            </NavLink>
            <NavLink to="/create" className={linkClass}>
              CREATE
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
