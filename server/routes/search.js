import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const q = req.query.q
  if (!q || q.length < 2) return res.json([])

  const db = getDB()
  const query = `%${q}%`

  const destinations = db.prepare('SELECT id, name, location, price, \'destination\' as type, \'fa-location-dot\' as icon, ? as url FROM destinations WHERE name LIKE ? OR location LIKE ? LIMIT 5')
    .all(`/destinations/${0}`, query, query)

  const products = db.prepare('SELECT id, name, \'product\' as type, \'fa-cube\' as icon, ? as url FROM products WHERE name LIKE ? OR description LIKE ? LIMIT 5')
    .all(`/shop`, query, query)

  const tours = db.prepare('SELECT id, name, \'tour\' as type, \'fa-route\' as icon, ? as url FROM tours WHERE name LIKE ? OR location LIKE ? LIMIT 5')
    .all(`/tours`, query, query)

  const results = [
    ...destinations.map(d => ({ id: d.id, title: `${d.name} - ${d.location}`, type: 'Destination', icon: 'fa-location-dot', url: `/destinations/${d.id}` })),
    ...products.map(p => ({ id: p.id, title: p.name, type: 'Product', icon: 'fa-cube', url: '/shop' })),
    ...tours.map(t => ({ id: t.id, title: t.name, type: 'Tour', icon: 'fa-route', url: '/tours' })),
  ]

  res.json(results)
})

export default router
