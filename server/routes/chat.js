import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/contacts', (req, res) => {
  const db = getDB()
  const contacts = db.prepare(`
    SELECT DISTINCT u.id, u.name, u.email,
      (SELECT text FROM messages WHERE (sender_id = u.id AND receiver_id = ?) OR (sender_id = ? AND receiver_id = u.id) ORDER BY created_at DESC LIMIT 1) as lastMessage
    FROM messages m
    JOIN users u ON (u.id = m.sender_id OR u.id = m.receiver_id)
    WHERE (m.sender_id = ? OR m.receiver_id = ?) AND u.id != ?
    ORDER BY (SELECT MAX(created_at) FROM messages WHERE (sender_id = u.id AND receiver_id = ?) OR (sender_id = ? AND receiver_id = u.id)) DESC
  `).all(req.user.id, req.user.id, req.user.id, req.user.id, req.user.id, req.user.id, req.user.id)

  res.json(contacts)
})

router.get('/users', (req, res) => {
  const db = getDB()
  const users = db.prepare('SELECT id, name, email FROM users WHERE id != ?').all(req.user.id)
  res.json(users)
})

router.get('/messages/:userId', (req, res) => {
  const db = getDB()
  const messages = db.prepare(`
    SELECT * FROM messages
    WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
    ORDER BY created_at ASC
  `).all(req.user.id, parseInt(req.params.userId), parseInt(req.params.userId), req.user.id)
  res.json(messages)
})

router.post('/messages', (req, res) => {
  const { receiverId, text } = req.body
  if (!receiverId || !text) return res.status(400).json({ error: 'receiverId and text required' })

  const db = getDB()
  const result = db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)').run(req.user.id, receiverId, text)
  res.json({ id: result.lastInsertRowid, message: 'Sent' })
})

export default router
