import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()

  const stats = {
    destinations: db.prepare('SELECT COUNT(*) as count FROM destinations').get().count,
    bookings: db.prepare('SELECT COUNT(*) as count FROM bookings WHERE user_id = ?').get(req.user.id).count,
    products: db.prepare('SELECT COUNT(*) as count FROM products').get().count,
    tours: db.prepare('SELECT COUNT(*) as count FROM tours').get().count,
  }

  const upcoming = db.prepare(`
    SELECT b.*, d.name as destination, d.price, d.duration, d.nights
    FROM bookings b
    JOIN destinations d ON b.destination_id = d.id
    WHERE b.user_id = ? AND b.date >= date('now')
    ORDER BY b.date ASC LIMIT 5
  `).all(req.user.id)

  const popular = db.prepare('SELECT * FROM destinations ORDER BY rating DESC LIMIT 5').all()

  res.json({ stats, upcoming, popular })
})

export default router
