import { useParams, useNavigate, Link } from 'react-router-dom'
import { findProject } from '../data/projects'
import Button from '../components/ui/Button'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = findProject(id)

  if (!project) {
    return (
      <div className="min-h-[60vh] bg-cream px-6 sm:px-12 py-16 flex flex-col items-center justify-center text-center">
        <p className="font-bebas text-xs tracking-widest text-gray-500">
          ROUTE ✦ /projects/{id}
        </p>
        <h1 className="font-bebas text-4xl sm:text-6xl text-blue mt-2 mb-4">
          PROJECT NOT FOUND
        </h1>
        <p className="font-inter text-dark/70 mb-8">
          "{id}" гэсэн id-тай project байхгүй байна.
        </p>
        <Button onClick={() => navigate('/')}>← БУЦАХ HOME</Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-blue px-6 sm:px-12 py-12 sm:py-16 text-white">
      <div className="max-w-4xl mx-auto">
        <p className="font-bebas text-xs tracking-widest text-white/60">
          ROUTE ✦ /projects/{id}
        </p>
        <h1 className="font-bebas text-5xl sm:text-7xl leading-none mt-2 mb-4">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-4 text-xs font-inter text-white/70 mb-8">
          <span>{project.year}</span>
          <span>•</span>
          <span>{project.role}</span>
        </div>

        <p className="text-base sm:text-lg font-inter leading-relaxed mb-8 text-white/90">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs border border-white/30 text-white/80 px-3 py-1 font-inter"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-blue"
          >
            ← БУЦАХ
          </Button>
          <Link to="/">
            <Button variant="secondary">HOME</Button>
          </Link>
          <a href={project.link} target="_blank" rel="noreferrer">
            <Button>GITHUB ↗</Button>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
