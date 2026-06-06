import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function DestinationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [dest, setDest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState({ date: '', guests: 1, notes: '' })
  const [showModal, setShowModal] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get(`/destinations/${id}`).then(res => {
      setDest(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  const handleBook = async (e) => {
    e.preventDefault()
    try {
      await api.post('/bookings', { ...booking, destinationId: parseInt(id) })
      setMessage('Booking confirmed! Check your bookings page.')
      setShowModal(false)
    } catch (err) {
      setMessage(err.response?.data?.error || 'Booking failed')
    }
  }

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i></div>
  if (!dest) return <div style={{ textAlign: 'center', padding: 60 }}>Destination not found</div>

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: 20 }}><i className="fa-solid fa-arrow-left"></i> Back</button>

      {message && (
        <div style={{ padding: 12, borderRadius: 8, marginBottom: 16, background: message.includes('failed') ? '#f8d7da' : '#d4edda', color: message.includes('failed') ? '#721c24' : '#155724' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        <div>
          <div style={{ height: 300, borderRadius: 16, backgroundImage: dest.image ? `url(${dest.image})` : `linear-gradient(135deg, ${dest.color1 || '#1a936f'}, ${dest.color2 || '#114b36'})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'flex-end', padding: 20 }}>
            <div>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '4px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>{dest.category}</span>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Safari', 'Photography', 'Wildlife', 'Nature', 'Adventure'].map(t => (
                <span key={t} style={{ padding: '4px 12px', background: 'var(--input-bg)', borderRadius: 8, fontSize: 12, color: 'var(--text-light)' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{dest.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-light)' }}>
              <i className="fa-solid fa-location-dot" style={{ color: 'var(--primary)' }}></i> {dest.location}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <i className="fa-solid fa-star" style={{ color: '#FFD700' }}></i>
              <span style={{ fontWeight: 700 }}>{dest.rating}</span>
            </div>
          </div>
          <p style={{ lineHeight: 1.7, color: 'var(--text)', marginBottom: 20 }}>{dest.description || 'Experience the beauty and wonder of this amazing destination. Perfect for travelers seeking adventure, culture, and unforgettable memories.'}</p>

          <div style={{ display: 'flex', gap: 20, marginBottom: 24, padding: 16, background: 'var(--card)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>${dest.price}</div>
              <div style={{ fontSize: 12, color: 'var(--text-light)' }}>per person</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{dest.duration || '3'}</div>
              <div style={{ fontSize: 12, color: 'var(--text-light)' }}>Days</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{dest.nights || '2'}</div>
              <div style={{ fontSize: 12, color: 'var(--text-light)' }}>Nights</div>
            </div>
          </div>

          <button className="btn btn-primary" style={{ padding: '14px 32px', fontSize: 16 }} onClick={() => setShowModal(true)}>
            <i className="fa-solid fa-calendar-check"></i> Book This Trip
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Book {dest.name}</h2>
            <form onSubmit={handleBook}>
              <div className="form-group">
                <label>Travel Date</label>
                <input type="date" value={booking.date} onChange={e => setBooking({ ...booking, date: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Number of Guests</label>
                <input type="number" min="1" max="20" value={booking.guests} onChange={e => setBooking({ ...booking, guests: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Special Requests</label>
                <textarea value={booking.notes} onChange={e => setBooking({ ...booking, notes: e.target.value })} placeholder="Any special requirements..."></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
