import { Routes, Route, Link } from 'react-router'
import HomePage from '../../pages/HomePage'
import ProductsPage from '../../pages/ProductsPage'
import NotFoundPage from '../../pages/NotFoundPage'

function AppRouter() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default AppRouter
