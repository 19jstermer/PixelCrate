import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About PixelCrate</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          We believe great design shouldn't require a designer. PixelCrate delivers
          professional digital products that save you time and elevate your work.
        </p>
      </div>

      {/* Story */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            PixelCrate was born from a simple observation: freelancers and small business owners
            spend too much time on design and admin work that could be done in minutes with the
            right templates.
          </p>
          <p>
            We started as a small collection of Notion templates shared among friends. The response
            was overwhelming — people loved having ready-made tools that looked professional and
            actually worked. So we built PixelCrate to make these tools available to everyone.
          </p>
          <p>
            Every product in our store is designed by experienced professionals and tested with
            real users. We don't do fluff — just practical, beautifully designed assets that
            get the job done.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-indigo-600 rounded-xl p-8 mb-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-indigo-100 text-lg leading-relaxed max-w-3xl">
          To empower every creative professional with instant access to high-quality digital tools —
          no design skills, no subscriptions, no waiting. Just download, customize, and ship.
        </p>
      </div>

      {/* Team */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
            <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
              👩‍💻
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Alex Chen</h3>
              <p className="text-sm text-gray-500">Founder & Lead Designer</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
              👨‍🎨
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Marcus Rivera</h3>
              <p className="text-sm text-gray-500">Product Designer</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-2xl">
              🧑‍💻
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Sam Taylor</h3>
              <p className="text-sm text-gray-500">Developer & Engineer</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50">
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-2xl">
              👩‍🔧
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Jordan Lee</h3>
              <p className="text-sm text-gray-500">Quality & Support</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          to="/contact"
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  )
}