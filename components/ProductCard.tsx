import Image from 'next/image';

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  desc: string;
  image: string;
};

export default function ProductCard({ item }: { item: Product }) {
  return (
    <div className="card hover:-translate-y-1 transition grid grid-cols-[96px_1fr] gap-4 items-center">
      <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-brand-cream">
        <Image alt={item.name} src={item.image} fill style={{ objectFit: 'cover' }} />
      </div>
      <div>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{item.name}</h3>
          <span className="text-brand-green font-semibold">₹{item.price}</span>
        </div>
        <p className="text-sm text-gray-600">{item.desc}</p>
        <div className="mt-2 text-xs text-gray-500">{item.category}</div>
      </div>
    </div>
  );
}
