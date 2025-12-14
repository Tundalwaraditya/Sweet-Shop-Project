import React from 'react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart()

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 rounded shadow"
              >
                {/* Product Info */}
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} × {item.qty}
                  </p>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <span className="font-semibold">
                    ₹{item.price * item.qty}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mt-6 border-t pt-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-bold">₹{totalPrice}</span>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={clearCart}
              className="px-4 py-2 border rounded"
            >
              Clear Cart
            </button>

            <button
              onClick={() => alert('Checkout coming soon')}
              className="px-6 py-2 bg-pink-600 text-white rounded"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
