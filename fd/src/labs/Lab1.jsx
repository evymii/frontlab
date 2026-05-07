// LAB 1
// Component үүсгэх, JSX, console.log, import/export

import Hero from '../components/Hero'
import MarqueeBar from '../components/MarqueeBar'
import About from '../components/About'

function Lab1() {
  console.log('Portfolio loaded ✓')

  return (
    <div>
      <Hero />
      <MarqueeBar />
      <About />
    </div>
  )
}

export default Lab1
