import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import data from '@/data/menu.json';
import { useState } from 'react';
<img src="/public/drinks/coldcoo.jpg" alt="Cold Coo" />

type Item = typeof data[number];

export default function Menu() {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(data.map(i => i.category)))];
  const items = data.filter(i => filter === 'All' ? true : i.category === filter);

  return (
    <Layout title="Menu">
      <section className="container pt-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-3xl font-bold">Menu</h1>
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-2xl border ${filter===c ? 'bg-brand-green text-white' : 'bg-white hover:bg-gray-50'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {items.map((item: Item) => (
            <ProductCard key={item.id} item={item as any} />
          ))}
        </div>
      </section>
    </Layout>
  )
}
