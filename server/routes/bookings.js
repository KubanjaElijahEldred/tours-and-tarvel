import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()
  const bookings = db.prepare(`
    SELECT b.*, d.name as destination, d.price
    FROM bookings b
    JOIN destinations d ON b.destination_id = d.id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id)
  res.json(bookings)
})

router.post('/', (req, res) => {
  const { destinationId, date, guests, notes } = req.body
  if (!destinationId || !date) return res.status(400).json({ error: 'Destination and date required' })

  const db = getDB()
  const dest = db.prepare('SELECT * FROM destinations WHERE id = ?').get(destinationId)
  if (!dest) return res.status(404).json({ error: 'Destination not found' })

  const amount = dest.price * (parseInt(guests) || 1)
  const result = db.prepare(
    'INSERT INTO bookings (user_id, destination_id, destination, date, guests, notes, amount, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(req.user.id, destinationId, dest.name, date, guests || 1, notes || '', amount, 'confirmed')

  res.json({ id: result.lastInsertRowid, message: 'Booking confirmed!' })
})

router.delete('/:id', (req, res) => {
  const db = getDB()
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id)
  if (!booking) return res.status(404).json({ error: 'Booking not found' })
  db.prepare('DELETE FROM bookings WHERE id = ?').run(req.params.id)
  res.json({ message: 'Booking cancelled' })
})

export default router
