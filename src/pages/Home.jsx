import { Link } from 'react-router-dom'
import NewsletterSignup from '../components/NewsletterSignup'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-20 sm:py-28 overflow-hidden"
        style={{ backgroundImage: `url('/images/hero-bg.png')` }}
      >
        {/* Subtle overlay to ensure great contrast */}
        <div className="absolute inset-0 bg-indigo-950/40 backdrop-blur-[1px]"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 text-center z-10">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-sm">
            Curated Digital Products
            <span className="block text-indigo-300">for Creatives & Freelancers</span>
          </h1>
          <p className="text-xl text-indigo-100/90 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Professional templates, design assets, and tools that save you time.
            Ready to use — no designer required.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/products"
              className="bg-indigo-600 text-white px-8 py-3.5 rounded-lg text-lg font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-md hover:shadow-indigo-500/20"
            >
              Browse Products
            </Link>
            <Link
              to="/products"
              className="border border-white/30 text-white bg-white/10 backdrop-blur-sm px-8 py-3.5 rounded-lg text-lg font-semibold hover:bg-white/20 transition-colors"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">Instant Delivery</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Download your purchases immediately after checkout. No waiting, no hassle.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">Professional Quality</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Every item is crafted by experienced designers. Pixel-perfect and ready to use.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">Pay Once, Own Forever</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              No subscriptions or hidden fees. Buy once and keep your downloads forever.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <NewsletterSignup />

      {/* CTA Section */}
      <section className="bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Level Up Your Workflow?</h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of freelancers and creatives who use PixelCrate products every day.
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-indigo-600 px-8 py-3.5 rounded-lg text-lg font-semibold hover:bg-indigo-50 transition-colors shadow-sm"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}
