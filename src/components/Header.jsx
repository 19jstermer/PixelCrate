import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-indigo-600 tracking-tight">
          <img src="/images/logo.svg" alt="PixelCrate Logo" className="h-8 w-8 object-contain" />
          <span>PixelCrate</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Products
          </Link>
          <Link
            to="/about"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Contact
          </Link>
          <Link
            to="/cart"
            className="text-gray-600 hover:text-gray-900 transition-colors relative"
            aria-label="Cart"
          >
            {/* Shopping cart SVG icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
              />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  )
}