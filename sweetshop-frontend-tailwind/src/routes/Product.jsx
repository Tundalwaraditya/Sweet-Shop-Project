import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Product(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const { token } = useAuth()

  useEffect(()=>{ api.get(`/sweets/${id}`).then(r=>setProduct(r.data)).catch(()=>{}) }, [id])

  if(!product) return <div>Loading...</div>

  const buy = () => {
    api.post(`/sweets/${id}/purchase?qty=${qty}`).then(()=> {
      alert('Purchased')
      window.location.reload()
    }).catch(e => alert(e.response?.data || 'Error'))
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} className="w-full object-contain" />
      <div>
        <h2 className="text-2xl font-semibold">{product.name}</h2>
        <p className="text-gray-700 mt-2">{product.description}</p>
        <div className="mt-4 text-xl font-bold">₹{product.price}</div>
        <div className="mt-4">
          <label className="block text-sm">Quantity</label>
          <input type="number" min="1" max={product.quantity || 1} value={qty} onChange={e=>setQty(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
        </div>
        <div className="mt-4">
          <button disabled={product.quantity===0} onClick={buy} className="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-50">Buy</button>
        </div>
      </div>
    </div>
  )
}
