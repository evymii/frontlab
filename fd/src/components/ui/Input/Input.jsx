import { useId } from 'react'

function Input({
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  helperText,
  error,
  disabled = false,
  endAdornment,
  className = '',
}) {
  const id = useId()
  const hasError = Boolean(error)

  const borderColor = hasError
    ? 'border-red-500 focus-within:border-red-500'
    : 'border-gray-400 focus-within:border-blue'

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : ''

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="font-bebas text-sm tracking-widest text-gray-500"
        >
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2 border-b transition-colors ${borderColor} ${disabledStyles}`}
      >
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError || helperText ? `${id}-msg` : undefined}
          className="flex-1 bg-transparent py-3 text-sm outline-none font-inter placeholder:text-gray-300 disabled:cursor-not-allowed"
        />
        {endAdornment && <div className="shrink-0">{endAdornment}</div>}
      </div>
      {(hasError || helperText) && (
        <p
          id={`${id}-msg`}
          className={`text-xs font-inter ${hasError ? 'text-red-500' : 'text-gray-500'}`}
        >
          {hasError ? error : helperText}
        </p>
      )}
    </div>
  )
}

export default Input
