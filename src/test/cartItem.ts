import type { CartItem } from '../features/cart/types/cart'

export const createCartItem = (changes: Partial<CartItem> = {}): CartItem => ({
  id: 'p1-black-M',
  productId: 'p1',
  slug: 'test-shirt',
  name: 'Test Shirt',
  image: '/shirt.jpg',
  price: 20,
  colorId: 'black',
  colorName: 'Black',
  colorHex: '#000000',
  size: 'M',
  quantity: 1,
  stock: 5,
  ...changes,
})
