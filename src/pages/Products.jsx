import { Link } from 'react-router-dom'
import products from '../data/products'

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="text-gray-600 mt-1">Professional digital assets for your workflow.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 p-6 flex flex-col group"
          >
            {product.image.startsWith('/') ? (
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            ) : (
              <div className="text-5xl mb-4">{product.image}</div>
            )}
            <h2 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
              {product.title}
            </h2>
            <p className="text-gray-600 text-sm mb-4 flex-grow leading-relaxed">
              {product.description}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-gray-50">
              <span className="text-indigo-600 font-bold text-lg">${product.price}</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full capitalize">
                {product.category}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
