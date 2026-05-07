// LAB 5
// Routes: /, /about, /projects/:id, /dashboard/

import { Routes, Route } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Home from '../pages/Home'
import AboutPage from '../pages/About'
import ProjectDetail from '../pages/ProjectDetail'
import DashboardLayout from '../pages/dashboard/DashboardLayout'
import DashboardHome from '../pages/dashboard/DashboardHome'
import Reports from '../pages/dashboard/Reports'
import Settings from '../pages/dashboard/Settings'
import NotFound from '../pages/NotFound'

function Lab5() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects/:id" element={<ProjectDetail />} />

        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default Lab5
