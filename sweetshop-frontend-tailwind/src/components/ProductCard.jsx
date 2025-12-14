import { useCart } from '../context/CartContext'
import sweetImages from '../utils/sweetImages'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  // frontend image logic
  const imageUrl =
    sweetImages[product.name] ||
    'https://via.placeholder.com/400x300?text=Sweet'

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition">
      {/* Image */}
      <img
        src={imageUrl}
        alt={product.name}
        className="h-48 w-full object-cover rounded-t-xl"
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>

        <p className="text-gray-600 text-sm line-clamp-2">
          {product.description}
        </p>

        <p className="text-pink-600 font-bold mt-2">
          ₹{product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
