import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function Tours() {
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/tours').then(res => {
      setTours(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Tours & Packages</h1>
          <p>Curated travel experiences</p>
        </div>
      </div>

      <div className="cards-grid">
        {tours.map(t => (
          <div key={t.id} className="card">
            <div className="card-img" style={{ backgroundImage: t.image ? `url(${t.image})` : `linear-gradient(135deg, ${t.color1 || '#0077b6'}, ${t.color2 || '#023e8a'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <span className="badge">{t.days} Days</span>
              <div className="rating"><i className="fa-solid fa-star" style={{ color: '#FFD700' }}></i> {t.rating}</div>
            </div>
            <div className="card-body">
              <h3>{t.name}</h3>
              <div className="location"><i className="fa-solid fa-location-dot" style={{ color: 'var(--primary)' }}></i> {t.location}</div>
              <p style={{ fontSize: 13, color: '#666', marginBottom: 12, lineHeight: 1.5 }}>{t.description?.substring(0, 80)}...</p>
              <div className="bottom">
                <span className="price">${t.price}<small>/person</small></span>
                <button className="btn btn-primary">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
