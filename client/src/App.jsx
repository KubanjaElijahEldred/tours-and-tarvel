import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/react'
import { AuthProvider, useAuth } from './utils/auth'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import MainHeader from './components/MainHeader'
import SplashScreen from './components/SplashScreen'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Destinations from './pages/Destinations'
import DestinationDetail from './pages/DestinationDetail'
import Bookings from './pages/Bookings'
import Tours from './pages/Tours'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import AdminProducts from './pages/AdminProducts'
import Chat from './pages/Chat'
import Chatbot from './pages/Chatbot'

function ProtectedLayout() {
  const { isSignedIn, isLoaded } = useUser()
  const { user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isLoaded) return null
  if (!isSignedIn) return <Navigate to="/login" />

  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <MainHeader onMenuToggle={() => setSidebarOpen(true)} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Routes>
        </div>
        <MobileNav />
      </div>
    </div>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />
  }

  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </AuthProvider>
  )
}