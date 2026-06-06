import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()
  const destinations = db.prepare('SELECT * FROM destinations ORDER BY rating DESC').all()
  res.json(destinations)
})

router.get('/:id', (req, res) => {
  const db = getDB()
  const dest = db.prepare('SELECT * FROM destinations WHERE id = ?').get(req.params.id)
  if (!dest) return res.status(404).json({ error: 'Destination not found' })
  res.json(dest)
})

export default router
