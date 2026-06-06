import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { useAuth } from '../utils/auth'

const s = {
  section: { marginBottom: 24 },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: 800, color: 'var(--text)' },
  viewAll: { fontSize: 12, color: 'var(--primary)', fontWeight: 700, background: 'rgba(255,107,53,0.1)', padding: '5px 12px', borderRadius: 20, textDecoration: 'none', transition: 'all 0.2s' },
  card: { background: 'var(--card)', borderRadius: 16, boxShadow: 'var(--shadow-sm)', overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' },
}

const statCards = [
  { label: 'Destinations', valueKey: 'destinations', icon: 'fa-location-dot', color: '#FF6B35', bg: 'rgba(255,107,53,0.12)', trend: '+12%' },
  { label: 'Active Bookings', valueKey: 'bookings', icon: 'fa-calendar-check', color: '#4CAF50', bg: 'rgba(76,175,80,0.12)', trend: '+8%' },
  { label: 'Products', valueKey: 'products', icon: 'fa-cube', color: '#6C63FF', bg: 'rgba(108,99,255,0.12)', trend: '+24%' },
  { label: 'Tours Available', valueKey: 'tours', icon: 'fa-route', color: '#FF6B35', bg: 'rgba(255,107,53,0.12)', trend: '+5%' },
]

const offers = [
  {
    title: 'Maldives Paradise Escape', location: 'Maldives', price: 999, duration: '7D / 6N',
    image: '/images/beach.jpg', rating: 4.8, badge: '-30%',
  },
  {
    title: 'Explore Switzerland', location: 'Switzerland', price: 1299, duration: '10D / 9N',
    image: '/images/mountain.jpg', rating: 4.9, badge: '-20%',
  },
  {
    title: 'Discover Dubai', location: 'Dubai', price: 799, duration: '5D / 4N',
    image: '/images/safari.jpg', rating: 4.7, badge: '-40%',
  },
  {
    title: 'Bali Getaway', location: 'Bali, Indonesia', price: 899, duration: '6D / 5N',
    image: '/images/diani-beach.jpg', rating: 4.8, badge: '-25%',
  },
]

