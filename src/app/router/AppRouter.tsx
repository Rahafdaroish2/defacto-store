import { lazy } from 'react'
import { Routes, Route } from 'react-router'
import AppLayout from '../../components/layout/AppLayout'
import GuestRoute from '../../features/auth/components/GuestRoute'
import ProtectedRoute from '../../features/auth/components/ProtectedRoute'
import HomePage from '../../pages/HomePage'

// Every other page is a separate file, downloaded on the first visit.
// Home stays in the main file because most visits start there.
const ProductsPage = lazy(() => import('../../pages/ProductsPage'))
const ProductDetailsPage = lazy(() => import('../../pages/ProductDetailsPage'))
const SearchPage = lazy(() => import('../../pages/SearchPage'))
const WishlistPage = lazy(() => import('../../pages/WishlistPage'))
const CartPage = lazy(() => import('../../pages/CartPage'))
const CheckoutPage = lazy(() => import('../../pages/CheckoutPage'))
const OrdersPage = lazy(() => import('../../pages/OrdersPage'))
const OrderPage = lazy(() => import('../../pages/OrderPage'))
const LoginPage = lazy(() => import('../../pages/LoginPage'))
const RegisterPage = lazy(() => import('../../pages/RegisterPage'))
const AccountPage = lazy(() => import('../../pages/AccountPage'))
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'))

function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders/:number" element={<OrderPage />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountPage />} />
          <Route path="/orders" element={<OrdersPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
