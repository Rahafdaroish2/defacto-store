// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import NotFoundPage from './pages/NotFoundPage';
import { Routes, Route ,Link } from 'react-router'
import './App.css'

function App() {
  return (
    <div>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
    </nav>
  <Routes>
    <Route path="/products" element={<ProductsPage/>}/>
    <Route path="/" element={<HomePage/>}/>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
   </div>
  );
}

export default App;