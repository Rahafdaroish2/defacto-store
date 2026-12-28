
import { Routes, Route } from 'react-router'
import AppLayout from '../../components/layout/AppLayout'
import HomePage from '../../pages/HomePage'
import ProductsPage from '../../pages/ProductsPage'
import ProductDetailsPage from '../../pages/ProductDetailsPage'
import NotFoundPage from '../../pages/NotFoundPage'
import CartPage from '../../pages/CartPage'
import WishlistPage from '../../pages/WishlistPage'
import SearchPage from '../../pages/SearchPage'

function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
       <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
