
import { Routes, Route } from 'react-router'
import AppLayout from '../../components/layout/AppLayout'
import HomePage from '../../pages/HomePage'
import ProductsPage from '../../pages/ProductsPage'
import ProductDetailsPage from '../../pages/ProductDetailsPage'
import NotFoundPage from '../../pages/NotFoundPage'
import CartPage from '../../pages/CartPage'
import WishlistPage from '../../pages/WishlistPage'
import SearchPage from '../../pages/SearchPage'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import AccountPage from '../../pages/AccountPage'
import CheckoutPage from '../../pages/CheckoutPage'
import OrderPage from '../../pages/OrderPage'
import GuestRoute from '../../features/auth/components/GuestRoute'
import ProtectedRoute from '../../features/auth/components/ProtectedRoute'

function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
       <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders/:number" element={<OrderPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
