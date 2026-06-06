import fs from 'fs'
import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { WebSocketServer } from 'ws'
import http from 'http'
import { initDB } from './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const envPath = path.join(__dirname, '.env')
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8')
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim()
    if (trimmed && !trimmed.startsWith('#')) {
      const eqIdx = trimmed.indexOf('=')
      if (eqIdx > -1) {
        const key = trimmed.slice(0, eqIdx).trim()
        const val = trimmed.slice(eqIdx + 1).trim()
        if (!process.env[key]) process.env[key] = val
      }
    }
  }
}
import authRoutes from './routes/auth.js'
import destinationRoutes from './routes/destinations.js'
import bookingRoutes from './routes/bookings.js'
import tourRoutes from './routes/tours.js'
import productRoutes from './routes/products.js'
import cartRoutes from './routes/cart.js'
import chatRoutes from './routes/chat.js'
import searchRoutes from './routes/search.js'
import dashboardRoutes from './routes/dashboard.js'
import chatbotRoutes from './routes/chatbot.js'

const app = express()
const server = http.createServer(app)

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Auth middleware
import { authenticate } from './middleware/auth.js'

app.use('/api/auth', authRoutes)
app.use('/api/dashboard', authenticate, dashboardRoutes)
app.use('/api/destinations', authenticate, destinationRoutes)
app.use('/api/bookings', authenticate, bookingRoutes)
app.use('/api/tours', authenticate, tourRoutes)
app.use('/api/products', authenticate, productRoutes)
app.use('/api/cart', authenticate, cartRoutes)
app.use('/api/chat', authenticate, chatRoutes)
app.use('/api/search', authenticate, searchRoutes)
app.use('/api/chatbot', authenticate, chatbotRoutes)

// WebSocket for chat
const wss = new WebSocketServer({ server })
const clients = {}

wss.on('connection', (ws, req) => {
  const url = new URL(req.url, 'http://localhost')
  const userId = parseInt(url.searchParams.get('userId'))
  if (!userId) { ws.close(); return }

  clients[userId] = ws
  console.log(`User ${userId} connected via WebSocket`)

  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data)
      if (msg.type === 'message') {
        const targetWs = clients[msg.receiverId]
        if (targetWs && targetWs.readyState === ws.OPEN) {
          targetWs.send(JSON.stringify(msg))
        }
      }
    } catch (e) { console.error('WS error:', e) }
  })

  ws.on('close', () => {
    delete clients[userId]
    console.log(`User ${userId} disconnected`)
  })
})

initDB()

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
