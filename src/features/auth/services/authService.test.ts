import { describe, expect, it } from 'vitest'
import { authService } from './authService'

const account = { name: ' Test Shopper ', email: 'Shopper@Example.com', password: 'demo-pass-1' }

describe('authService', () => {
  it('registers a user without storing the password', async () => {
    const user = await authService.register(account)

    expect(user).toEqual({
      id: expect.any(String),
      name: 'Test Shopper',
      email: 'shopper@example.com',
    })
    expect(JSON.stringify({ ...localStorage })).not.toContain(account.password)
  })

  it('logs in with the right password, whatever the case of the email', async () => {
    const user = await authService.register(account)

    expect(
      await authService.login({ email: ' SHOPPER@example.com ', password: account.password }),
    ).toEqual(user)
  })

  it('gives the same error for a wrong password and an unknown email', async () => {
    await authService.register(account)

    await expect(
      authService.login({ email: account.email, password: 'wrong-pass' }),
    ).rejects.toMatchObject({ code: 'invalid-credentials' })
    await expect(
      authService.login({ email: 'nobody@example.com', password: account.password }),
    ).rejects.toMatchObject({ code: 'invalid-credentials' })
  })

  it('rejects an email that already has an account', async () => {
    await authService.register(account)

    await expect(
      authService.register({ ...account, email: 'shopper@example.com' }),
    ).rejects.toMatchObject({ code: 'email-taken' })
  })
})
