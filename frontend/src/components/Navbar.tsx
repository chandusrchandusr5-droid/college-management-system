import { LogOut, User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

interface NavbarProps {
  user: { id: string; name: string; email: string; role: string; contact?: string; department?: string; studentId?: string } | null
  onLogout: () => void
  onAccountInfo?: () => void
}

export default function Navbar({ user, onLogout, onAccountInfo }: NavbarProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  // Get accessible dashboards based on role
  const getAccessibleDashboards = (role: string) => {
    const dashboards: { label: string; path: string }[] = []

    if (['student', 'hod', 'principal', 'secretary'].includes(role)) {
      dashboards.push({ label: 'Student', path: '/student-dashboard' })
    }
    if (['hod', 'principal', 'secretary'].includes(role)) {
      dashboards.push({ label: 'HOD', path: '/hod-dashboard' })
    }
    if (role === 'faculty') {
      dashboards.push({ label: 'Faculties', path: '/faculties-dashboard' })
    }
    if (['principal', 'secretary'].includes(role)) {
      dashboards.push({ label: 'Principal', path: '/principal-dashboard' })
    }
    if (role === 'secretary') {
      dashboards.push({ label: 'College', path: '/college-dashboard' })
    }

    return dashboards
  }

  const dashboards = user ? getAccessibleDashboards(user.role) : []

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <span className="text-white font-bold text-lg">DU</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Dream University</h1>
          </div>

          <div className="flex items-center gap-6">
            {/* Dashboard Navigation Links */}
            {dashboards.length > 1 && (
              <div className="hidden md:flex items-center gap-4 border-l border-gray-200 pl-4">
                {dashboards.map((dashboard) => (
                  <button
                    key={dashboard.path}
                    onClick={() => navigate(dashboard.path)}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                      location.pathname === dashboard.path
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {dashboard.label}
                  </button>
                ))}
              </div>
            )}

            <div className="hidden md:flex items-center gap-2">
              <span className="text-gray-700 font-medium">{user?.name}</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
                {user?.role}
              </span>
            </div>

            {/* Account Info Button */}
            <button
              onClick={onAccountInfo}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
            >
              <User className="w-4 h-4" />
              <span className="hidden md:inline">Account</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
