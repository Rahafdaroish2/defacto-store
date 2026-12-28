const RESPONSE_DELAY = 500

// Stands in for fetch() until the REST API exists: answers later, and can fail.
// To see the error screens in development, run this in the browser console and reload:
//   localStorage.setItem('defacto-api-error', '1')
export async function mockRequest<T>(getData: () => T | Promise<T>): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY))

  if (import.meta.env.DEV && localStorage.getItem('defacto-api-error')) {
    throw new Error('Simulated API error')
  }

  return getData()
}
