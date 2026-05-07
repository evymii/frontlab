// LAB 9 — Mini TaskHub
// AppContext (theme) + Routing + Tasks + Notes + About + 404

import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import Navbar from '../components/lab9/Navbar'
import Tasks from '../pages/lab9/Tasks'
import Notes from '../pages/lab9/Notes'
import About from '../pages/lab9/About'
import NotFound from '../pages/lab9/NotFound'

function Layout({ children }) {
  return (
    <div className="min-h-screen transition-colors bg-gray-100 dark:bg-gray-950">
      <Navbar />
      <main className="flex justify-center px-4 py-8">{children}</main>
    </div>
  )
}

function Lab9() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/tasks" replace />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </AppProvider>
  )
}

export default Lab9
