'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';

export default function CategoryPage() {
  const { name } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products?category=${name}`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [name]);

  return (
    <main>
      <Navbar />
      <div className="px-6 py-10">
        <h1 className="text-3xl font-bold capitalize mb-6 text-orange-500">{name} Collection</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>
      <Footer />
    </main>
  );
}