import { useRef } from 'react'
import Hero from '../components/Hero'
import MarqueeBar from '../components/MarqueeBar'
import About from '../components/About'
import Projects from '../components/Projects'
import Contact from '../components/Contact'

function Home() {
  const projectsRef = useRef(null)
  const contactRef = useRef(null)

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
      <Contact sectionRef={contactRef} />
    </>
  )
}

export default Home
