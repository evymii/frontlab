import { PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'

const Projects = ({ sectionRef }) => (
  <section
    ref={sectionRef}
    id="projects"
    className="bg-blue px-6 sm:px-12 py-16 sm:py-20 scroll-mt-20"
  >
    <div className="flex items-center gap-4 mb-8 sm:mb-12">
      <p className="text-white text-2xl">✦</p>
      <h2 className="font-bebas text-4xl sm:text-5xl text-white">PROJECTS</h2>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  </section>
)

export default Projects
