const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateRegister(data) {
  const errors = {}

  if (!data.fullName || !data.fullName.trim()) {
    errors.fullName = 'Full name is required'
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters'
  }

  if (!data.email || !data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_RE.test(data.email)) {
    errors.email = 'Invalid email address'
  }

  if (!data.password) {
    errors.password = 'Password is required'
  } else if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
  } else if (!/\d/.test(data.password) || !/[a-zA-Z]/.test(data.password)) {
    errors.password = 'Password must contain both letters and numbers'
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}
