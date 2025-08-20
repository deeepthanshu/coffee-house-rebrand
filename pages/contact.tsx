import Layout from '@/components/Layout';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: any) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <Layout title="Contact">
      <section className="container pt-12 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-700 mb-6">Have feedback or partnership ideas? Let us know.</p>
          <form onSubmit={handleSubmit} className="card space-y-4">
            <input required className="w-full border rounded-2xl px-4 py-3" placeholder="Your name" />
            <input required type="email" className="w-full border rounded-2xl px-4 py-3" placeholder="Email address" />
            <textarea required className="w-full border rounded-2xl px-4 py-3 min-h-[140px]" placeholder="Message" />
            <button className="btn-primary w-full">Send</button>
            {sent && <p className="text-green-700">Thanks! We’ll be in touch.</p>}
          </form>
        </div>
        <div className="card">
          <h2 className="font-semibold mb-3">Visit</h2>
          <p className="text-gray-700">Find a store near you and grab a seat.</p>
          <div className="mt-4 aspect-video overflow-hidden rounded-2xl bg-gray-100">
            <iframe
              className="w-full h-full"
              src="https://maps.google.com/maps?q=Starbucks%20India&t=&z=5&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </Layout>
  )
}
