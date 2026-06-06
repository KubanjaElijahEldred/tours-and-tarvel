import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()
  const tours = db.prepare('SELECT * FROM tours ORDER BY rating DESC').all()
  res.json(tours)
})

export default router
