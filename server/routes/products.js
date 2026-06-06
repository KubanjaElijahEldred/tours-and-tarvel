import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const db = getDB()
  const products = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all()
  res.json(products)
})

router.post('/', (req, res) => {
  const { name, description, price, category, stock, image } = req.body
  if (!name || !price) return res.status(400).json({ error: 'Name and price required' })

  const db = getDB()
  const result = db.prepare(
    'INSERT INTO products (name, description, price, category, stock, image) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(name, description || '', parseFloat(price), category || 'Gear', parseInt(stock) || 10, image || '')

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid)
  res.json(product)
})

router.put('/:id', (req, res) => {
  const { name, description, price, category, stock, image } = req.body
  const db = getDB()
  db.prepare(
    'UPDATE products SET name = ?, description = ?, price = ?, category = ?, stock = ?, image = ? WHERE id = ?'
  ).run(name, description, parseFloat(price), category, parseInt(stock), image, req.params.id)
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  res.json(product)
})

router.delete('/:id', (req, res) => {
  const db = getDB()
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id)
  res.json({ message: 'Product deleted' })
})

export default router
