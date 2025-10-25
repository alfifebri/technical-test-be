'use client'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
}

console.log("FIREBASE CONFIG CHECK:", firebaseConfig)
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  getToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
  const unsub = onAuthStateChanged(auth, async (u) => {
    setUser(u)
    if (u) {
      const token = await u.getIdToken()
      localStorage.setItem('fb_token', token)

      // 🔥 simpan juga ke cookie biar bisa dibaca middleware
      document.cookie = `fb_token=${token}; path=/;`;
    } else {
      localStorage.removeItem('fb_token')
      document.cookie = 'fb_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;'
    }
  })
  return () => unsub()
}, [])

  async function login(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password)
  }

  async function logout() {
    await signOut(auth)
    localStorage.removeItem('fb_token')
    setUser(null)
  }

  async function getTokenLocal() {
    if (!auth.currentUser) return null
    return await auth.currentUser.getIdToken()
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, getToken: getTokenLocal }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
