import { useState } from 'react'
import { X, Edit2, Save, Eye, EyeOff } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: string
  department?: string
  studentId?: string
  contact?: string
}

interface AccountInfoProps {
  user: User
  onClose: () => void
  onUpdate: (updatedUser: User) => void
}

export default function AccountInfo({ user, onClose, onUpdate }: AccountInfoProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [editedUser, setEditedUser] = useState<User>(user)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleEdit = () => {
    setError('')
    setSuccess('')
    setIsEditing(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setEditedUser({ ...editedUser, [field]: value })
    setError('')
  }

  const validateInputs = () => {
    if (!editedUser.name.trim()) {
      setError('Name cannot be empty')
      return false
    }
    if (!editedUser.email.trim()) {
      setError('Email cannot be empty')
      return false
    }
    if (!editedUser.email.includes('@')) {
      setError('Please enter a valid email')
      return false
    }
    if (editedUser.contact && editedUser.contact.length > 0 && editedUser.contact.length < 10) {
      setError('Contact number should be at least 10 digits')
      return false
    }
    if (password || confirmPassword) {
      if (password.length < 6) {
        setError('Password must be at least 6 characters')
        return false
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return false
      }
    }
    return true
  }

  const handleSave = () => {
    if (!validateInputs()) return

    // Update user data
    const updatedData = { ...editedUser }
    if (password) {
      // In a real app, you'd hash this and send to backend
      localStorage.setItem('userPassword', password)
    }

    onUpdate(updatedData)
    localStorage.setItem('user', JSON.stringify(updatedData))
    setSuccess('Account information updated successfully!')
    setPassword('')
    setConfirmPassword('')
    
    setTimeout(() => {
      setIsEditing(false)
      setSuccess('')
    }, 1500)
  }

  const handleCancel = () => {
    setEditedUser(user)
    setPassword('')
    setConfirmPassword('')
    setError('')
    setSuccess('')
    setIsEditing(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Account Information</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Success Message */}
          {success && (
            <div className="p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded">
              <p className="font-medium">✓ {success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
              <p className="font-medium">⚠️ {error}</p>
            </div>
          )}

          {!isEditing ? (
            // View Mode
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Full Name</p>
                  <p className="text-lg font-semibold text-gray-900">{user.name}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Email Address</p>
                  <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Role</p>
                  <p className="text-lg font-semibold text-blue-600 capitalize">{user.role}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Contact Number</p>
                  <p className="text-lg font-semibold text-gray-900">{user.contact || '—'}</p>
                </div>
                {user.department && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium">Department</p>
                    <p className="text-lg font-semibold text-gray-900">{user.department}</p>
                  </div>
                )}
                {user.studentId && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 font-medium">Student ID</p>
                    <p className="text-lg font-semibold text-gray-900">{user.studentId}</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleEdit}
                className="w-full flex items-center justify-center gap-2 mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Edit2 className="w-5 h-5" />
                Edit Account Information
              </button>
            </div>
          ) : (
            // Edit Mode
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editedUser.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editedUser.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number
                </label>
                <input
                  type="tel"
                  value={editedUser.contact || ''}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  placeholder="Enter your contact number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="border-t pt-4 mt-4">
                <h3 className="font-semibold text-gray-900 mb-4">Change Password (Optional)</h3>

                <div className="relative mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Leave empty to keep current password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
