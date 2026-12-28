export interface User {
  id: string
  name: string
  email: string
}

export interface LoginValues {
  email: string
  password: string
}

export interface RegisterValues extends LoginValues {
  name: string
}

export type AuthErrorCode = 'email-taken' | 'invalid-credentials'
