'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center py-20">Loading...</div>;

  return (
    <main>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        <img src={product.image || '/placeholder.jpg'} alt={product.name}
          className="w-full rounded-xl shadow" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <p className="text-gray-500 mb-4">{product.description}</p>
          {product.onSale ? (
            <div className="mb-4">
              <span className="line-through text-gray-400">£{product.price}</span>
              <span className="text-orange-500 font-bold text-2xl ml-2">£{product.salePrice}</span>
              <span className="ml-2 bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded">ON SALE</span>
            </div>
          ) : (
            <p className="text-2xl font-bold text-orange-500 mb-4">£{product.price}</p>
          )}
          <p className="text-sm text-gray-400 mb-6 capitalize">Category: {product.category}</p>
          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition w-full">
            ADD TO CART
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}