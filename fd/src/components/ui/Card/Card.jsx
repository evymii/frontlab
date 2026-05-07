const VARIANTS = {
  outlined: 'border border-dark/20 bg-white',
  elevated: 'bg-white shadow-md hover:shadow-xl',
}

function Card({ children, variant = 'outlined', onClick, className = '' }) {
  const base = 'flex flex-col transition-all overflow-hidden'
  const interactive = onClick ? 'cursor-pointer hover:-translate-y-1' : ''

  return (
    <div
      onClick={onClick}
      className={`${base} ${VARIANTS[variant]} ${interactive} ${className}`}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 pt-6 pb-3 border-b border-dark/10 ${className}`}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '' }) {
  return <div className={`px-6 py-4 flex-1 ${className}`}>{children}</div>
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 pb-6 pt-3 border-t border-dark/10 ${className}`}>
      {children}
    </div>
  )
}

export default Card
