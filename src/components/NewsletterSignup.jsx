import { useState } from 'react'

export default function NewsletterSignup({ compact = false }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <div className={`text-center ${compact ? 'py-2' : 'py-12'}`}>
        <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <p className="font-semibold text-white text-lg">Thanks! You're subscribed.</p>
        <p className="text-indigo-200 text-sm mt-1">We'll notify you when new products drop.</p>
      </div>
    )
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex items-center gap-2 max-w-md mx-auto">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 text-sm font-medium rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors whitespace-nowrap"
        >
          Subscribe
        </button>
      </form>
    )
  }

  return (
    <section className="bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">Get notified when new products drop</h2>
        <p className="text-indigo-200 text-lg mb-8 max-w-lg mx-auto">
          Be the first to know about new templates, tools, and exclusive offers. No spam, unsubscribe anytime.
        </p>
        <form onSubmit={handleSubmit} className="flex items-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900 placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 active:bg-gray-100 transition-colors shadow-sm whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
        <p className="text-indigo-300 text-xs mt-4">
          We respect your privacy. No spam, ever.
        </p>
      </div>
    </section>
  )
}