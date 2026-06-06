import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function Destinations() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/destinations').then(res => {
      setDestinations(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}><i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32 }}></i><p style={{ marginTop: 12 }}>Loading destinations...</p></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Destinations</h1>
          <p>Explore amazing places around East Africa</p>
        </div>
      </div>

      <div className="cards-grid">
        {destinations.map(d => (
          <Link to={`/destinations/${d.id}`} key={d.id} className="card">
            <div className="card-img" style={{ backgroundImage: d.image ? `url(${d.image})` : `linear-gradient(135deg, ${d.color1 || '#1a936f'}, ${d.color2 || '#114b36'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <span className="badge">{d.category}</span>
              <div className="rating"><i className="fa-solid fa-star" style={{ color: '#FFD700' }}></i> {d.rating}</div>
            </div>
            <div className="card-body">
              <h3>{d.name}</h3>
              <div className="location"><i className="fa-solid fa-location-dot" style={{ color: 'var(--primary)' }}></i> {d.location}</div>
              <div className="bottom">
                <span className="price">${d.price}<small>/person</small></span>
                <button className="btn btn-primary">Book Now</button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
