import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { LogOut, Book, BarChart3, Calendar, Activity, User, Search, Plus, X, AlertCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function StudentDashboard({ onAccountInfo }: { onAccountInfo?: () => void }) {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')
  const [searchMarks, setSearchMarks] = useState('')
  const [searchAttendance, setSearchAttendance] = useState('')
  const [searchActivities, setSearchActivities] = useState('')
  const [showComplaintModal, setShowComplaintModal] = useState(false)
  const [complaintTitle, setComplaintTitle] = useState('')
  const [complaintDescription, setComplaintDescription] = useState('')
  const [complaintCategory, setComplaintCategory] = useState('Academic')
  const [complaints, setComplaints] = useState<any[]>([])
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const marksData = [
    { subject: 'Mathematics', marks: 85, outOf: 100, grade: 'A' },
    { subject: 'Physics', marks: 92, outOf: 100, grade: 'A+' },
    { subject: 'Chemistry', marks: 78, outOf: 100, grade: 'B+' },
    { subject: 'English', marks: 88, outOf: 100, grade: 'A' },
    { subject: 'CS', marks: 95, outOf: 100, grade: 'A+' },
    { subject: 'Biology', marks: 82, outOf: 100, grade: 'A' },
  ]

  const attendanceData = [
    { month: 'Jan', attendance: 92, classes: 18 },
    { month: 'Feb', attendance: 88, classes: 17 },
    { month: 'Mar', attendance: 95, classes: 19 },
    { month: 'Apr', attendance: 90, classes: 18 },
    { month: 'May', attendance: 93, classes: 19 },
  ]

  const activities = [
    { id: 1, name: 'Science Fair', date: '2026-02-15', status: 'Participated', category: 'Academic' },
    { id: 2, name: 'Sports Day 2026', date: '2026-02-20', status: 'Upcoming', category: 'Sports' },
    { id: 3, name: 'Debate Competition', date: '2026-02-25', status: 'Registered', category: 'Competition' },
    { id: 4, name: 'Coding Marathon', date: '2026-03-05', status: 'Participated', category: 'Tech' },
    { id: 5, name: 'Cultural Fest 2026', date: '2026-03-15', status: 'Registered', category: 'Cultural' },
    { id: 6, name: 'Workshop: AI & ML', date: '2026-03-20', status: 'Upcoming', category: 'Workshop' },
  ]

  const handleComplaintSubmit = () => {
    if (!complaintTitle.trim() || !complaintDescription.trim()) {
      alert('Please fill in all fields')
      return
    }

    const newComplaint = {
      id: Date.now(),
      studentName: user?.name,
      studentId: user?.id,
      title: complaintTitle,
      description: complaintDescription,
      category: complaintCategory,
      submittedAt: new Date().toLocaleString(),
      status: 'Pending',
    }

    // Store in localStorage to make it accessible in other dashboards
    const existingComplaints = JSON.parse(localStorage.getItem('studentComplaints') || '[]')
    existingComplaints.push(newComplaint)
    localStorage.setItem('studentComplaints', JSON.stringify(existingComplaints))

    setComplaints([...complaints, newComplaint])
    setComplaintTitle('')
    setComplaintDescription('')
    setComplaintCategory('Academic')
    setSubmitSuccess(true)
    setTimeout(() => {
      setShowComplaintModal(false)
      setSubmitSuccess(false)
    }, 2000)
  }

  const filteredMarks = marksData.filter(item =>
    item.subject.toLowerCase().includes(searchMarks.toLowerCase())
  )

  const filteredActivities = activities.filter(item =>
    item.name.toLowerCase().includes(searchActivities.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} onAccountInfo={onAccountInfo} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome, {user?.name}!
          </h1>
          <p className="text-gray-600">
            Monitor your academic progress and activities
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('marks')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'marks'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Marks
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'attendance'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Attendance
          </button>
          <button
            onClick={() => setActiveTab('activities')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'activities'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Activities
          </button>
          <button
            onClick={() => setActiveTab('complaints')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'complaints'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Complaints
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Average Marks</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">88.4%</p>
                </div>
                <Book className="w-12 h-12 text-blue-500 opacity-20" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Attendance</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">91.25%</p>
                </div>
                <Calendar className="w-12 h-12 text-green-500 opacity-20" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Subjects</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">5</p>
                </div>
                <BarChart3 className="w-12 h-12 text-purple-500 opacity-20" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Activities</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
                </div>
                <Activity className="w-12 h-12 text-pink-500 opacity-20" />
              </div>
            </div>
          </div>
        )}

        {/* Marks Tab */}
        {activeTab === 'marks' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Subject Wise Marks</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredMarks}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="marks" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Subject Scores</h2>
                <div className="relative w-48">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search subjects..."
                    value={searchMarks}
                    onChange={(e) => setSearchMarks(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-4">
                {filteredMarks.map((item, idx) => (
                  <div key={idx} className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <span className="font-semibold text-gray-800">{item.subject}</span>
                        <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-bold">{item.grade}</span>
                      </div>
                      <span className="text-lg font-bold text-blue-600">{item.marks}/{item.outOf}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all"
                        style={{ width: `${(item.marks / item.outOf) * 100}%` }}
                      ></div>
                    </div>
                    <div className="mt-1 text-xs text-gray-600">
                      {Math.round((item.marks / item.outOf) * 100)}% - {item.marks >= 90 ? 'Excellent' : item.marks >= 80 ? 'Good' : 'Average'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Attendance Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    formatter={(value) => `${value}%`}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 6 }}
                    activeDot={{ r: 8 }}
                    name="Attendance %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Attendance Summary</h2>
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-gray-600 text-sm font-medium">Overall Attendance</p>
                  <p className="text-3xl font-bold text-blue-600 mt-1">91.6%</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <p className="text-xs text-gray-600 font-medium">Present</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">91</p>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <p className="text-xs text-gray-600 font-medium">Absent</p>
                    <p className="text-2xl font-bold text-red-600 mt-1">8</p>
                  </div>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                  <p className="text-xs text-gray-600 font-medium">Leave Approved</p>
                  <p className="text-xl font-bold text-yellow-600 mt-1">1</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Activities & Events</h2>
              <div className="relative w-64">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search activities..."
                  value={searchActivities}
                  onChange={(e) => setSearchActivities(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="card p-4 border-l-4 border-blue-500 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{activity.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">📅 {activity.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                      {activity.category}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        activity.status === 'Participated'
                          ? 'bg-green-100 text-green-700'
                          : activity.status === 'Upcoming'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Complaint Management</h2>
              <button
                onClick={() => setShowComplaintModal(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                Register Complaint
              </button>
            </div>

            {complaints.length === 0 ? (
              <div className="card p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No complaints registered yet</p>
                <p className="text-gray-500 text-sm mt-2">Click "Register Complaint" to submit your first complaint</p>
              </div>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <div key={complaint.id} className="card p-6 border-l-4 border-red-500">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{complaint.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">📅 {complaint.submittedAt}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        complaint.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-3">{complaint.description}</p>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                      {complaint.category}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Complaint Modal */}
        {showComplaintModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Register Complaint</h2>
                <button
                  onClick={() => setShowComplaintModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {submitSuccess ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Complaint Submitted Successfully!</h3>
                  <p className="text-gray-600">Your complaint has been registered and will be reviewed by the Secretary and Principal.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Complaint Title</label>
                    <input
                      type="text"
                      value={complaintTitle}
                      onChange={(e) => setComplaintTitle(e.target.value)}
                      placeholder="Brief title of your complaint"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={complaintCategory}
                      onChange={(e) => setComplaintCategory(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option>Academic</option>
                      <option>Disciplinary</option>
                      <option>Facilities</option>
                      <option>Fees</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={complaintDescription}
                      onChange={(e) => setComplaintDescription(e.target.value)}
                      placeholder="Detailed description of your complaint..."
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleComplaintSubmit}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Submit Complaint
                    </button>
                    <button
                      onClick={() => setShowComplaintModal(false)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