function StatsCard({ items, values }) {
  return (
    <div style={{
      background: 'var(--card)', borderRadius: 16, padding: '16px 18px',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 10px' }}>
        {items.map((item, i) => (
          <div key={item.valueKey} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="stat-icon-wrap" style={{ width: 36, height: 36, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <i className={`fa-solid ${item.icon}`} style={{ fontSize: 15, color: item.color }}></i>
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="stat-value" style={{ fontSize: 18, fontWeight: 800, lineHeight: 1.1 }}>{values[item.valueKey]}</div>
              <div className="stat-label" style={{ fontSize: 11, color: 'var(--text-light)', fontWeight: 500, whiteSpace: 'nowrap' }}>{item.label}</div>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#4CAF50', display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto', whiteSpace: 'nowrap' }}>
              <i className="fa-solid fa-arrow-up" style={{ fontSize: 8 }}></i> {item.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function OfferCard({ offer }) {
  return (
    <div className="offer-card" style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 3px 15px rgba(0,0,0,0.06)', flexShrink: 0, transition: 'transform 0.3s', cursor: 'pointer' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >
      <div style={{ height: 130, backgroundImage: `url(${offer.image})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 8, left: 8, background: '#FF6B35', color: 'white', padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 700 }}>{offer.badge}</div>
        <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.5)', color: 'white', padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3, backdropFilter: 'blur(4px)' }}>
          <i className="fa-solid fa-star" style={{ color: '#FFD700', fontSize: 9 }}></i> {offer.rating}
        </div>
      </div>
      <div style={{ padding: 12, background: 'var(--card)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-light)', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 3 }}>
          <i className="fa-solid fa-location-dot" style={{ color: 'var(--primary)', fontSize: 9 }}></i> {offer.location}
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{offer.title}</div>
        <div style={{ fontSize: 11, color: 'var(--text-light)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
          <i className="fa-regular fa-clock"></i> {offer.duration}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>${offer.price}</span>
            <span style={{ fontSize: 11, color: 'var(--text-light)', fontWeight: 500 }}>/person</span>
          </div>
          <Link to="/shop" style={{ padding: '6px 14px', background: 'var(--primary)', color: 'white', borderRadius: 8, fontSize: 11, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s' }}>
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({ destinations: 0, bookings: 0, products: 0, tours: 0 })
  const [popular, setPopular] = useState([])

  useEffect(() => {
    api.get('/dashboard').then(res => {
      setStats(res.data.stats)
      setPopular(res.data.popular)
    }).catch(() => {})
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening'

  return (
    <div>
      {/* ============ COMPACT HERO ============ */}
      <div className="dashboard-hero" style={{
        borderRadius: 18, overflow: 'hidden', marginBottom: 20, position: 'relative',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url(/images/diani-beach.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="dashboard-hero-inner" style={{ position: 'relative', padding: '14px 18px', zIndex: 1, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="hero-avatar" style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #e55a2b)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 16, fontWeight: 700, flexShrink: 0, boxShadow: '0 3px 12px rgba(255,107,53,0.3)' }}>
            {user?.name?.charAt(0) || 'T'}
          </div>
          <div style={{ flex: 1 }}>
            <div className="greeting-text" style={{ fontSize: 18, fontWeight: 800, color: 'white', lineHeight: 1.2 }}>{greeting}, {user?.name?.split(' ')[0] || 'Traveler'} 👋</div>
            <div className="greeting-sub" style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 1 }}>Manage destinations, bookings, tours & more</div>
          </div>
          <div className="dashboard-hero-buttons" style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <Link to="/destinations" style={{
              padding: '7px 16px', background: 'linear-gradient(135deg, #FF6B35, #e55a2b)',
              color: 'white', borderRadius: 10, fontSize: 12, fontWeight: 700, textDecoration: 'none',
              boxShadow: '0 3px 12px rgba(255,107,53,0.3)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              Explore <i className="fa-solid fa-arrow-right" style={{ fontSize: 10 }}></i>
            </Link>
            <button onClick={() => navigate('/chatbot')} style={{
              padding: '7px 14px', background: 'rgba(255,255,255,0.1)', color: 'white',
              borderRadius: 10, fontSize: 12, fontWeight: 600, border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(4px)', cursor: 'pointer', transition: 'background 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: 5,
            }}>
              <i className="fa-solid fa-robot" style={{ fontSize: 11 }}></i> AI
            </button>
          </div>
        </div>
      </div>

      {/* ============ STATS ============ */}
      <div className="dashboard-section" style={s.section}>
        <StatsCard items={statCards} values={stats} />
      </div>

      {/* ============ UPCOMING TRIPS + POPULAR DESTINATIONS ============ */}
      <div className="dashboard-split-grid" style={{ marginBottom: 20 }}>
        <div style={{
          borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', position: 'relative',
        }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.12, backgroundImage: 'url(/images/lake.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div style={{ position: 'relative', padding: 14, zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>Upcoming Trips</h3>
              <Link to="/bookings" style={{ ...s.viewAll, background: 'rgba(255,255,255,0.1)', color: 'white' }}>View All</Link>
            </div>
            {true ? (
              <div style={{ textAlign: 'center', padding: '12px 0', color: 'rgba(255,255,255,0.5)' }}>
                <div style={{ fontSize: 26, marginBottom: 4 }}>🌴</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>No upcoming trips</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>Your trips will appear here</div>
              </div>
            ) : null}
          </div>
        </div>

        <div style={{ ...s.card }}>
          <div style={{ padding: 14 }}>
            <div style={s.sectionHeader}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Popular Destinations</h3>
              <Link to="/destinations" style={s.viewAll}>View All</Link>
            </div>
            {popular.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '8px 0', color: 'var(--text-light)' }}>
                <div style={{ fontSize: 26, marginBottom: 4 }}>📍</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>No destinations yet</div>
              </div>
            ) : popular.map(d => (
              <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, backgroundImage: d.image ? `url(${d.image})` : 'linear-gradient(135deg, #FF6B35, #e55a2b)', backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }}></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 3 }}>
                    <i className="fa-solid fa-location-dot" style={{ fontSize: 9, color: 'var(--primary)' }}></i> {d.location}
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--primary)', whiteSpace: 'nowrap' }}>${d.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ COMPACT AI ASSISTANT ============ */}
      <div className="dashboard-ai-section" style={{
        borderRadius: 16, overflow: 'hidden', marginBottom: 20, position: 'relative',
        background: 'linear-gradient(135deg, #FF6B35 0%, #e55a2b 30%, #6C63FF 100%)',
      }}>
        <div className="dashboard-ai-inner" style={{ position: 'relative', padding: '12px 16px', zIndex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, backdropFilter: 'blur(4px)' }}>
            🤖
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginBottom: 1 }}>Need help planning your trip?</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>Ask our AI assistant for personalized travel advice.</div>
          </div>
          <Link to="/chatbot" style={{
            padding: '7px 14px', background: 'rgba(255,255,255,0.2)', color: 'white',
            borderRadius: 10, fontSize: 12, fontWeight: 700, textDecoration: 'none',
            backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)',
            transition: 'background 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 5,
          }}>
            Chat <i className="fa-solid fa-arrow-right" style={{ fontSize: 10 }}></i>
          </Link>
        </div>
      </div>

      {/* ============ EXCLUSIVE OFFERS ============ */}
      <div className="dashboard-section" style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Exclusive Offers ✨</h2>
          <Link to="/shop" style={s.viewAll}>View All</Link>
        </div>
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4, scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
          className="offers-scroll"
        >
          {offers.map(o => <OfferCard key={o.title} offer={o} />)}
        </div>
      </div>
    </div>
  )
}
