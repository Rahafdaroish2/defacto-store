import { mockRequest } from '../../../services/mockRequest'
import type { AuthErrorCode, LoginValues, RegisterValues, User } from '../types/auth'

// Learning simulation only: accounts live in this browser, where anyone can edit them.
// Real authentication has to happen on a server.
const ACCOUNTS_KEY = 'defacto-accounts'

interface StoredAccount extends User {
  salt: string
  passwordHash: string
}

export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode) {
    super(code)
    this.name = 'AuthError'
    this.code = code
  }
}

const readAccounts = (): StoredAccount[] =>
  JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAccount[]

const normalizeEmail = (email: string) => email.trim().toLowerCase()

const toUser = ({ id, name, email }: StoredAccount): User => ({ id, name, email })

async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600_000 },
    key,
    256,
  )

  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export const authService = {
  register({ name, email, password }: RegisterValues): Promise<User> {
    return mockRequest(async () => {
      const accounts = readAccounts()
      const normalizedEmail = normalizeEmail(email)

      if (accounts.some((account) => account.email === normalizedEmail)) {
        throw new AuthError('email-taken')
      }

      const salt = crypto.randomUUID()
      const account: StoredAccount = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        salt,
        passwordHash: await hashPassword(password, salt),
      }

      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]))
      return toUser(account)
    })
  },

  login({ email, password }: LoginValues): Promise<User> {
    return mockRequest(async () => {
      const account = readAccounts().find((item) => item.email === normalizeEmail(email))

      // Same error for both cases, so the form doesn't reveal which emails have an account
      if (!account || (await hashPassword(password, account.salt)) !== account.passwordHash) {
        throw new AuthError('invalid-credentials')
      }

      return toUser(account)
    })
  },
}
