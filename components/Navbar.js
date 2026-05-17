'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-gray-100 text-xs py-1 px-4 flex justify-between">
        <span>07584 021409</span>
        <div className="flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-orange-500">
          Rustik Plank
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li><Link href="/category/beds" className="hover:text-orange-500">BEDS</Link></li>
          <li><Link href="/category/cabinets" className="hover:text-orange-500">CABINETS</Link></li>
          <li><Link href="/category/bookcases" className="hover:text-orange-500">BOOKCASES</Link></li>
          <li><Link href="/category/boxes" className="hover:text-orange-500">BOXES</Link></li>
          <li><Link href="/category/chairs" className="hover:text-orange-500">CHAIRS</Link></li>
          <li><Link href="/category/tables" className="hover:text-orange-500">TABLES</Link></li>
        </ul>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="text-orange-500 font-semibold">🛒 Cart</Link>
          <Link href="/account" className="text-sm">My Account</Link>
          {/* Mobile hamburger */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-2 text-sm">
          {['beds','cabinets','bookcases','boxes','chairs','tables'].map(cat => (
            <Link key={cat} href={`/category/${cat}`} className="hover:text-orange-500 capitalize">
              {cat.toUpperCase()}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}