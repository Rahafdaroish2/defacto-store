import type { SavedText } from '../../../utils/localizedText'

export interface CartItem {
  id: string
  productId: string
  slug: string
  name: SavedText
  image: string
  price: number
  colorId: string
  colorName: SavedText
  colorHex: string
  size: string
  quantity: number
  stock: number
}
