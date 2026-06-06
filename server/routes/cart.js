import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()
  const items = db.prepare(`
    SELECT c.id, c.quantity, p.id as productId, p.name, p.price, p.image, p.color1, p.color2, p.stock
    FROM cart_items c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
  `).all(req.user.id)
  res.json(items)
})

router.post('/', (req, res) => {
  const { productId, quantity } = req.body
  if (!productId) return res.status(400).json({ error: 'Product ID required' })

  const db = getDB()
  const existing = db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?').get(req.user.id, productId)
  if (existing) {
    db.prepare('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?').run(quantity || 1, existing.id)
  } else {
    db.prepare('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)').run(req.user.id, productId, quantity || 1)
  }
  res.json({ message: 'Added to cart' })
})

router.put('/:id', (req, res) => {
  const { quantity } = req.body
  const db = getDB()
  db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?').run(quantity, req.params.id, req.user.id)
  res.json({ message: 'Updated' })
})

router.delete('/:id', (req, res) => {
  const db = getDB()
  db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id)
  res.json({ message: 'Removed' })
})

router.post('/checkout', (req, res) => {
  const db = getDB()
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id)
  res.json({ message: 'Order placed!' })
})

export default router
