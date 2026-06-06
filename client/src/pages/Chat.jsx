import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../utils/auth'
import api from '../utils/api'

export default function Chat() {
  const { user } = useAuth()
  const [contacts, setContacts] = useState([])
  const [activeChat, setActiveChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [socket, setSocket] = useState(null)
  const [showNewChat, setShowNewChat] = useState(false)
  const [users, setUsers] = useState([])
  const messagesEnd = useRef()

  useEffect(() => {
    if (!user) return

    const loadContacts = async () => {
      try {
        const res = await api.get('/chat/contacts')
        setContacts(res.data)
        if (res.data.length > 0 && !activeChat) {
          setActiveChat(res.data[0])
        }
      } catch {}
    }
    loadContacts()
    loadUsers()

    const ws = new WebSocket(`${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/ws?userId=${user.id}`)
    setSocket(ws)

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'message') {
        if (activeChat && (data.senderId === activeChat.id || data.receiverId === activeChat.id)) {
          setMessages(prev => [...prev, data])
        }
        setContacts(prev => {
          const existing = prev.find(c => c.id === data.senderId || c.id === data.receiverId)
          if (!existing && data.senderId !== user.id) {
            const otherUser = { id: data.senderId, name: data.senderName, avatar: data.senderName?.charAt(0), lastMessage: data.text, lastTime: data.time }
            return [otherUser, ...prev]
          }
          return prev
        })
      }
    }

    return () => ws.close()
  }, [user])

  useEffect(() => {
    if (activeChat) {
      api.get(`/chat/messages/${activeChat.id}`).then(res => setMessages(res.data)).catch(() => {})
    }
  }, [activeChat])

  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const loadUsers = async () => {
    try {
      const res = await api.get('/chat/users')
      setUsers(res.data.filter(u => u.id !== user?.id))
    } catch {}
  }

  const sendMessage = () => {
    if (!text.trim() || !activeChat) return
    const msg = {
      type: 'message',
      text: text.trim(),
      senderId: user.id,
      receiverId: activeChat.id,
      senderName: user.name,
      time: new Date().toISOString(),
    }
    socket?.send(JSON.stringify(msg))
    setMessages(prev => [...prev, { ...msg, id: Date.now() }])
    setText('')
  }

  const startNewChat = async (u) => {
    setActiveChat(u)
    setShowNewChat(false)
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 140px)', gap: 0, background: 'var(--card)', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      {/* Contacts Sidebar */}
      <div style={{ width: 300, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 16, borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: 16 }}>Chats</h3>
          <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => setShowNewChat(true)}>
            <i className="fa-solid fa-plus"></i> New
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {contacts.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-light)', fontSize: 14 }}>No conversations yet</div>
          ) : contacts.map(c => (
            <div key={c.id}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', cursor: 'pointer', background: activeChat?.id === c.id ? 'var(--hover-bg)' : 'transparent', borderBottom: '1px solid var(--border)' }}
              onClick={() => setActiveChat(c)}
            >
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{c.name?.charAt(0)}</div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-light)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.lastMessage || 'No messages yet'}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {activeChat ? (
          <>
            <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{activeChat.name?.charAt(0)}</div>
              <div>
                <div style={{ fontWeight: 700 }}>{activeChat.name}</div>
                <div style={{ fontSize: 12, color: 'var(--success)' }}>Online</div>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
              {messages.map(m => (
                <div key={m.id} style={{ display: 'flex', justifyContent: m.senderId === user.id ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
                  <div style={{ maxWidth: '70%', padding: '10px 16px', borderRadius: m.senderId === user.id ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: m.senderId === user.id ? 'var(--primary)' : 'var(--surface)', color: m.senderId === user.id ? 'white' : 'var(--text)', fontSize: 14, lineHeight: 1.4 }}>
                    {m.text}
                    <div style={{ fontSize: 10, marginTop: 4, opacity: 0.7, textAlign: 'right' }}>{new Date(m.time || m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>
              ))}
              <div ref={messagesEnd} />
            </div>
            <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10 }}>
              <input
                style={{ flex: 1, padding: '10px 16px', border: '2px solid var(--border)', borderRadius: 24, fontSize: 14, background: 'var(--input-bg)', color: 'var(--text)' }}
                placeholder="Type a message..."
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
              />
              <button className="btn btn-primary" style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }} onClick={sendMessage}>
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <i className="fa-solid fa-comments" style={{ fontSize: 48, marginBottom: 12, opacity: 0.4 }}></i>
              <p>Select a chat or start a new conversation</p>
            </div>
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      {showNewChat && (
        <div className="modal-overlay" onClick={() => setShowNewChat(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <h2>New Chat</h2>
            {users.map(u => (
              <div key={u.id}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                onClick={() => startNewChat(u)}
              >
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{u.name?.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight: 600 }}>{u.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-light)' }}>{u.email}</div>
                </div>
              </div>
            ))}
            {users.length === 0 && <p style={{ color: 'var(--text-light)', textAlign: 'center' }}>No other users found</p>}
          </div>
        </div>
      )}
    </div>
  )
}
