import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './routes/Home'
import Product from './routes/Product'
import Login from './routes/Login'
import Register from './routes/Register'
import AdminPanel from './routes/AdminPanel'
import Cart from './routes/Cart'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <div>
      <Header />
      <main className="container py-6">
        <Routes>

          {/* public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* protected */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/:id"
            element={
              <ProtectedRoute>
                <Product />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </main>
    </div>
  )
}
