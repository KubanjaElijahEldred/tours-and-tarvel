import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/bookings').then(res => {
      setBookings(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const cancelBooking = async (id) => {
    if (!confirm('Cancel this booking?')) return
    try {
      await api.delete(`/bookings/${id}`)
      setBookings(bookings.filter(b => b.id !== id))
    } catch {}
  }

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Bookings</h1>
          <p>Manage your trip reservations</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}>
          <i className="fa-solid fa-calendar-xmark" style={{ fontSize: 48, marginBottom: 12 }}></i>
          <p>No bookings yet. Start exploring destinations!</p>
        </div>
      ) : (
        <div className="data-table">
          <table>
            <thead>
              <tr>
                <th>Destination</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td><strong>{b.destination}</strong></td>
                  <td>{new Date(b.date).toLocaleDateString()}</td>
                  <td>{b.guests}</td>
                  <td><span className={`status ${b.status}`}>{b.status}</span></td>
                  <td>${b.amount}</td>
                  <td>
                    {b.status === 'pending' && (
                      <button className="btn btn-outline" style={{ padding: '4px 12px', fontSize: 12 }} onClick={() => cancelBooking(b.id)}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
