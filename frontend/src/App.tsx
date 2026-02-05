import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import CollegeInfoPage from './pages/CollegeInfoPage'
import StudentDashboard from './pages/StudentDashboard'
import HODDashboard from './pages/HODDashboard'
import PrincipalDashboard from './pages/PrincipalDashboard'
import CollegeDashboard from './pages/CollegeDashboard'
import FacultyDashboard from './pages/FacultyDashboard'
import AccountInfo from './components/AccountInfo'

function App() {
  const { user, updateUser } = useAuthStore()
  const [showAccountInfo, setShowAccountInfo] = useState(false)

  // Check if user can access a dashboard based on their role
  const canAccessStudent = (role: string) => ['student', 'hod', 'principal', 'secretary'].includes(role)
  const canAccessHOD = (role: string) => ['hod', 'principal', 'secretary'].includes(role)
  const canAccessFaculty = (role: string) => role === 'faculty'
  const canAccessPrincipal = (role: string) => ['principal', 'secretary'].includes(role)
  const canAccessCollege = (role: string) => role === 'secretary'

  const handleUpdateUser = (updatedUser: typeof user) => {
    updateUser(updatedUser)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to={`/${user.role === 'secretary' ? 'college' : user.role === 'faculty' ? 'faculties' : user.role}-dashboard`} /> : <CollegeInfoPage />} />
        <Route path="/login" element={user ? <Navigate to={`/${user.role === 'secretary' ? 'college' : user.role === 'faculty' ? 'faculties' : user.role}-dashboard`} /> : <LoginPage />} />
        
        {user ? (
          <>
            <Route path="/student-dashboard" element={canAccessStudent(user.role) ? <StudentDashboard onAccountInfo={() => setShowAccountInfo(true)} /> : <Navigate to="/login" />} />
            <Route path="/faculties-dashboard" element={canAccessFaculty(user.role) ? <FacultyDashboard onAccountInfo={() => setShowAccountInfo(true)} /> : <Navigate to="/login" />} />
            <Route path="/hod-dashboard" element={canAccessHOD(user.role) ? <HODDashboard onAccountInfo={() => setShowAccountInfo(true)} /> : <Navigate to="/login" />} />
            <Route path="/principal-dashboard" element={canAccessPrincipal(user.role) ? <PrincipalDashboard onAccountInfo={() => setShowAccountInfo(true)} /> : <Navigate to="/login" />} />
            <Route path="/college-dashboard" element={canAccessCollege(user.role) ? <CollegeDashboard onAccountInfo={() => setShowAccountInfo(true)} /> : <Navigate to="/login" />} />
            <Route path="/dashboard" element={<Navigate to={`/${user.role === 'secretary' ? 'college' : user.role === 'faculty' ? 'faculties' : user.role}-dashboard`} />} />
          </>
        ) : null}
      </Routes>

      {/* Account Info Modal */}
      {showAccountInfo && user && (
        <AccountInfo
          user={user}
          onClose={() => setShowAccountInfo(false)}
          onUpdate={handleUpdateUser}
        />
      )}
    </BrowserRouter>
  )
}

export default App
