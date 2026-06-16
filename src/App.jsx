import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import NewsletterSignup from './components/NewsletterSignup'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Download from './pages/Download'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/download/:productId" element={<Download />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-indigo-600 mb-2">PixelCrate</h3>
              <p className="text-gray-500 text-sm">Curated digital products for creatives &amp; freelancers.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Quick Links</h4>
              <ul className="space-y-1 text-sm text-gray-500">
                <li><a href="/products" className="hover:text-indigo-600 transition-colors">Products</a></li>
                <li><a href="/about" className="hover:text-indigo-600 transition-colors">About</a></li>
                <li><a href="/contact" className="hover:text-indigo-600 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Stay Updated</h4>
              <NewsletterSignup compact />
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 text-center text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} PixelCrate. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App