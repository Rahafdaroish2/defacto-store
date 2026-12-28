import { expect, it } from 'vitest'
import ar from './ar/translation.json'
import en from './en/translation.json'

// Plural forms differ between the languages (Arabic has six), so compare the names without them
const getKeys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object'
      ? getKeys(child as object, `${prefix}${key}.`)
      : [`${prefix}${key}`.replace(/_(zero|one|two|few|many|other)$/, '')],
  )

it('has the same texts in English and Arabic', () => {
  expect(new Set(getKeys(ar))).toEqual(new Set(getKeys(en)))
})
