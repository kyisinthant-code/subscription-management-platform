export const validateEmail = (email: string) => email.includes('@')

export const validatePassword = (password: string) => password.length >= 6

export const validateRequired = (value: string, minLength = 1) => value.trim().length >= minLength

export const validatePositiveNumber = (value: number) => value > 0
