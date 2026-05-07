import { useRef } from 'react'
import Hero from '../../components/Hero'
import MarqueeBar from '../../components/MarqueeBar'
import About from '../../components/About'
import Projects from '../../components/Projects'
import Contact from '../../components/Contact'
import NotesSection from '../../components/lab9/NotesSection'

function Home() {
  const projectsRef = useRef(null)
  const contactRef = useRef(null)
  const notesRef = useRef(null)

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Hero
        onViewProjects={() => scrollTo(projectsRef)}
        onContact={() => scrollTo(contactRef)}
      />
      <MarqueeBar />
      <About />
      <MarqueeBar />
      <Projects sectionRef={projectsRef} />
      <MarqueeBar />
      <NotesSection sectionRef={notesRef} />
      <MarqueeBar />
      <Contact sectionRef={contactRef} />
    </>
  )
}

export default Home
