import React, { useState, useRef, useEffect } from 'react'
import api from '../utils/api'

const quickReplies = [
  'Recommend a beach destination',
  'Best safari packages',
  'How to book a trip?',
  'Cheap travel deals',
  'What to pack for safari?',
]

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm TravelGo AI Assistant. I can help you plan trips, recommend destinations, answer questions about bookings, and more. How can I help you today?" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEnd = useRef()

  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const sendMessage = async (text) => {
    const msg = text || input
    if (!msg.trim() || loading) return

    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setInput('')
    setLoading(true)

    try {
      const res = await api.post('/chatbot', { message: msg })
      setMessages(prev => [...prev, { role: 'assistant', text: res.data.reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I'm having trouble connecting. Please try again." }])
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <h1>AI Travel Assistant</h1>
          <p>Get personalized travel recommendations and help</p>
        </div>
      </div>

      <div style={{ background: 'var(--card)', borderRadius: 16, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', padding: '16px 20px', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fa-solid fa-robot" style={{ fontSize: 20 }}></i>
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>TravelGo AI</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>Online · Powered by AI</div>
            </div>
          </div>
        </div>

        <div style={{ height: 400, overflowY: 'auto', padding: 20 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: 14 }}>
              {m.role === 'assistant' && (
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, flexShrink: 0, fontSize: 14 }}>
                  <i className="fa-solid fa-robot"></i>
                </div>
              )}
              <div style={{ maxWidth: '75%', padding: '12px 16px', borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: m.role === 'user' ? 'var(--primary)' : 'var(--surface)', color: m.role === 'user' ? 'white' : 'var(--text)', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, flexShrink: 0, fontSize: 14 }}>
                <i className="fa-solid fa-robot"></i>
              </div>
              <div style={{ padding: '12px 16px', borderRadius: '16px 16px 16px 4px', background: 'var(--surface)' }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-light)', animation: 'pulse 1s infinite' }}></span>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-light)', animation: 'pulse 1s infinite 0.2s' }}></span>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-light)', animation: 'pulse 1s infinite 0.4s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEnd} />
        </div>

        <div style={{ padding: '12px 20px' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
            {quickReplies.map(q => (
              <button key={q} className="btn btn-outline" style={{ padding: '4px 12px', fontSize: 11, borderWidth: 1 }} onClick={() => sendMessage(q)}>
                {q}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              style={{ flex: 1, padding: '12px 16px', border: '2px solid var(--border)', borderRadius: 12, fontSize: 14, background: 'var(--input-bg)', color: 'var(--text)' }}
              placeholder="Ask me anything about travel..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button className="btn btn-primary" style={{ padding: '12px 20px' }} onClick={() => sendMessage()} disabled={loading}>
              <i className="fa-solid fa-paper-plane"></i> Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
