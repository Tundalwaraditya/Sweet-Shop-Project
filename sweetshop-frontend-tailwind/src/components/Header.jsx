import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { token, logout } = useAuth()
  const { cart } = useCart()
  const navigate = useNavigate()

  return (
    <header className="bg-white border-b">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="font-bold text-xl">
          Sweet Shop
        </Link>

        <nav className="flex items-center gap-5">

          {/* Not logged in */}
          {!token && (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}

          {/* Logged in */}
          {token && (
            <>
              <Link to="/" className="text-sm">Home</Link>

              <Link to="/admin" className="text-sm">Admin</Link>

              {/* Cart */}
              <Link to="/cart" className="text-sm font-semibold">
                Cart ({cart.reduce((sum, i) => sum + i.qty, 0)})
              </Link>

              <button
                className="text-sm text-red-600"
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
