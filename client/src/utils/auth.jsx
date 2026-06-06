import React, { createContext, useContext, useState, useEffect } from 'react'
import { useUser, useAuth as useClerkAuth } from '@clerk/react'
import axios from 'axios'
import { setGetToken } from './api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const { isSignedIn, user: clerkUser, isLoaded } = useUser()
  const { getToken, signOut } = useClerkAuth()
  const [localUser, setLocalUser] = useState(null)
  const [syncing, setSyncing] = useState(true)

  useEffect(() => {
    setGetToken(() => getToken())
  }, [getToken])

  useEffect(() => {
    if (!isLoaded) return
    if (!isSignedIn) {
      setSyncing(false)
      return
    }

    const syncUser = async () => {
      try {
        const token = await getToken()
        const res = await axios.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setLocalUser(res.data.user)
      } catch {}
      setSyncing(false)
    }
    syncUser()
  }, [isLoaded, isSignedIn, getToken])

  const logout = async () => {
    await signOut()
    setLocalUser(null)
  }

  return (
    <AuthContext.Provider value={{ user: localUser, loading: !isLoaded || syncing, logout, getAuthToken: getToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}