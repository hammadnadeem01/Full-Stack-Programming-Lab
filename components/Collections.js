import Link from 'next/link';

const collections = [
  { name: 'CHAIRS', slug: 'chairs', bg: 'bg-orange-100' },
  { name: 'BEDS COLLECTION', slug: 'beds', bg: 'bg-yellow-100' },
  { name: 'TABALES COLLECTION', slug: 'tables', bg: 'bg-stone-100' },
];

export default function Collections() {
  return (
    <section className="px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {collections.map((col) => (
          <Link key={col.slug} href={`/category/${col.slug}`}
            className={`${col.bg} rounded-xl p-8 flex items-end h-48 hover:opacity-90 transition`}>
            <h2 className="text-xl font-bold text-gray-800">{col.name}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
