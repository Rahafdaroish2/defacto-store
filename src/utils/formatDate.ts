// Latin digits, like the prices and the order numbers
export const formatDate = (date: string, language: string) =>
  new Intl.DateTimeFormat(`${language}-u-nu-latn`, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(date))
