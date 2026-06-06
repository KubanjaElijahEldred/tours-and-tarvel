import { Router } from 'express'
import { getDB } from '../db.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.get('/me', authenticate, (req, res) => {
  const db = getDB()
  const user = db.prepare('SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?').get(req.user.id)
  res.json({ user })
})

export default router