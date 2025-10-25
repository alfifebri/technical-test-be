'use client'

import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth() // ⬅ ini penting banget bro!
  const router = useRouter()

  useEffect(() => {
    if (user === null) {
      router.push('/login')
    }
  }, [user, router])

  // Kalau masih loading, jangan render halaman dulu
  if (user === null) {
    return (
      <div style={{ textAlign: 'center', marginTop: 50 }}>
        <h3>Checking login...</h3>
      </div>
    )
  }

  // Kalau user udah login
  return <>{children}</>
}
