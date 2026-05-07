const VARIANTS = {
  primary: 'bg-blue text-white hover:opacity-80 focus-visible:ring-blue',
  secondary: 'bg-dark text-cream hover:opacity-80 focus-visible:ring-dark',
  outline:
    'border-2 border-dark text-dark bg-transparent hover:bg-dark hover:text-white focus-visible:ring-dark',
}

const SIZES = {
  sm: 'text-xs px-4 py-2',
  md: 'text-sm px-6 py-3',
  lg: 'text-base px-8 py-4',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
}) {
  const base =
    'font-bebas tracking-widest transition-all inline-flex items-center justify-center gap-2 ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
    'disabled:opacity-40 disabled:cursor-not-allowed'

  const cursor = disabled || loading ? '' : 'cursor-pointer'

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${VARIANTS[variant]} ${SIZES[size]} ${cursor} ${className}`}
    >
      {loading && (
        <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  )
}

export default Button
