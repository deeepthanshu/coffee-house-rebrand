import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout title="About">
      <section className="container pt-12 grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <h1 className="text-3xl font-bold">Our Story</h1>
          <p className="text-gray-700">
            We believe every cup should uplift people and the planet. Our beans are sourced from
            smallholder farms practicing regenerative agriculture, then roasted to highlight their natural character.
          </p>
          <p className="text-gray-700">
            This rebrand blends timeless cafe warmth with a clean, accessible digital experience.
            From order-ahead to real-time rewards, we’re making great coffee easier to love.
          </p>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Ethically sourced, farmer-first partnerships</li>
            <li>Reusable cup incentives</li>
            <li>Carbon-aware delivery windows</li>
          </ul>
        </div>
        <div className="card bg-brand-cream">
          <div className="aspect-video rounded-2xl bg-white flex items-center justify-center">
            <span className="text-6xl">🌿</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
