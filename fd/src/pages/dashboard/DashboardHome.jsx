import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/projects'

const STATS = [
  { label: 'Projects', value: PROJECTS.length },
  { label: 'Years coding', value: 4 },
  { label: 'Hackathons', value: 2 },
  { label: 'Tech stack', value: 12 },
]

function DashboardHome() {
  return (
    <div>
      <h2 className="font-bebas text-2xl sm:text-3xl text-dark mb-1">
        OVERVIEW
      </h2>
      <p className="text-sm font-inter text-dark/60 mb-6">
        Index route — `/dashboard` орох үед энэ default child харагдана.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="border border-dark/10 p-4">
            <p className="font-bebas text-3xl text-blue">{s.value}</p>
            <p className="text-xs font-inter text-dark/60 tracking-widest mt-1 uppercase">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <h3 className="font-bebas text-lg text-dark mb-3 tracking-widest">
        RECENT PROJECTS
      </h3>
      <ul className="flex flex-col gap-2">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <Link
              to={`/projects/${p.id}`}
              className="flex justify-between items-center border-b border-dark/10 py-2 font-inter text-sm hover:text-blue transition-colors"
            >
              <span>{p.title}</span>
              <span className="text-xs text-dark/50">{p.year} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DashboardHome
