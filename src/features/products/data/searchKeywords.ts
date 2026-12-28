// Extra search terms (Arabic words and common synonyms) keyed by category or color id.
// The mock products are English only, so this lets Arabic users find them too.
export const searchKeywords: Record<string, string[]> = {
  't-shirts': ['tee', 'shirt', 'تيشيرت', 'تيشرت', 'تيشيرتات'],
  hoodies: ['هودي', 'هوديز', 'سويت شيرت'],
  jeans: ['denim', 'pants', 'جينز', 'بنطلون'],
  jackets: ['coat', 'جاكيت', 'جاكيتات'],
  dresses: ['فستان', 'فساتين'],
  shirts: ['قميص', 'قمصان'],

  black: ['أسود', 'سوداء'],
  white: ['أبيض', 'بيضاء'],
  gray: ['grey', 'رمادي'],
  blue: ['أزرق', 'زرقاء'],
  'dark-blue': ['navy', 'كحلي'],
  rust: ['brown', 'بني'],
  red: ['أحمر', 'حمراء'],
}
