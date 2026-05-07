import { useNavigate } from 'react-router-dom'
import Card, { CardHeader, CardBody, CardFooter } from './ui/Card'

function ProjectCard({ id, title, description, year, tags = [] }) {
  const navigate = useNavigate()

  return (
    <Card
      onClick={() => navigate(`/projects/${id}`)}
      className="border border-white/20 bg-white/10 hover:bg-white/20 text-white"
    >
      <CardHeader className="border-white/10 flex justify-between items-start">
        <h3 className="font-bebas text-2xl text-white">{title}</h3>
        <span className="text-xs text-white/50 font-inter">{year}</span>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-white/80 leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs border border-white/30 text-white/70 px-3 py-1 font-inter"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardBody>
      <CardFooter className="border-white/10">
        <span className="font-bebas text-sm text-white tracking-widest border-b border-white hover:opacity-60 transition-opacity">
          VIEW PROJECT →
        </span>
      </CardFooter>
    </Card>
  )
}

export default ProjectCard
