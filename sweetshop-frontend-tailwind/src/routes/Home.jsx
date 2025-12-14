import React, { useEffect, useState } from 'react'
import api from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/sweets')
      .then(res => {
        setItems(Array.isArray(res.data) ? res.data : [])
      })
      .catch(err => {
        console.error(err)
        setItems([])
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = q
    ? items.filter(i =>
        i.name.toLowerCase().includes(q.toLowerCase())
      )
    : items

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Loading sweets...</p>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Sweets</h2>

        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search sweets..."
          className="mt-3 sm:mt-0 border rounded-lg px-4 py-2 w-full sm:w-64
                     focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Products */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No sweets found</p>
      )}
    </div>
  )
}
