export default function HeroBanner() {
  return (
    <section className="bg-stone-100 px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="max-w-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Reclaimed and Hand Crafted
        </h1>
        <p className="text-gray-500 mb-6">
          Beautifully crafted rustic furniture made from reclaimed wood.
          Each piece is unique and built to last a lifetime.
        </p>
        <div className="flex gap-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
            Shop Now
          </button>
          <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-50 transition">
            Learn More
          </button>
        </div>
      </div>
      <div className="bg-orange-200 rounded-xl w-full md:w-96 h-64 flex items-center justify-center">
        <span className="text-orange-500 text-6xl">🪑</span>
      </div>
    </section>
  );
}
