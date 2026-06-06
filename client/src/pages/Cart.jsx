import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function Cart() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const res = await api.get('/cart')
      setItems(res.data)
      setLoading(false)
    } catch { setLoading(false) }
  }

  const updateQty = async (id, qty) => {
    if (qty < 1) return
    await api.put(`/cart/${id}`, { quantity: qty })
    loadCart()
  }

  const removeItem = async (id) => {
    await api.delete(`/cart/${id}`)
    loadCart()
  }

  const checkout = async () => {
    try {
      await api.post('/cart/checkout')
      alert('Order placed successfully!')
      loadCart()
    } catch {}
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Shopping Cart</h1>
          <p>{items.length} item(s) in your cart</p>
        </div>
        <a href="/shop" className="btn btn-outline"><i className="fa-solid fa-arrow-left"></i> Continue Shopping</a>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}>
          <i className="fa-solid fa-cart-empty" style={{ fontSize: 48, marginBottom: 12 }}></i>
          <p>Your cart is empty</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            {items.map(i => (
              <div key={i.id} style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'white', borderRadius: 12, padding: 14, marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ width: 60, height: 60, borderRadius: 10, backgroundImage: i.image ? `url(${i.image})` : `linear-gradient(135deg, ${i.color1 || '#667eea'}, ${i.color2 || '#764ba2'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{i.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-light)' }}>${i.price} each</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 14 }} onClick={() => updateQty(i.id, i.quantity - 1)}><i className="fa-solid fa-minus"></i></button>
                  <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{i.quantity}</span>
                  <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 14 }} onClick={() => updateQty(i.id, i.quantity + 1)}><i className="fa-solid fa-plus"></i></button>
                </div>
                <div style={{ fontWeight: 800, color: 'var(--primary)' }}>${(i.price * i.quantity).toFixed(2)}</div>
                <button className="btn" style={{ color: 'var(--danger)', fontSize: 16 }} onClick={() => removeItem(i.id)}>
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.04)', height: 'fit-content', position: 'sticky', top: 100 }}>
            <h3 style={{ marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
              <span>Shipping</span>
              <span>$5.00</span>
            </div>
            <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800, marginBottom: 20 }}>
              <span>Total</span>
              <span>${(total + 5).toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: 14, fontSize: 16 }} onClick={checkout}>
              <i className="fa-solid fa-lock"></i> Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
