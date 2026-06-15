import { useParams, useSearchParams, Link } from 'react-router-dom'
import products from '../data/products'

const productMap = Object.fromEntries(products.map((p) => [p.id, p]))

export default function Download() {
  const { productId } = useParams()
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')

  const id = Number(productId)
  const product = productMap[id]

  // Try to find the closest matching download file
  const downloadExt = '.txt'
  const downloadFileName = `product-${id}${downloadExt}`
  const downloadUrl = `/downloads/${downloadFileName}`

  if (!product) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-6">🔍</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Download not found</h1>
        <p className="text-gray-500 mb-6">
          We couldn't find a download for this product. Please check your purchase confirmation email.
        </p>
        <Link
          to="/products"
          className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Success header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank You for Your Purchase!</h1>
        <p className="text-gray-500">
          {sessionId
            ? `Payment confirmed (ID: ${sessionId.slice(0, 8)}...)`
            : 'Your order has been processed successfully.'}
        </p>
      </div>

      {/* Product info */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl">{product.image}</div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{product.title}</h2>
            <p className="text-gray-500 text-sm">${product.price}</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">
            Your Download
          </h3>
          <a
            href={downloadUrl}
            download
            className="flex items-center justify-between bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              <div>
                <p className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {downloadFileName}
                </p>
                <p className="text-xs text-gray-500">Click to download</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0l6.75-6.75M12 19.5l-6.75-6.75" />
            </svg>
          </a>
        </div>
      </div>

      {/* Next steps */}
      <div className="bg-indigo-50 rounded-xl p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-2">What's Next?</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">📥</span>
            Download your files above — they're yours to keep forever.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">📧</span>
            A confirmation email has been sent to your inbox.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-500">💬</span>
            Need help? Contact us at <a href="mailto:support@pixelcrate.com" className="text-indigo-600 hover:underline">support@pixelcrate.com</a>
          </li>
        </ul>
      </div>

      <div className="text-center">
        <Link
          to="/products"
          className="text-indigo-600 hover:text-indigo-700 font-medium underline underline-offset-2"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}