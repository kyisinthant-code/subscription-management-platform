import { describe, expect, it } from 'vitest'
import { validateEmail, validatePassword, validatePositiveNumber, validateRequired } from '~/utils/validation'

describe('validation utils', () => {
  it('validates email format', () => {
    expect(validateEmail('team@acme.com')).toBe(true)
    expect(validateEmail('invalid')).toBe(false)
  })

  it('validates password length', () => {
    expect(validatePassword('secret1')).toBe(true)
    expect(validatePassword('123')).toBe(false)
  })

  it('validates required text', () => {
    expect(validateRequired('Acme', 3)).toBe(true)
    expect(validateRequired('  ', 1)).toBe(false)
  })

  it('validates positive numbers', () => {
    expect(validatePositiveNumber(10)).toBe(true)
    expect(validatePositiveNumber(0)).toBe(false)
  })
})
