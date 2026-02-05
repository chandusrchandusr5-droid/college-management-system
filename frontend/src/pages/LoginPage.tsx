import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { BookOpen, Lock, Mail, Eye, EyeOff, CheckCircle } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = await login(email, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error || 'Incorrect email or password. Please try again.')
      }
    } catch (error) {
      console.error('Login failed:', error)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Demo login handler
  const demoLogin = async (role: string) => {
    setLoading(true)
    const demoCredentials: { [key: string]: { email: string; password: string } } = {
      student: { email: 'student@college.edu', password: 'demo123' },
      hod: { email: 'hod@college.edu', password: 'demo123' },
      principal: { email: 'principal@college.edu', password: 'demo123' },
      secretary: { email: 'secretary@college.edu', password: 'demo123' },
      faculty: { email: 'faculty@college.edu', password: 'demo123' },
    }
    const creds = demoCredentials[role]
    setEmail(creds.email)
    setPassword(creds.password)
    setTimeout(() => {
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-teal-900 to-purple-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Minimal Background - 2 Color Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Minimal Premium Card Container */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          {/* Header Section - Minimal */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent mb-2">
              Dream University
            </h1>
            <p className="text-sm text-gray-300 font-light tracking-wide">
              Excellence In Education
            </p>
          </div>

          {/* Login Form - Minimal */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-3 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30 transition-all duration-300 text-white placeholder:text-gray-500"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-3 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30 transition-all duration-300 text-white placeholder:text-gray-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                <div className="flex items-start gap-3">
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Sign In Button - Minimal Premium */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-gradient-to-br from-slate-950 via-teal-900 to-purple-950 text-xs text-gray-400 uppercase tracking-wider">Demo Accounts</span>
            </div>
          </div>

          {/* Demo Buttons - Minimal */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: 'secretary', label: 'Secretary' },
                { role: 'principal', label: 'Principal' },
                { role: 'hod', label: 'HOD' },
                { role: 'faculty', label: 'Faculty' },
              ].map(({ role, label }) => (
                <button
                  key={role}
                  onClick={() => demoLogin(role)}
                  className="py-2 px-3 bg-white/5 border border-white/10 hover:border-cyan-400/50 text-white font-medium text-sm rounded-lg transition-all duration-300"
                >
                  <span className="w-1 h-1 bg-white rounded-full group-hover:scale-150 transition-transform"></span>
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => demoLogin('student')}
              className="w-full py-2 px-3 bg-white/5 border border-white/10 hover:border-cyan-400/50 text-white font-medium text-sm rounded-lg transition-all duration-300"
            >
              Student (Full Demo)
            </button>
          </div>

          {/* Security Note */}
          <div className="p-3 bg-cyan-500/5 border border-cyan-400/20 rounded-xl mt-8">
            <p className="text-xs text-cyan-300 font-medium text-center">
              ✓ Secure encrypted connection • Data protected
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 space-y-2">
          <p className="text-gray-400 text-xs">
            © 2026 Dream University
          </p>
          <p className="text-gray-500 text-xs">
            Secure Education Management System
          </p>
        </div>
      </div>
    </div>
  )
}
