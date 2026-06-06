import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const items = [
  { path: '/', icon: 'fa-house', label: 'Home' },
  { path: '/destinations', icon: 'fa-location-dot', label: 'Explore' },
  { path: '/cart', icon: 'fa-cart-shopping', label: 'Cart' },
  { path: '/chat', icon: 'fa-comments', label: 'Chat' },
  { path: '/chatbot', icon: 'fa-robot', label: 'AI' },
]

export default function MobileNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="mobile-bottom-nav modern-bottom-nav">
      <div className="nav-items">
        {items.map(item => {
          const active = location.pathname === item.path
          return (
            <button
              key={item.path}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <div className={`nav-icon-wrap ${active ? 'active' : ''}`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}