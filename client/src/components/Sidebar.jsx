import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../utils/auth'
import { useTheme } from '../utils/ThemeProvider'

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const links = [
    { to: '/', icon: 'fa-chart-simple', label: 'Dashboard' },
    { to: '/destinations', icon: 'fa-location-dot', label: 'Destinations' },
    { to: '/bookings', icon: 'fa-calendar-check', label: 'Bookings' },
    { to: '/tours', icon: 'fa-route', label: 'Tours' },
    { to: '/shop', icon: 'fa-bag-shopping', label: 'Shop' },
    { to: '/cart', icon: 'fa-cart-shopping', label: 'Cart' },
    { to: '/chat', icon: 'fa-comments', label: 'Chat' },
    { to: '/chatbot', icon: 'fa-robot', label: 'AI Assistant' },
  ]

  const adminLinks = [
    { to: '/admin/products', icon: 'fa-cube', label: 'Manage Products' },
  ]

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <i className="fa-solid fa-compass"></i>
          TravelGo
        </div>
        <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
      <nav onClick={onClose}>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            <i className={`fa-solid ${l.icon}`}></i> {l.label}
          </NavLink>
        ))}
        {user?.role === 'admin' && adminLinks.map(l => (
          <NavLink key={l.to} to={l.to}>
            <i className={`fa-solid ${l.icon}`}></i> {l.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 'auto' }}>
        <button className="theme-toggle" onClick={toggleTheme}>
          <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          <span className="toggle-track">
            <span className="toggle-thumb"></span>
          </span>
        </button>
        <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
        <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} className="theme-toggle" style={{ color: 'var(--danger)' }}>
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </a>
      </div>
    </aside>
  )
}
