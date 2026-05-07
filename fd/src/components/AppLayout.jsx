import { Outlet } from 'react-router-dom'
import NavBar from './Navbar'

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-dark text-white/60 text-xs font-inter py-4 px-6 sm:px-12 text-center">
        © 2025 N.МӨНХПҮРЭВ — Built with React + Tailwind + React Router
      </footer>
    </div>
  )
}

export default AppLayout
