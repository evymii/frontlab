function Spinner({ label = 'Уншиж байна...' }) {
  return (
    <div className="flex items-center gap-3 text-dark/60">
      <span className="w-4 h-4 border-2 border-blue border-t-transparent rounded-full animate-spin" />
      <span className="font-inter text-sm">{label}</span>
    </div>
  )
}

export default Spinner
