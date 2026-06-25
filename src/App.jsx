import { useState } from 'react'
import Home from './pages/Home'
import ProductPage from './pages/Product'
import About from './pages/About'
import Cart from './pages/Cart'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [page, setPage] = useState('home')

  const addToCart = (product) => {
    setCart((prev) => [...prev, product])
  }

  const renderPage = () => {
    if (page === 'products') {
      return <ProductPage addToCart={addToCart} />
    }
    if (page === 'cart') {
      return <Cart cart={cart} setCart={setCart} />
    }
    if (page === 'about') {
      return <About />
    }
    return <Home />
  }

  return (
    <div className="app">
      <h1 className="app-title">Best Shop</h1>
      <nav className="top-nav">
        <button
          type="button"
          className={`nav-link${page === 'home' ? ' active' : ''}`}
          onClick={() => setPage('home')}
        >
          Home
        </button>
        <button
          type="button"
          className={`nav-link${page === 'products' ? ' active' : ''}`}
          onClick={() => setPage('products')}
        >
          Products
        </button>
        <button
          type="button"
          className={`nav-link${page === 'about' ? ' active' : ''}`}
          onClick={() => setPage('about')}
        >
          About
        </button>
        <button
          type="button"
          className={`nav-link${page === 'cart' ? ' active' : ''}`}
          onClick={() => setPage('cart')}
        >
          Cart ({cart.length})
        </button>
      </nav>
      <main className="page-content">{renderPage()}</main>
    </div>
  )
}

export default App