import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState({})

  useEffect(() => {
    api.get('/products').then(res => {
      setProducts(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const addToCart = async (product) => {
    try {
      await api.post('/cart', { productId: product.id, quantity: 1 })
      setAdded(prev => ({ ...prev, [product.id]: true }))
      setTimeout(() => setAdded(prev => ({ ...prev, [product.id]: false })), 2000)
    } catch {}
  }

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Travel Shop</h1>
          <p>Gear, souvenirs, and travel essentials</p>
        </div>
        <a href="/cart" className="btn btn-primary"><i className="fa-solid fa-cart-shopping"></i> View Cart</a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {products.map(p => (
          <div key={p.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ height: 180, backgroundImage: p.image ? `url(${p.image})` : `linear-gradient(135deg, ${p.color1 || '#667eea'}, ${p.color2 || '#764ba2'})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'flex-end', padding: 12 }}>
              {!p.image && (
                <div style={{ color: 'white', fontWeight: 700, fontSize: 12 }}>
                  <i className="fa-solid fa-image"></i> {p.category}
                </div>
              )}
            </div>
            <div style={{ padding: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.name}</h3>
              <p style={{ fontSize: 12, color: 'var(--text-light)', marginBottom: 8, lineHeight: 1.4 }}>{p.description?.substring(0, 60)}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>${p.price}</span>
                <button
                  className={`btn ${added[p.id] ? 'btn-outline' : 'btn-primary'}`}
                  style={{ padding: '6px 14px', fontSize: 12 }}
                  onClick={() => addToCart(p)}
                  disabled={added[p.id]}
                >
                  {added[p.id] ? <><i className="fa-solid fa-check"></i> Added</> : <><i className="fa-solid fa-cart-plus"></i> Add</>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
