'use client';
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const tabs = ['featured', 'special', 'popular'];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState('featured');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products?tag=${activeTab}`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [activeTab]);

  return (
    <section className="px-6 py-10">
      <div className="flex gap-4 mb-6">
        {tabs.map(tab => (
          <button key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded capitalize font-semibold border ${
              activeTab === tab ? 'bg-orange-500 text-white' : 'bg-white text-gray-700'
            }`}>
            See All {tab}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </section>
  );
}