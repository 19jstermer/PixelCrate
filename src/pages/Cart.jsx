import { Link } from 'react-router-dom'

export default function Cart() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 text-center">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart</h1>
      <p className="text-gray-600 mb-8">Your cart is empty.</p>
      <Link
        to="/products"
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        Browse Products
      </Link>
    </div>
  )
}
