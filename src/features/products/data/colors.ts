import type { ProductColor } from '../types/product'

// Shared by all products, so a color has the same name and shade everywhere
export const colors = {
  black: { id: 'black', name: { en: 'Black', ar: 'أسود' }, hex: '#000000' },
  white: { id: 'white', name: { en: 'White', ar: 'أبيض' }, hex: '#FFFFFF' },
  gray: { id: 'gray', name: { en: 'Gray', ar: 'رمادي' }, hex: '#808080' },
  beige: { id: 'beige', name: { en: 'Beige', ar: 'بيج' }, hex: '#D2BE9C' },
  blue: { id: 'blue', name: { en: 'Blue', ar: 'أزرق' }, hex: '#315A85' },
  lightBlue: { id: 'light-blue', name: { en: 'Light Blue', ar: 'أزرق فاتح' }, hex: '#9DBBD6' },
  darkBlue: { id: 'dark-blue', name: { en: 'Dark Blue', ar: 'كحلي' }, hex: '#172D46' },
  rust: { id: 'rust', name: { en: 'Rust', ar: 'بني محمر' }, hex: '#A6532F' },
  brown: { id: 'brown', name: { en: 'Brown', ar: 'بني' }, hex: '#6B4226' },
  gold: { id: 'gold', name: { en: 'Gold', ar: 'ذهبي' }, hex: '#C9A54C' },
  red: { id: 'red', name: { en: 'Red', ar: 'أحمر' }, hex: '#C8102E' },
  burgundy: { id: 'burgundy', name: { en: 'Burgundy', ar: 'خمري' }, hex: '#6D1A36' },
  pink: { id: 'pink', name: { en: 'Pink', ar: 'وردي' }, hex: '#E3A5B4' },
  orange: { id: 'orange', name: { en: 'Orange', ar: 'برتقالي' }, hex: '#E87722' },
  yellow: { id: 'yellow', name: { en: 'Yellow', ar: 'أصفر' }, hex: '#F2B705' },
  green: { id: 'green', name: { en: 'Green', ar: 'أخضر' }, hex: '#1F6B52' },
  teal: { id: 'teal', name: { en: 'Teal', ar: 'أزرق مخضر' }, hex: '#1B6E73' },
  olive: { id: 'olive', name: { en: 'Olive', ar: 'زيتي' }, hex: '#5B5A3C' },
} satisfies Record<string, ProductColor>
