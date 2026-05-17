import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-3 hover:shadow-lg transition">
      <img
        src={product.image || '/placeholder.jpg'}
        alt={product.name}
        className="w-full h-40 object-cover rounded"
      />
      <div className="mt-2">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-xs text-gray-500">{product.description}</p>
        <div className="flex justify-between items-center mt-2">
          {product.onSale ? (
            <div>
              <span className="line-through text-gray-400 text-xs">£{product.price}</span>
              <span className="text-orange-500 font-bold ml-1">£{product.salePrice}</span>
            </div>
          ) : (
            <span className="font-bold text-gray-700">£{product.price}</span>
          )}
          <Link href={`/products/${product._id}`}
            className="bg-orange-500 text-white text-xs px-3 py-1 rounded hover:bg-orange-600">
            Detail
          </Link>
        </div>
      </div>
    </div>
  );
}