import Link from 'next/link';

export default function HotDeals() {
  return (
    <section className="px-6 py-10">
      <h2 className="text-2xl font-bold text-center mb-6">Hot Deal</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Deal 1 */}
        <div className="bg-stone-100 rounded-xl p-8 flex flex-col justify-between h-52 relative overflow-hidden">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide">Reclaimed and hand crafted</p>
            <h3 className="text-4xl font-bold text-orange-500 mt-1">50% <span className="text-gray-800">Sale OFF</span></h3>
          </div>
          <Link href="/category/chairs"
            className="bg-orange-500 text-white px-4 py-2 rounded w-fit text-sm hover:bg-orange-600 transition">
            Shop Now
          </Link>
        </div>

        {/* Deal 2 */}
        <div className="bg-yellow-50 rounded-xl p-8 flex flex-col justify-between h-52 relative overflow-hidden">
          <div className="flex items-center gap-3">
            <span className="bg-orange-500 text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center">
              35%
            </span>
            <div>
              <p className="text-xs text-gray-400 uppercase">Sale Off</p>
              <h3 className="text-xl font-bold text-gray-800">Elite Collection</h3>
              <p className="text-sm text-orange-500">Best Furniture</p>
            </div>
          </div>
          <Link href="/category/beds"
            className="bg-gray-800 text-white px-4 py-2 rounded w-fit text-sm hover:bg-gray-700 transition">
            View Deal
          </Link>
        </div>

      </div>
    </section>
  );
}
