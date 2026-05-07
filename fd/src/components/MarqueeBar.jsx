const items = ['PORTFOLIO', '✦', '2025', 'N', 'Н.МӨНХПҮРЭВ', '✦', '2025', 'N']

function MarqueeBar() {
  return (
    <div className="bg-dark text-white py-3 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-marquee">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-bebas text-sm tracking-widest pr-8">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default MarqueeBar
