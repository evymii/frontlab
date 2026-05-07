import About from '../components/About'

function AboutPage() {
  return (
    <div className="bg-cream">
      <div className="px-6 sm:px-12 pt-12 sm:pt-16 max-w-5xl mx-auto">
        <p className="font-bebas text-xs tracking-widest text-gray-500">
          ROUTE ✦ /about
        </p>
        <h1 className="font-bebas text-blue text-5xl sm:text-7xl leading-none">
          ABOUT ME
        </h1>
      </div>
      <About />
    </div>
  )
}

export default AboutPage
