import { describe, expect, it } from 'vitest'
import { checkoutSchema } from './checkoutSchema'

const validValues = {
  fullName: 'Test Shopper',
  email: 'shopper@example.com',
  phone: '0791234567',
  city: 'Ramallah',
  address: 'Main street 5',
  notes: '',
}

describe('checkoutSchema', () => {
  it('accepts valid details and trims spaces', () => {
    const result = checkoutSchema.parse({ ...validValues, city: '  Ramallah ' })

    expect(result).toEqual(validValues)
  })

  it.each([
    ['Arabic digits', '٠٧٩١٢٣٤٥٦٧', '0791234567'],
    ['spaces and dashes', '+970 59-123 4567', '+970591234567'],
  ])('cleans a phone number with %s', (_, phone, expected) => {
    expect(checkoutSchema.parse({ ...validValues, phone }).phone).toBe(expected)
  })

  it.each([
    ['fullName', 'Al'],
    ['email', 'bad@'],
    ['phone', '1234567'],
    ['phone', '1234567890123456'],
    ['phone', 'call me maybe'],
    ['city', ' R '],
    ['address', 'abc'],
    ['notes', 'x'.repeat(201)],
  ])('rejects %s: %s', (field, value) => {
    const result = checkoutSchema.safeParse({ ...validValues, [field]: value })

    expect(result.error?.issues.map((issue) => issue.message)).toEqual([`checkout.errors.${field}`])
  })
})
