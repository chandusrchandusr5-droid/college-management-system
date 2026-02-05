import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { Users, TrendingUp, Award, BookOpen, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function HODDashboard({ onAccountInfo }: { onAccountInfo?: () => void }) {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')
  const [showStudentsModal, setShowStudentsModal] = useState(false)
  const [modalTab, setModalTab] = useState('summary')

  const studentPerformance = [
    { name: 'Excellent (90+)', count: 45, percentage: 28 },
    { name: 'Good (80-89)', count: 62, percentage: 39 },
    { name: 'Average (70-79)', count: 38, percentage: 24 },
    { name: 'Below Avg (60-69)', count: 15, percentage: 9 },
  ]

  const departmentData = [
    { month: 'Jan', attendance: 88, performance: 82, students: 155 },
    { month: 'Feb', attendance: 91, performance: 85, students: 158 },
    { month: 'Mar', attendance: 89, performance: 83, students: 160 },
    { month: 'Apr', attendance: 93, performance: 87, students: 160 },
    { month: 'May', attendance: 91, performance: 86, students: 160 },
  ]

  const topStudents = [
    { id: 1, name: 'Raj Kumar', email: 'raj.kumar@college.edu', cgpa: 8.9, semester: 6, status: 'Excellent' },
    { id: 2, name: 'Priya Singh', email: 'priya.singh@college.edu', cgpa: 8.8, semester: 5, status: 'Excellent' },
    { id: 3, name: 'Amit Patel', email: 'amit.patel@college.edu', cgpa: 8.7, semester: 6, status: 'Excellent' },
    { id: 4, name: 'Sneha Sharma', email: 'sneha.sharma@college.edu', cgpa: 8.6, semester: 4, status: 'Excellent' },
    { id: 5, name: 'Vikram Joshi', email: 'vikram.joshi@college.edu', cgpa: 8.5, semester: 5, status: 'Good' },
    { id: 6, name: 'Pooja Desai', email: 'pooja.desai@college.edu', cgpa: 8.4, semester: 6, status: 'Good' },
  ]

  const facultyList = [
    { id: 1, name: 'Dr. Rajesh Kumar', specialization: 'Data Science', email: 'rajesh.kumar@college.edu', phone: '+91-9876543210' },
    { id: 2, name: 'Prof. Meera Singh', specialization: 'Algorithms', email: 'meera.singh@college.edu', phone: '+91-9876543211' },
    { id: 3, name: 'Dr. Amit Verma', specialization: 'Web Development', email: 'amit.verma@college.edu', phone: '+91-9876543212' },
    { id: 4, name: 'Prof. Priya Sharma', specialization: 'Database Systems', email: 'priya.sharma@college.edu', phone: '+91-9876543213' },
    { id: 5, name: 'Dr. Arun Patel', specialization: 'AI/ML', email: 'arun.patel@college.edu', phone: '+91-9876543214' },
  ]

  const departmentsList = [
    { id: 1, name: 'Computer Science & Engineering', code: 'CSE', faculty: 18, labs: 8, seats: 120 },
    { id: 2, name: 'Information Technology', code: 'IT', faculty: 15, labs: 6, seats: 100 },
    { id: 3, name: 'Artificial Intelligence', code: 'AI', faculty: 12, labs: 5, seats: 80 },
  ]

  const allStudents = [
    { id: 1, name: 'Raj Kumar', email: 'raj.kumar@college.edu', cgpa: 8.9, semester: 6 },
    { id: 2, name: 'Priya Singh', email: 'priya.singh@college.edu', cgpa: 8.8, semester: 5 },
    { id: 3, name: 'Amit Patel', email: 'amit.patel@college.edu', cgpa: 8.7, semester: 6 },
    { id: 4, name: 'Sneha Sharma', email: 'sneha.sharma@college.edu', cgpa: 8.6, semester: 4 },
    { id: 5, name: 'Vikram Joshi', email: 'vikram.joshi@college.edu', cgpa: 8.5, semester: 5 },
    { id: 6, name: 'Pooja Desai', email: 'pooja.desai@college.edu', cgpa: 8.4, semester: 6 },
    { id: 7, name: 'Arun Verma', email: 'arun.verma@college.edu', cgpa: 8.3, semester: 4 },
    { id: 8, name: 'Isha Nair', email: 'isha.nair@college.edu', cgpa: 8.2, semester: 5 },
    { id: 9, name: 'Rohan Gupta', email: 'rohan.gupta@college.edu', cgpa: 8.1, semester: 6 },
    { id: 10, name: 'Divya Kapoor', email: 'divya.kapoor@college.edu', cgpa: 8.0, semester: 4 },
    { id: 11, name: 'Nikhil Singh', email: 'nikhil.singh@college.edu', cgpa: 7.9, semester: 5 },
    { id: 12, name: 'Anaya Kumari', email: 'anaya.kumari@college.edu', cgpa: 7.8, semester: 6 },
    { id: 13, name: 'Sanjay Reddy', email: 'sanjay.reddy@college.edu', cgpa: 7.7, semester: 4 },
    { id: 14, name: 'Meera Patel', email: 'meera.patel@college.edu', cgpa: 7.6, semester: 5 },
    { id: 15, name: 'Akshay Sharma', email: 'akshay.sharma@college.edu', cgpa: 7.5, semester: 6 },
    { id: 16, name: 'Kavya Singh', email: 'kavya.singh@college.edu', cgpa: 7.4, semester: 4 },
    { id: 17, name: 'Arjun Khanna', email: 'arjun.khanna@college.edu', cgpa: 7.3, semester: 5 },
    { id: 18, name: 'Neha Desai', email: 'neha.desai@college.edu', cgpa: 7.2, semester: 6 },
    { id: 19, name: 'Varun Kumar', email: 'varun.kumar@college.edu', cgpa: 7.1, semester: 4 },
    { id: 20, name: 'Ritika Gupta', email: 'ritika.gupta@college.edu', cgpa: 7.0, semester: 5 },
    { id: 21, name: 'Harsh Joshi', email: 'harsh.joshi@college.edu', cgpa: 6.9, semester: 6 },
    { id: 22, name: 'Zara Khan', email: 'zara.khan@college.edu', cgpa: 6.8, semester: 4 },
    { id: 23, name: 'Prakash Rao', email: 'prakash.rao@college.edu', cgpa: 6.7, semester: 5 },
    { id: 24, name: 'Swati Verma', email: 'swati.verma@college.edu', cgpa: 6.6, semester: 6 },
    { id: 25, name: 'Sameer Patel', email: 'sameer.patel@college.edu', cgpa: 6.5, semester: 4 },
    { id: 26, name: 'Priyanka Singh', email: 'priyanka.singh@college.edu', cgpa: 6.4, semester: 5 },
    { id: 27, name: 'Tanvi Nair', email: 'tanvi.nair@college.edu', cgpa: 6.3, semester: 6 },
    { id: 28, name: 'Ravi Kumar', email: 'ravi.kumar@college.edu', cgpa: 6.2, semester: 4 },
    { id: 29, name: 'Isha Desai', email: 'isha.desai@college.edu', cgpa: 6.1, semester: 5 },
    { id: 30, name: 'Abhinav Sharma', email: 'abhinav.sharma@college.edu', cgpa: 6.0, semester: 6 },
    { id: 31, name: 'Neelam Kumari', email: 'neelam.kumari@college.edu', cgpa: 5.9, semester: 4 },
    { id: 32, name: 'Vishal Sharma', email: 'vishal.sharma@college.edu', cgpa: 5.8, semester: 5 },
    { id: 33, name: 'Aisha Patel', email: 'aisha.patel@college.edu', cgpa: 5.7, semester: 6 },
    { id: 34, name: 'Deepak Singh', email: 'deepak.singh@college.edu', cgpa: 5.6, semester: 4 },
    { id: 35, name: 'Pooja Singh', email: 'pooja.singh@college.edu', cgpa: 5.5, semester: 5 },
    { id: 36, name: 'Ankit Verma', email: 'ankit.verma@college.edu', cgpa: 5.4, semester: 6 },
    { id: 37, name: 'Anjali Sharma', email: 'anjali.sharma@college.edu', cgpa: 5.3, semester: 4 },
    { id: 38, name: 'Manish Nair', email: 'manish.nair@college.edu', cgpa: 5.2, semester: 5 },
    { id: 39, name: 'Shreya Desai', email: 'shreya.desai@college.edu', cgpa: 5.1, semester: 6 },
    { id: 40, name: 'Atul Kumar', email: 'atul.kumar@college.edu', cgpa: 5.0, semester: 4 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} onAccountInfo={onAccountInfo} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Department Dashboard
          </h1>
          <p className="text-gray-600">
            Manage and monitor your department's academic performance
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div 
            onClick={() => {
              setModalTab('students')
              setShowStudentsModal(true)
            }}
            className="card p-6 cursor-pointer hover:shadow-lg hover:border-blue-400 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{allStudents.length}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div 
            onClick={() => {
              setModalTab('faculty')
              setShowStudentsModal(true)
            }}
            className="card p-6 cursor-pointer hover:shadow-lg hover:border-green-400 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Faculty Members</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{facultyList.length}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div 
            onClick={() => {
              setModalTab('departments')
              setShowStudentsModal(true)
            }}
            className="card p-6 cursor-pointer hover:shadow-lg hover:border-purple-400 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Departments</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{departmentsList.length}</p>
              </div>
              <BookOpen className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Achievements</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">23</p>
              </div>
              <Award className="w-12 h-12 text-pink-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-4 font-medium transition-colors ${
              activeTab === 'overview'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`pb-4 px-4 font-medium transition-colors ${
              activeTab === 'performance'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Performance
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`pb-4 px-4 font-medium transition-colors ${
              activeTab === 'students'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Top Students
          </button>
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={studentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Department Overview</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
                  <span className="text-gray-700 font-medium">Faculty Members</span>
                  <span className="text-xl font-bold text-blue-600">15</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 border-l-4 border-green-500 rounded-lg">
                  <span className="text-gray-700 font-medium">Active Programs</span>
                  <span className="text-xl font-bold text-green-600">4</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 border-l-4 border-purple-500 rounded-lg">
                  <span className="text-gray-700 font-medium">Lab Facilities</span>
                  <span className="text-xl font-bold text-purple-600">8</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-pink-50 border-l-4 border-pink-500 rounded-lg">
                  <span className="text-gray-700 font-medium">Certifications Achieved</span>
                  <span className="text-xl font-bold text-pink-600">12</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Department Trend</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="attendance" stroke="#3b82f6" name="Attendance %" />
                <Line type="monotone" dataKey="performance" stroke="#8b5cf6" name="Avg Marks %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Students</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-50">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Rank</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">CGPA</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Semester</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {topStudents.map((student, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center justify-center w-7 h-7 bg-blue-100 text-blue-700 rounded-full font-bold text-sm">
                          {idx + 1}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-900 font-medium">{student.name}</td>
                      <td className="py-3 px-4 text-gray-600 text-sm">{student.email}</td>
                      <td className="py-3 px-4">
                        <span className="text-blue-600 font-bold text-lg">{student.cgpa}</span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{student.semester}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Students Modal */}
        {showStudentsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-screen overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-center justify-between text-white">
                <h2 className="text-2xl font-bold">Department Overview</h2>
                <button
                  onClick={() => setShowStudentsModal(false)}
                  className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Tabs */}
              <div className="flex gap-2 bg-gray-100 p-4 border-b border-gray-200">
                <button
                  onClick={() => setModalTab('summary')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'summary'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Summary
                </button>
                <button
                  onClick={() => setModalTab('departments')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'departments'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Departments ({departmentsList.length})
                </button>
                <button
                  onClick={() => setModalTab('faculty')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'faculty'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Faculty ({facultyList.length})
                </button>
                <button
                  onClick={() => setModalTab('students')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'students'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Students ({allStudents.length})
                </button>
              </div>

              <div className="p-6">
                {/* Summary Tab */}
                {modalTab === 'summary' && (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Total Students</p>
                        <p className="text-4xl font-bold text-blue-600 mt-3">{allStudents.length}</p>
                      </div>
                      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Faculty Members</p>
                        <p className="text-4xl font-bold text-green-600 mt-3">{facultyList.length}</p>
                      </div>
                      <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Departments</p>
                        <p className="text-4xl font-bold text-purple-600 mt-3">{departmentsList.length}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Departments Tab */}
                {modalTab === 'departments' && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">All Departments ({departmentsList.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departmentsList.map((dept) => (
                        <div key={dept.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all bg-white">
                          <p className="font-bold text-gray-900 text-lg">{dept.name}</p>
                          <p className="text-sm text-gray-600 mt-1">📝 Code: {dept.code}</p>
                          <div className="mt-4 space-y-2 border-t pt-3">
                            <p className="text-gray-700 font-semibold">👨‍🏫 Faculty: <span className="text-green-600 text-lg">{dept.faculty}</span></p>
                            <p className="text-gray-700 font-semibold">🔬 Labs: <span className="text-blue-600 text-lg">{dept.labs}</span></p>
                            <p className="text-gray-700 font-semibold">🎓 Total Seats: <span className="text-purple-600 text-lg">{dept.seats}</span></p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Faculty Tab */}
                {modalTab === 'faculty' && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Faculty Members ({facultyList.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                      {facultyList.map((faculty) => (
                        <div key={faculty.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all bg-white">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                              {faculty.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-gray-900">{faculty.name}</p>
                              <p className="text-xs text-gray-600 mt-1">📚 {faculty.specialization}</p>
                              <p className="text-xs text-gray-600 mt-1">✉️ {faculty.email}</p>
                              <p className="text-xs text-gray-600 mt-1">📱 {faculty.phone}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Students Tab */}
                {modalTab === 'students' && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">All Students ({allStudents.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {allStudents.map((student) => (
                        <div key={student.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all bg-white">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm">
                              {student.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-gray-900">{student.name}</p>
                              <p className="text-xs text-gray-600 mt-1">{student.email}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                                  CGPA: {student.cgpa}
                                </span>
                                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-semibold">
                                  Sem {student.semester}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
