import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { BarChart3, TrendingUp, Users, Calendar, X, Eye, EyeOff, AlertCircle, Trash2, Plus } from 'lucide-react'
import Navbar from '../components/Navbar'
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function CollegeDashboard({ onAccountInfo }: { onAccountInfo?: () => void }) {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')
  const [showStudentsModal, setShowStudentsModal] = useState(false)
  const [modalTab, setModalTab] = useState('summary')
  const [showPassword, setShowPassword] = useState<Record<number, boolean>>({})
  const [complaints, setComplaints] = useState<any[]>([])
  const [showNewStudentModal, setShowNewStudentModal] = useState(false)
  const [newStudentName, setNewStudentName] = useState('')
  const [newStudentDept, setNewStudentDept] = useState('CSE')
  const [allStudents, setAllStudents] = useState<any[]>([])

  // Generate realistic Indian names
  const generateRealisticName = (index: number): string => {
    const firstNames = ['Raj', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Pooja', 'Arun', 'Isha', 'Rohan', 'Divya', 'Nikhil', 'Anaya', 'Sanjay', 'Meera', 'Akshay', 'Kavya', 'Arjun', 'Neha', 'Varun', 'Ritika', 'Harsh', 'Zara', 'Prakash', 'Swati', 'Sameer', 'Priyanka', 'Tanvi', 'Ravi', 'Isha', 'Abhinav', 'Neelam', 'Vishal', 'Aisha', 'Deepak', 'Pooja', 'Ankit', 'Anjali', 'Manish', 'Shreya', 'Atul', 'Arjun', 'Bhavna', 'Chetan', 'Disha', 'Eshan', 'Fiona', 'Gaurav', 'Hema', 'Ishan', 'Jaya']
    const lastNames = ['Kumar', 'Singh', 'Patel', 'Sharma', 'Joshi', 'Desai', 'Verma', 'Nair', 'Gupta', 'Kapoor', 'Khanna', 'Reddy', 'Rao', 'Khan', 'Sethi', 'Malhotra', 'Bhat', 'Iyer', 'Menon', 'Chopra']
    
    const firstName = firstNames[index % firstNames.length]
    const lastName = lastNames[(index + Math.floor(index / firstNames.length)) % lastNames.length]
    return `${firstName} ${lastName}`
  }

  useEffect(() => {
    // Load complaints from localStorage
    const savedComplaints = JSON.parse(localStorage.getItem('studentComplaints') || '[]')
    setComplaints(savedComplaints)
    
    // Load and set students
    const students = generateStudentData()
    setAllStudents(students)
  }, [])

  // Generate comprehensive student data with login/logout details
  const generateStudentData = () => {
    const students: any[] = []
    let studentId = 1
    const departments = ['CSE', 'ECE', 'ME', 'CE']
    const studentCounts: { [key: string]: number } = { CSE: 450, ECE: 380, ME: 420, CE: 320 }
    let nameIndex = 0

    departments.forEach((dept: string) => {
      for (let i = 0; i < studentCounts[dept]; i++) {
        const lastLoginDays = Math.floor(Math.random() * 30)
        const lastLogoutDays = Math.floor(Math.random() * 30)
        const studentName = generateRealisticName(nameIndex++)
        students.push({
          id: studentId++,
          name: studentName,
          email: `${studentName.toLowerCase().replace(' ', '.')}@college.edu`,
          password: `pass@${i + 1000}`,
          cgpa: (5 + Math.random() * 3.9).toFixed(2),
          semester: ((i % 8) + 1),
          department: dept,
          lastLogin: new Date(Date.now() - lastLoginDays * 24 * 60 * 60 * 1000).toLocaleString(),
          lastLogout: new Date(Date.now() - lastLogoutDays * 24 * 60 * 60 * 1000).toLocaleString(),
          status: lastLoginDays < 1 ? 'Online' : 'Offline',
          totalLogins: Math.floor(Math.random() * 100) + 20
        })
      }
    })
    return students
  }

  // Generate comprehensive faculty data with login/logout details
  const generateFacultyData = () => {
    const facultyList: any[] = []
    let facultyId = 1
    const specializations: { [key: string]: string[] } = {
      CSE: ['Data Science', 'Algorithms', 'Web Development', 'AI/ML', 'Database Systems', 'Cloud Computing', 'Cybersecurity', 'Mobile Apps'],
      ECE: ['Signal Processing', 'Circuit Design', 'Power Systems', 'Communication Systems', 'Microelectronics', 'VLSI Design', 'RF Engineering'],
      ME: ['Mechanical Design', 'Thermodynamics', 'Fluid Mechanics', 'Manufacturing', 'Robotics', 'CAD/CAM', 'Heat Transfer'],
      CE: ['Structural Analysis', 'Geotechnical', 'Transportation', 'Water Resources', 'Environmental', 'Construction Management']
    }
    const departments = ['CSE', 'ECE', 'ME', 'CE']

    departments.forEach((dept: string) => {
      for (let i = 0; i < 30; i++) {
        const lastLoginDays = Math.floor(Math.random() * 7)
        const lastLogoutDays = Math.floor(Math.random() * 7)
        facultyList.push({
          id: facultyId++,
          name: `Dr./Prof. ${dept} Faculty ${i + 1}`,
          specialization: specializations[dept][i % specializations[dept].length],
          department: dept,
          email: `${dept.toLowerCase()}.faculty${i + 1}@college.edu`,
          password: `faculty@${i + 5000}`,
          phone: `+91-${9000000000 + facultyId}`,
          lastLogin: new Date(Date.now() - lastLoginDays * 24 * 60 * 60 * 1000).toLocaleString(),
          lastLogout: new Date(Date.now() - lastLogoutDays * 24 * 60 * 60 * 1000).toLocaleString(),
          status: lastLoginDays < 1 ? 'Online' : 'Offline',
          totalLogins: Math.floor(Math.random() * 200) + 50
        })
      }
    })
    return facultyList
  }

  const handleAddStudent = () => {
    if (!newStudentName.trim()) {
      alert('Please enter student name')
      return
    }

    const newStudent = {
      id: Math.max(...allStudents.map(s => s.id), 0) + 1,
      name: newStudentName,
      email: `${newStudentName.toLowerCase().replace(' ', '.')}@college.edu`,
      password: `student@${Math.random().toString().slice(2, 8)}`,
      cgpa: (5 + Math.random() * 3.9).toFixed(2),
      semester: 1,
      department: newStudentDept,
      lastLogin: new Date().toLocaleString(),
      lastLogout: new Date().toLocaleString(),
      status: 'Online',
      totalLogins: 1
    }

    const updatedStudents = [...allStudents, newStudent]
    setAllStudents(updatedStudents)
    setNewStudentName('')
    setNewStudentDept('CSE')
    setShowNewStudentModal(false)
    alert('Student added successfully!')
  }

  const handleDeleteStudent = (studentId: number) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updatedStudents = allStudents.filter(s => s.id !== studentId)
      setAllStudents(updatedStudents)
      alert('Student deleted successfully!')
    }
  }

  const allCollegeStudents = allStudents.length > 0 ? allStudents : generateStudentData()
  const adminAllFaculty = generateFacultyData()

  const collegeMetrics = [
    { month: 'Jan', enrollment: 1500, attendance: 88, satisfaction: 4.2, revenue: 2400 },
    { month: 'Feb', enrollment: 1530, attendance: 89, satisfaction: 4.3, revenue: 2210 },
    { month: 'Mar', enrollment: 1560, attendance: 91, satisfaction: 4.4, revenue: 2290 },
    { month: 'Apr', enrollment: 1570, attendance: 90, satisfaction: 4.5, revenue: 2000 },
    { month: 'May', enrollment: 1570, attendance: 92, satisfaction: 4.6, revenue: 2181 },
  ]

  const departmentList = [
    { name: 'Computer Science & Engineering', code: 'CSE', students: 450, faculty: 18, programs: 2, status: 'Excellent', labs: 8 },
    { name: 'Electronics & Communication', code: 'ECE', students: 380, faculty: 14, programs: 2, status: 'Good', labs: 6 },
    { name: 'Mechanical Engineering', code: 'ME', students: 420, faculty: 16, programs: 2, status: 'Excellent', labs: 7 },
    { name: 'Civil Engineering', code: 'CE', students: 320, faculty: 12, programs: 1, status: 'Good', labs: 5 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} onAccountInfo={onAccountInfo} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Secretary Dashboard
          </h1>
          <p className="text-gray-600">
            Complete institutional management and analytics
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
                <p className="text-gray-600 text-sm font-medium">Total Enrollment</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{allCollegeStudents.length}</p>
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
                <p className="text-3xl font-bold text-gray-900 mt-2">{adminAllFaculty.length}</p>
              </div>
              <Calendar className="w-12 h-12 text-green-500 opacity-20" />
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
                <p className="text-3xl font-bold text-gray-900 mt-2">{departmentList.length}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pass Rate</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">94.2%</p>
              </div>
              <BarChart3 className="w-12 h-12 text-pink-500 opacity-20" />
            </div>
          </div>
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
            onClick={() => setActiveTab('analytics')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('management')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'management'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Management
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

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Enrollment Trend (Monthly)</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={collegeMetrics}>
                  <defs>
                    <linearGradient id="colorEnrollment" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Area type="monotone" dataKey="enrollment" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEnrollment)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Key Performance Indicators</h2>
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm text-gray-600 font-medium">Current Enrollment</p>
                  <p className="text-3xl font-bold text-blue-600 mt-1">1,570</p>
                  <p className="text-xs text-gray-600 mt-1">92.3% active students</p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm text-gray-600 font-medium">Qualified Faculty</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">120</p>
                  <p className="text-xs text-gray-600 mt-1">With advanced degrees</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-500">
                  <p className="text-sm text-gray-600 font-medium">Lab Facilities</p>
                  <p className="text-3xl font-bold text-purple-600 mt-1">45</p>
                  <p className="text-xs text-gray-600 mt-1">Fully equipped labs</p>
                </div>
                <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-4 rounded-lg border-l-4 border-pink-500">
                  <p className="text-sm text-gray-600 font-medium">Current Placements</p>
                  <p className="text-3xl font-bold text-pink-600 mt-1">1,245</p>
                  <p className="text-xs text-gray-600 mt-1">89.5% placement rate</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Metrics Trend</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={collegeMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="attendance" stroke="#3b82f6" name="Attendance %" />
                <Line yAxisId="right" type="monotone" dataKey="satisfaction" stroke="#8b5cf6" name="Satisfaction" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'management' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">All Departments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {departmentList.map((dept, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{dept.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{dept.students} students enrolled</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        dept.status === 'Excellent' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {dept.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Faculty</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">{dept.faculty}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Programs</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">{dept.programs}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Students</p>
                        <p className="text-lg font-bold text-gray-900 mt-1">{Math.floor(dept.students/dept.programs)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Secretary Functions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">👥 Manage Users</h3>
                  <p className="text-sm text-gray-600 mt-2">Create and manage student & faculty accounts</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">📚 Course Management</h3>
                  <p className="text-sm text-gray-600 mt-2">Create and organize courses and schedules</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">💳 Fee Management</h3>
                  <p className="text-sm text-gray-600 mt-2">Track and manage student fees & payments</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">📊 Generate Reports</h3>
                  <p className="text-sm text-gray-600 mt-2">Create comprehensive institutional reports</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">⚙️ System Settings</h3>
                  <p className="text-sm text-gray-600 mt-2">Configure system and security settings</p>
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-left group">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">💾 Backups & Logs</h3>
                  <p className="text-sm text-gray-600 mt-2">Manage data backups and system logs</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Complaints</h2>
              
              {complaints.length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">No complaints registered</p>
                  <p className="text-gray-500 text-sm mt-2">When students register complaints, they will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {complaints.map((complaint) => (
                    <div key={complaint.id} className="border border-gray-200 rounded-lg p-6 hover:border-red-300 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg">{complaint.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">👤 {complaint.studentName} | 📅 {complaint.submittedAt}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          complaint.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {complaint.status}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{complaint.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {complaint.category}
                        </span>
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded text-sm font-medium transition-colors">
                            Mark as Resolved
                          </button>
                          <button className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded text-sm font-medium transition-colors">
                            Add Note
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add New Student Modal */}
        {showNewStudentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-8 w-full max-w-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Add New Student</h2>
                <button
                  onClick={() => setShowNewStudentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Student Name</label>
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="Enter student name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <select
                    value={newStudentDept}
                    onChange={(e) => setNewStudentDept(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>CSE</option>
                    <option>ECE</option>
                    <option>ME</option>
                    <option>CE</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddStudent}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Add Student
                  </button>
                  <button
                    onClick={() => setShowNewStudentModal(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Students Modal */}
        {showStudentsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-screen overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-center justify-between text-white">
                <div>
                  <h2 className="text-2xl font-bold">Complete Institution Overview</h2>
                  <p className="text-blue-100 text-sm mt-1">Total Students: {allCollegeStudents.length}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowNewStudentModal(true)}
                    className="flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Student
                  </button>
                  <button
                    onClick={() => setShowStudentsModal(false)}
                    className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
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
                  Departments ({departmentList.length})
                </button>
                <button
                  onClick={() => setModalTab('faculty')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'faculty'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Faculty ({adminAllFaculty.length})
                </button>
                <button
                  onClick={() => setModalTab('students')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'students'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Students ({allCollegeStudents.length})
                </button>
              </div>

              <div className="p-6">
                {/* Summary Tab */}
                {modalTab === 'summary' && (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Total Students</p>
                        <p className="text-4xl font-bold text-blue-600 mt-3">{allCollegeStudents.length}</p>
                      </div>
                      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Faculty Members</p>
                        <p className="text-4xl font-bold text-green-600 mt-3">{adminAllFaculty.length}</p>
                      </div>
                      <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Departments</p>
                        <p className="text-4xl font-bold text-purple-600 mt-3">{departmentList.length}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Departments Tab */}
                {modalTab === 'departments' && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Departments & Infrastructure ({departmentList.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departmentList.map((dept, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all bg-white">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-bold text-gray-900 text-lg">{dept.name}</p>
                              <p className="text-sm text-gray-600">📝 Code: {dept.code}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-2 ${
                              dept.status === 'Excellent' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {dept.status}
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-4 gap-2 text-sm border-t pt-3">
                            <div className="text-center">
                              <p className="text-xs text-gray-600">Students</p>
                              <p className="font-bold text-blue-600 mt-1">{dept.students}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-600">Faculty</p>
                              <p className="font-bold text-green-600 mt-1">{dept.faculty}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-600">Labs</p>
                              <p className="font-bold text-purple-600 mt-1">{dept.labs}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-600">Programs</p>
                              <p className="font-bold text-pink-600 mt-1">{dept.programs}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Faculty Tab */}
                {modalTab === 'faculty' && (
                  <div>
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-lg p-6 mb-6">
                      <p className="text-sm font-medium text-gray-700">Total Faculty Members</p>
                      <p className="text-4xl font-bold text-blue-600 mt-2">{adminAllFaculty.length}</p>
                      <p className="text-xs text-gray-600 mt-2">Across all departments</p>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Faculty Members ({adminAllFaculty.length})</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {adminAllFaculty.map((faculty) => (
                        <div key={faculty.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all bg-white">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left side - Faculty Info */}
                            <div>
                              <div className="flex items-start gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                                  {faculty.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-gray-900 text-lg">{faculty.name}</p>
                                  <p className="text-sm text-gray-600">{faculty.email}</p>
                                  <div className="mt-2 flex gap-2">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${faculty.status === 'Online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                      {faculty.status}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2 text-sm">
                                <p className="text-gray-700"><span className="font-semibold">Specialization:</span> <span className="text-blue-600">{faculty.specialization}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Department:</span> <span className="text-orange-600">{faculty.department}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Phone:</span> <span className="text-gray-600">{faculty.phone}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Total Logins:</span> <span className="text-purple-600">{faculty.totalLogins}</span></p>
                              </div>
                            </div>

                            {/* Right side - Login/Logout & Password */}
                            <div className="border-l border-gray-200 pl-4 space-y-3">
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">PASSWORD</p>
                                <div className="flex items-center gap-2">
                                  <input
                                    type={showPassword[faculty.id] ? 'text' : 'password'}
                                    value={faculty.password}
                                    readOnly
                                    className="flex-1 text-sm bg-gray-100 px-3 py-2 rounded border border-gray-200"
                                  />
                                  <button
                                    onClick={() => setShowPassword(prev => ({ ...prev, [faculty.id]: !prev[faculty.id] }))}
                                    className="p-2 text-gray-600 hover:text-gray-900"
                                  >
                                    {showPassword[faculty.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                  </button>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">LAST LOGIN</p>
                                <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded">{faculty.lastLogin}</p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">LAST LOGOUT</p>
                                <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded">{faculty.lastLogout}</p>
                              </div>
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
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 rounded-lg p-6 mb-6">
                      <p className="text-sm font-medium text-gray-700">Total Students Enrolled</p>
                      <p className="text-4xl font-bold text-purple-600 mt-2">{allCollegeStudents.length}</p>
                      <p className="text-xs text-gray-600 mt-2">Across all departments</p>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">All Enrolled Students ({allCollegeStudents.length})</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {allCollegeStudents.map((student) => (
                        <div key={student.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all bg-white">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Left side - Student Info */}
                            <div className="md:col-span-1">
                              <div className="flex items-start gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-lg">
                                  {student.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-gray-900 text-lg">{student.name}</p>
                                  <p className="text-sm text-gray-600">{student.email}</p>
                                  <div className="mt-2 flex gap-2">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${student.status === 'Online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                      {student.status}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2 text-sm">
                                <p className="text-gray-700"><span className="font-semibold">CGPA:</span> <span className="text-blue-600">{student.cgpa}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Department:</span> <span className="text-orange-600">{student.department}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Semester:</span> <span className="text-green-600">{student.semester}</span></p>
                                <p className="text-gray-700"><span className="font-semibold">Total Logins:</span> <span className="text-purple-600">{student.totalLogins}</span></p>
                              </div>
                            </div>

                            {/* Middle side - Login/Logout */}
                            <div className="md:col-span-1 border-l border-gray-200 pl-4 space-y-3">
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">LAST LOGIN</p>
                                <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded">{student.lastLogin}</p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">LAST LOGOUT</p>
                                <p className="text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded">{student.lastLogout}</p>
                              </div>
                            </div>

                            {/* Right side - Password & Actions */}
                            <div className="md:col-span-1 border-l border-gray-200 pl-4 space-y-3">
                              <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1">PASSWORD</p>
                                <div className="flex items-center gap-2">
                                  <input
                                    type={showPassword[student.id] ? 'text' : 'password'}
                                    value={student.password}
                                    readOnly
                                    className="flex-1 text-sm bg-gray-100 px-3 py-2 rounded border border-gray-200"
                                  />
                                  <button
                                    onClick={() => setShowPassword(prev => ({ ...prev, [student.id]: !prev[student.id] }))}
                                    className="p-2 text-gray-600 hover:text-gray-900"
                                  >
                                    {showPassword[student.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                  </button>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteStudent(student.id)}
                                className="w-full flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded font-medium transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete Student
                              </button>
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

