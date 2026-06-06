import jwt from 'jsonwebtoken'
import { getDB } from '../db.js'

const JWT_SECRET = process.env.JWT_SECRET || 'travelgo-secret-key-2026'
const CLERK_SECRET = process.env.CLERK_SECRET_KEY

let clerkClient = null

if (CLERK_SECRET && CLERK_SECRET !== 'sk_placeholder' && CLERK_SECRET.length > 10) {
  import('@clerk/backend').then(({ createClerkClient }) => {
    clerkClient = createClerkClient({ secretKey: CLERK_SECRET })
    console.log('Clerk auth configured')
  }).catch(() => {})
}

export async function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = auth.split(' ')[1]

  // Try Clerk auth first
  if (clerkClient) {
    try {
      const payload = await clerkClient.verifyToken(token)
      const clerkUser = await clerkClient.users.getUser(payload.sub)

      const db = getDB()
      let localUser = db.prepare('SELECT * FROM users WHERE clerk_id = ?').get(clerkUser.id)
      if (!localUser) {
        const result = db.prepare('INSERT INTO users (clerk_id, name, email, role) VALUES (?, ?, ?, ?)').run(
          clerkUser.id,
          clerkUser.fullName || clerkUser.username || clerkUser.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'User',
          clerkUser.primaryEmailAddress?.emailAddress || clerkUser.emailAddresses?.[0]?.emailAddress || '',
          clerkUser.publicMetadata?.role || 'user'
        )
        localUser = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid)
      }

      req.user = {
        id: localUser.id,
        clerkId: clerkUser.id,
        name: localUser.name,
        email: localUser.email,
        role: localUser.role,
      }
      return next()
    } catch {
      return res.status(401).json({ error: 'Invalid token' })
    }
  }

  // Fallback to legacy JWT auth
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    const db = getDB()
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(decoded.id)
    if (!user) return res.status(401).json({ error: 'User not found' })

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}