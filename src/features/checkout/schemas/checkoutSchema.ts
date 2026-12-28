import { z } from 'zod'

// Arabic keyboards can type ٠-٩, which \d doesn't match
const toLatinDigits = (text: string) =>
  text.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))

// Messages are translation keys, so they follow the language of the store
export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, 'checkout.errors.fullName'),
  email: z.string().trim().pipe(z.email('checkout.errors.email')),
  phone: z
    .string()
    .transform((phone) => toLatinDigits(phone).replace(/[\s()-]/g, ''))
    .pipe(z.string().regex(/^\+?\d{8,15}$/, 'checkout.errors.phone')),
  city: z.string().trim().min(2, 'checkout.errors.city'),
  address: z.string().trim().min(5, 'checkout.errors.address'),
  notes: z.string().trim().max(200, 'checkout.errors.notes'),
})

export type CheckoutValues = z.infer<typeof checkoutSchema>
