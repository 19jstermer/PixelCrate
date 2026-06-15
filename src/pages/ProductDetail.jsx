import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../data/products'
import { getStripeCheckoutUrl } from '../utils/stripe'

// Build a lookup object from the array
const productMap = Object.fromEntries(products.map((p) => [p.id, p]))

export default function ProductDetail() {
  const { id } = useParams()
  const [copied, setCopied] = useState(false)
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

  const productUrl = `${window.location.origin}/products/${product.id}`
  const shareText = "Check out " + product.title + " on PixelCrate — $" + product.price

  const handleBuyNow = () => {
    const checkoutUrl = getStripeCheckoutUrl(product.id)
    window.open(checkoutUrl, '_blank', 'noopener,noreferrer')
  }

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(productUrl)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const shareOnLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(productUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = productUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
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

          {/* Share buttons */}
          <div className="flex items-center gap-3 pt-5 mt-5 border-t border-gray-50">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wider mr-1">
              Share
            </span>
            <button
              onClick={shareOnTwitter}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Share on Twitter/X"
              title="Share on Twitter/X"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            <button
              onClick={shareOnLinkedIn}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </button>
            <button
              onClick={copyLink}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors relative"
              aria-label="Copy link"
              title={copied ? 'Copied!' : 'Copy link'}
            >
              {copied ? (
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.568-1.232a4.5 4.5 0 00-7.244-1.242L5.5 6.182a4.5 4.5 0 016.364 6.364l1.757-1.757" />
                </svg>
              )}
            </button>
            {copied && (
              <span className="text-xs text-green-600 font-medium animate-pulse">
                Link copied!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
