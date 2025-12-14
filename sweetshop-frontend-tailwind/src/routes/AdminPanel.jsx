import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function AdminPanel(){
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name:'', category:'', price:0, quantity:0, description:'' })

  useEffect(()=> { load() }, [])
  function load(){ api.get('/sweets').then(r=>setItems(r.data)).catch(()=>{}) }

  function edit(item){
    setEditing(item.id)
    setForm({...item})
  }
  function clear(){ setEditing(null); setForm({ name:'', category:'', price:0, quantity:0, description:'' }) }

  function save(e){
    e.preventDefault()
    if(editing){
      api.put(`/sweets/${editing}`, form).then(()=>{ load(); clear() }).catch(()=>alert('Error'))
    } else {
      api.post('/sweets', form).then(()=>{ load(); clear() }).catch(()=>alert('Error'))
    }
  }

  function remove(id){ if(!confirm('Delete?')) return; api.del(`/sweets/${id}`).then(()=>load()).catch(()=>alert('Error')) }
  function restock(id){ const q = Number(prompt('Restock qty', '10') || 0); if(q>0) api.post(`/sweets/${id}/restock?qty=${q}`).then(()=>load()) }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Admin Panel</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <form onSubmit={save} className="bg-white p-4 rounded shadow space-y-2">
            <h3 className="font-semibold">{editing ? 'Edit' : 'Add'} Sweet</h3>
            <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full border px-2 py-1 rounded" />
            <input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} placeholder="Category" className="w-full border px-2 py-1 rounded" />
            <input type="number" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} placeholder="Price" className="w-full border px-2 py-1 rounded" />
            <input type="number" value={form.quantity} onChange={e=>setForm({...form, quantity: Number(e.target.value)})} placeholder="Quantity" className="w-full border px-2 py-1 rounded" />
            <textarea value={form.description} onChange={e=>setForm({...form, description: e.target.value})} placeholder="Description" className="w-full border px-2 py-1 rounded" />
            <div className="flex gap-2">
              <button className="bg-indigo-600 text-white px-3 py-1 rounded">{editing ? 'Update' : 'Create'}</button>
              <button type="button" onClick={clear} className="px-3 py-1 border rounded">Clear</button>
            </div>
          </form>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Existing Sweets</h3>
          <div className="space-y-2">
            {items.map(it => (
              <div key={it.id} className="bg-white p-3 rounded shadow flex items-center justify-between">
                <div>
                  <div className="font-semibold">{it.name}</div>
                  <div className="text-sm text-gray-600">₹{it.price} • {it.quantity} left</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>edit(it)} className="px-2 py-1 border rounded">Edit</button>
                  <button onClick={()=>restock(it.id)} className="px-2 py-1 border rounded">Restock</button>
                  <button onClick={()=>remove(it.id)} className="px-2 py-1 text-red-600 border rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
