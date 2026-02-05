import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  role: 'student' | 'hod' | 'principal' | 'admin' | 'secretary'
  department?: string
  studentId?: string
  contact?: string
}

interface AuthStore {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  updateUser: (updatedUser: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  login: async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (response.ok) {
        set({ user: data.user })
        localStorage.setItem('user', JSON.stringify(data.user))
        localStorage.setItem('token', data.token)
        return { success: true }
      } else {
        return { success: false, error: data.message || 'Incorrect email or password' }
      }
    } catch (error) {
      console.error('Login failed:', error)
      return { success: false, error: 'An unexpected error occurred' }
    }
  },
  logout: () => {
    set({ user: null })
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  },
  updateUser: (updatedUser: User) => {
    set({ user: updatedUser })
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }
}))
