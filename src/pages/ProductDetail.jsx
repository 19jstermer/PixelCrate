import { useParams, Link } from 'react-router-dom'
import products from '../data/products'
import { getStripeCheckoutUrl } from '../utils/stripe'

// Build a lookup object from the array
const productMap = Object.fromEntries(products.map((p) => [p.id, p]))

export default function ProductDetail() {
  const { id } = useParams()
  const product = productMap[Number(id)]

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
        <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
        <Link
          to="/products"
          className="text-indigo-600 hover:text-indigo-700 font-medium underline underline-offset-2"
        >
          Browse all products
        </Link>
      </div>
    )
  }

  const handleBuyNow = () => {
    // Open Stripe checkout in a new tab with redirect back to download page
    const checkoutUrl = getStripeCheckoutUrl(product.id)
    window.open(checkoutUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to Products
      </Link>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 sm:p-10">
          <div className="flex items-start gap-6 flex-col sm:flex-row">
            {product.image.startsWith('/') ? (
              <img
                src={product.image}
                alt={product.title}
                className="w-full sm:w-64 h-48 sm:h-64 object-cover rounded-xl flex-shrink-0"
              />
            ) : (
              <div className="text-8xl sm:text-9xl flex-shrink-0">{product.image}</div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full capitalize">
                  {product.category}
                </span>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{product.description}</p>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">
                  What's included
                </h3>
                <ul className="space-y-2.5">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-gray-600">
                      <svg className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100">
            <div>
              <p className="text-sm text-gray-500 mb-0.5">Price</p>
              <span className="text-3xl font-bold text-gray-900">${product.price}</span>
            </div>
            <button
              onClick={handleBuyNow}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-sm"
            >
              Buy Now — ${product.price}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
