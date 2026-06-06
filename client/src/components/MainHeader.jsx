import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../utils/auth'

export default function MainHeader({ onMenuToggle }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setShowResults(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearch = async (val) => {
    setQuery(val)
    if (val.length < 2) { setResults([]); return }
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(val)}`)
      const data = await res.json()
      setResults(data)
      setShowResults(true)
    } catch {}
  }

  return (
    <header className="main-header modern-header">
      <button className="menu-toggle" onClick={onMenuToggle}>
        <i className="fa-solid fa-bars"></i>
      </button>

      <div className="header-logo-mobile">
        <i className="fa-solid fa-compass" style={{ color: 'var(--primary)' }}></i>
        <span style={{ fontWeight: 800, fontSize: 18, color: 'var(--text)', marginLeft: 8 }}>TravelGo</span>
      </div>

      <div className="search-box modern-search" ref={ref}>
        <i className="fa-solid fa-magnifying-glass" style={{ fontSize: 14 }}></i>
        <input
          type="text"
          placeholder="Search destinations, products, tours..."
          value={query}
          onChange={e => handleSearch(e.target.value)}
          onFocus={() => results.length > 0 && setShowResults(true)}
        />
        {showResults && results.length > 0 && (
          <div className="search-results">
            {results.map(item => (
              <div key={item.id} onClick={() => { navigate(item.url); setShowResults(false); setQuery('') }} className="search-result-item">
                <i className={`fa-solid ${item.icon}`} style={{ color: 'var(--primary)' }}></i>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-light)' }}>{item.type}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="header-right modern-header-right">
        <button className="header-icon-btn">
          <i className="fa-regular fa-bell"></i>
          <span className="header-notif-dot"></span>
        </button>
        <div className="user-info">
          <span className="user-name">{user?.name?.split(' ')[0]}</span>
          <div className="avatar premium-avatar">
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  )
}