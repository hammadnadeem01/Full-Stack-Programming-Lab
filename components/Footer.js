import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-10">
      <div className="px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h3 className="text-orange-500 font-bold text-lg mb-3">Rustik Plank</h3>
          <p className="text-sm">Handcrafted rustic furniture made with love and reclaimed wood.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Categories</h4>
          <ul className="text-sm space-y-2">
            {['beds','cabinets','bookcases','boxes','chairs','tables'].map(cat => (
              <li key={cat}>
                <Link href={`/category/${cat}`} className="hover:text-orange-400 capitalize">{cat}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">My Account</h4>
          <ul className="text-sm space-y-2">
            <li><Link href="#" className="hover:text-orange-400">Your Account</Link></li>
            <li><Link href="#" className="hover:text-orange-400">Orders History</Link></li>
            <li><Link href="#" className="hover:text-orange-400">Addresses</Link></li>
            <li><Link href="#" className="hover:text-orange-400">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Contact</h4>
          <ul className="text-sm space-y-2">
            <li>📞 07584 021409</li>
            <li>✉️ info@rustikplank.com</li>
            <li>📍 London, UK</li>
          </ul>
        </div>

      </div>
      <div className="border-t border-gray-700 text-center py-4 text-xs text-gray-500">
        © 2024 Rustik Plank Furniture. All Rights Reserved.
      </div>
    </footer>
  );
}
