import { describe, it, expect } from 'vitest'
import { validateRegister } from '../src/utils/validateRegister'

const validForm = {
  fullName: 'Munkhpurev N',
  email: 'm@example.com',
  password: 'password1',
  confirmPassword: 'password1',
}

describe('validateRegister — required fields', () => {
  it('returns fullName error when missing', () => {
    // Arrange
    const data = { ...validForm, fullName: '' }
    // Act
    const errors = validateRegister(data)
    // Assert
    expect(errors.fullName).toBe('Full name is required')
  })

  it('returns email error when missing', () => {
    const errors = validateRegister({ ...validForm, email: '' })
    expect(errors.email).toBe('Email is required')
  })

  it('returns password error when missing', () => {
    const errors = validateRegister({
      ...validForm,
      password: '',
      confirmPassword: '',
    })
    expect(errors.password).toBe('Password is required')
  })

  it('returns no errors for a valid form', () => {
    const errors = validateRegister(validForm)
    expect(errors).toEqual({})
  })
})

describe('validateRegister — email pattern', () => {
  it('rejects invalid email', () => {
    const errors = validateRegister({ ...validForm, email: 'not-an-email' })
    expect(errors.email).toBe('Invalid email address')
  })

  it('accepts a valid email', () => {
    const errors = validateRegister({ ...validForm, email: 'user@domain.com' })
    expect(errors.email).toBeUndefined()
  })
})

describe('validateRegister — password confirm (cross-field)', () => {
  it('returns error when passwords do not match', () => {
    const errors = validateRegister({
      ...validForm,
      password: 'password1',
      confirmPassword: 'password2',
    })
    expect(errors.confirmPassword).toBe('Passwords do not match')
  })

  it('returns no confirmPassword error when passwords match', () => {
    const errors = validateRegister({
      ...validForm,
      password: 'password1',
      confirmPassword: 'password1',
    })
    expect(errors.confirmPassword).toBeUndefined()
  })

  it('returns error when password is too short', () => {
    const errors = validateRegister({
      ...validForm,
      password: 'p1',
      confirmPassword: 'p1',
    })
    expect(errors.password).toBe('Password must be at least 8 characters')
  })
})
