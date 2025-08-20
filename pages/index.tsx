// pages/index.tsx
import Layout from '@/components/Layout'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout title="Home">
      <section className="container pt-12 md:pt-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your Coffee, <span className="text-brand-green">Reimagined</span>
          </h1>
          <p className="text-lg text-gray-700">
            Crafted flavors, mindful sourcing, and a frictionless ordering
            experience. Welcome to the next generation cafe.
          </p>
          <div className="flex gap-4">
            <Link href="/menu" className="btn-primary">
              Explore Menu
            </Link>
            <Link
              href="/about"
              className="px-5 py-3 rounded-2xl border border-gray-300 hover:bg-white transition"
            >
              Our Story
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 text-sm text-gray-700 pt-6">
            <li className="card">♻️ 100% ethically sourced beans</li>
            <li className="card">🚀 Ready for mobile ordering</li>
            <li className="card">✨ AI-crafted seasonal specials</li>
            <li className="card">📍 Store locator & rewards</li>
          </ul>
        </div>

        <div className="card bg-brand-cream">
          <div className="aspect-video rounded-2xl bg-white flex items-center justify-center text-center">
            <div>
              <div className="text-7xl">☕</div>
              <p className="mt-3 text-gray-700 max-w-sm mx-auto">
                Swap in your AI-generated hero image here:{' '}
                <code className="bg-gray-100 px-2 py-1 rounded">/public/hero.jpg</code>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-16 md:mt-24">
        <h2 className="text-2xl font-semibold mb-6">Trending Now</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">Nitro Cold Brew with a hint of vanilla.</div>
          <div className="card">Oat Milk Latte topped with cinnamon.</div>
          <div className="card">Caramel Cloud Macchiato – airy & light.</div>
        </div>
      </section>
    </Layout>
  )
}
