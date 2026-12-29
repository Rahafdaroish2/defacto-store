import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

// The photos come from another site; without them the tests don't depend on the internet
test.beforeEach(async ({ page }) => {
  await page.route('https://images.unsplash.com/**', (route) => route.abort())
})

const addProductToCart = async (page: Page) => {
  await page.goto('/products/classic-cotton-t-shirt')
  await page.getByRole('button', { name: 'Add to Cart' }).click()
  await page.getByRole('link', { name: 'View Cart' }).click()
}

const fillDelivery = async (page: Page) => {
  await page.getByLabel('Phone Number').fill('0791234567')
  await page.getByLabel('City').fill('Ramallah')
  await page.getByLabel('Street and Building').fill('Main street 5')
}

const orderConfirmation = { name: 'Thank you, we received your order' }

test('a guest orders a product, and the order survives a refresh', async ({ page }) => {
  await addProductToCart(page)
  await page.getByRole('link', { name: 'Checkout' }).click()
  await page.getByLabel('Full Name').fill('Guest Shopper')
  await page.getByLabel('Email').fill('guest@example.com')
  await fillDelivery(page)
  await page.getByRole('button', { name: /Place Order/ }).click()

  await expect(page).toHaveURL(/\/orders\/DF-\d{8}$/)
  await page.reload()
  await expect(page.getByRole('heading', orderConfirmation)).toBeVisible()
  await expect(page.getByText('$24.99')).toBeVisible()

  // Back must not return to the submitted form
  await page.goBack()
  await expect(page.getByText('Your cart is currently empty.')).toBeVisible()
})

test('a new customer registers during checkout, and only they can see the order', async ({
  page,
}) => {
  await addProductToCart(page)
  await page.getByRole('link', { name: 'Checkout' }).click()
  await page.getByLabel('City').fill('Nablus')
  await page.getByRole('main').getByRole('link', { name: 'Log In' }).click()
  await page.getByRole('link', { name: 'Create one' }).click()
  await page.getByLabel('Full Name').fill('New Customer')
  await page.getByLabel('Email').fill('new@example.com')
  await page.getByLabel('Password', { exact: true }).fill('demo-pass-1')
  await page.getByLabel('Confirm Password').fill('demo-pass-1')
  await page.getByRole('button', { name: 'Create Account' }).click()

  await expect(page).toHaveURL('/checkout')
  await expect(page.getByLabel('Full Name')).toHaveValue('New Customer')
  // Typed before leaving for the register page
  await expect(page.getByLabel('City')).toHaveValue('Nablus')

  // Loads the empty list, so the new order must replace the cached answer
  await page.getByRole('link', { name: 'My Account: New Customer' }).click()
  await page.getByRole('link', { name: 'My Orders' }).click()
  await expect(page.getByText(/haven't placed any orders/)).toBeVisible()
  await page.goBack()
  await page.goBack()

  await fillDelivery(page)
  await page.getByRole('button', { name: /Place Order/ }).click()
  await expect(page.getByRole('heading', orderConfirmation)).toBeVisible()
  const orderUrl = page.url()

  await page.getByRole('link', { name: 'My Orders' }).click()
  await page.getByRole('link', { name: /Order number/ }).click()
  await expect(page).toHaveURL(orderUrl)
  await expect(page.getByRole('heading', { name: 'Order Details' })).toBeVisible()

  await page.getByRole('link', { name: 'My Account: New Customer' }).click()
  await page.getByRole('button', { name: 'Log Out' }).click()
  await expect(page.getByRole('heading', { name: 'Log In' })).toBeVisible()
  await page.goto(orderUrl)
  await expect(page.getByRole('heading', { name: 'Order not found' })).toBeVisible()
})

test('filters stay in the URL after opening a product and going back', async ({ page }) => {
  await page.goto('/products?department=women&category=jackets&sort=price-low')
  const cards = page.getByRole('article')
  await expect(page.getByRole('heading', { name: 'Women – Jackets' })).toBeVisible()
  await expect(cards).toHaveCount(5)

  await cards.first().getByRole('link').last().click()
  await expect(page.getByRole('button', { name: 'Add to Cart' })).toBeVisible()
  await page.goBack()

  await expect(page).toHaveURL('/products?department=women&category=jackets&sort=price-low')
  await expect(cards).toHaveCount(5)
})

test('a page that fails to download can be retried', async ({ page }) => {
  await page.route('**/assets/ProductsPage-*.js', (route) => route.abort())
  await page.goto('/')
  await page.getByRole('link', { name: 'Shop', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('Something went wrong')

  await page.unroute('**/assets/ProductsPage-*.js')
  await page.getByRole('button', { name: 'Try Again' }).click()
  await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible()
})

test('keyboard users can skip the header', async ({ page }) => {
  await page.goto('/cart')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('main').getByRole('link')).toBeFocused()
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true })

  test('Arabic stays after a refresh, and no page is wider than the screen', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'التبديل إلى العربية' }).tap()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')

    for (const path of [
      '/',
      '/products',
      '/products?department=accessories',
      '/products/classic-cotton-t-shirt',
      '/cart',
      '/login',
    ]) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const width = await page.evaluate<number>('document.documentElement.scrollWidth')
      expect(width, path).toBeLessThanOrEqual(320)
    }
  })
})
