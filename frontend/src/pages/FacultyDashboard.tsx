import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { Users, BookOpen, BarChart3, Clock, Award, Search } from 'lucide-react'
import Navbar from '../components/Navbar'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function FacultyDashboard({ onAccountInfo }: { onAccountInfo?: () => void }) {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')

  // Faculty-specific data based on user
  const facultyData = {
    id: 5,
    name: 'Dr. Arun Patel',
    email: 'faculty@college.edu',
    phone: '+91-9876543214',
    department: 'CSE',
    specialization: 'AI/ML',
    experience: 8,
    rating: 4.9,
    totalStudents: 180,
    coursesTeaching: 6
  }

  const myCoursesData = [
    { 
      id: 1, 
      name: 'Artificial Intelligence', 
      code: 'CS403', 
      semester: 5, 
      credits: 3,
      totalStudents: 35,
      performance: 86,
      attendance: 89
    },
    { 
      id: 2, 
      name: 'Deep Learning Fundamentals', 
      code: 'CS404', 
      semester: 6, 
      credits: 3,
      totalStudents: 30,
      performance: 88,
      attendance: 91
    },
    { 
      id: 3, 
      name: 'Machine Learning Applications', 
      code: 'CS405', 
      semester: 5, 
      credits: 4,
      totalStudents: 28,
      performance: 87,
      attendance: 90
    },
    { 
      id: 4, 
      name: 'Neural Networks & NLP', 
      code: 'CS406', 
      semester: 6, 
      credits: 3,
      totalStudents: 32,
      performance: 85,
      attendance: 88
    },
    { 
      id: 5, 
      name: 'Computer Vision', 
      code: 'CS407', 
      semester: 5, 
      credits: 3,
      totalStudents: 25,
      performance: 89,
      attendance: 92
    },
    { 
      id: 6, 
      name: 'Advanced AI Algorithms', 
      code: 'CS408', 
      semester: 6, 
      credits: 4,
      totalStudents: 30,
      performance: 84,
      attendance: 87
    },
  ]

  const studentsEnrolled = [
    { id: 1, name: 'Raj Kumar', email: 'raj.kumar@college.edu', semester: 6, performance: 88, attendance: 92 },
    { id: 2, name: 'Priya Singh', email: 'priya.singh@college.edu', semester: 5, performance: 92, attendance: 95 },
    { id: 3, name: 'Amit Patel', email: 'amit.patel@college.edu', semester: 6, performance: 85, attendance: 88 },
    { id: 4, name: 'Sneha Sharma', email: 'sneha.sharma@college.edu', semester: 4, performance: 89, attendance: 90 },
    { id: 5, name: 'Vikram Joshi', email: 'vikram.joshi@college.edu', semester: 5, performance: 82, attendance: 85 },
    { id: 6, name: 'Pooja Desai', email: 'pooja.desai@college.edu', semester: 6, performance: 90, attendance: 93 },
    { id: 7, name: 'Arun Verma', email: 'arun.verma@college.edu', semester: 4, performance: 84, attendance: 87 },
    { id: 8, name: 'Isha Nair', email: 'isha.nair@college.edu', semester: 5, performance: 91, attendance: 94 },
    { id: 9, name: 'Rohan Gupta', email: 'rohan.gupta@college.edu', semester: 6, performance: 83, attendance: 86 },
    { id: 10, name: 'Divya Kapoor', email: 'divya.kapoor@college.edu', semester: 4, performance: 87, attendance: 90 },
    { id: 11, name: 'Nikhil Singh', email: 'nikhil.singh@college.edu', semester: 5, performance: 81, attendance: 84 },
    { id: 12, name: 'Anaya Kumari', email: 'anaya.kumari@college.edu', semester: 6, performance: 89, attendance: 92 },
    { id: 13, name: 'Sanjay Reddy', email: 'sanjay.reddy@college.edu', semester: 4, performance: 80, attendance: 83 },
    { id: 14, name: 'Meera Patel', email: 'meera.patel@college.edu', semester: 5, performance: 86, attendance: 89 },
    { id: 15, name: 'Akshay Sharma', email: 'akshay.sharma@college.edu', semester: 6, performance: 85, attendance: 88 },
    { id: 16, name: 'Kavya Singh', email: 'kavya.singh@college.edu', semester: 4, performance: 87, attendance: 91 },
    { id: 17, name: 'Arjun Khanna', email: 'arjun.khanna@college.edu', semester: 5, performance: 83, attendance: 86 },
    { id: 18, name: 'Neha Desai', email: 'neha.desai@college.edu', semester: 6, performance: 88, attendance: 90 },
    { id: 19, name: 'Varun Kumar', email: 'varun.kumar@college.edu', semester: 4, performance: 81, attendance: 84 },
    { id: 20, name: 'Ritika Gupta', email: 'ritika.gupta@college.edu', semester: 5, performance: 86, attendance: 89 },
    { id: 21, name: 'Harsh Joshi', email: 'harsh.joshi@college.edu', semester: 6, performance: 84, attendance: 87 },
    { id: 22, name: 'Zara Khan', email: 'zara.khan@college.edu', semester: 4, performance: 82, attendance: 85 },
    { id: 23, name: 'Prakash Rao', email: 'prakash.rao@college.edu', semester: 5, performance: 85, attendance: 88 },
    { id: 24, name: 'Swati Verma', email: 'swati.verma@college.edu', semester: 6, performance: 89, attendance: 92 },
    { id: 25, name: 'Sameer Patel', email: 'sameer.patel@college.edu', semester: 4, performance: 80, attendance: 83 },
    { id: 26, name: 'Priyanka Singh', email: 'priyanka.singh@college.edu', semester: 5, performance: 87, attendance: 90 },
    { id: 27, name: 'Tanvi Nair', email: 'tanvi.nair@college.edu', semester: 6, performance: 91, attendance: 94 },
    { id: 28, name: 'Ravi Kumar', email: 'ravi.kumar@college.edu', semester: 4, performance: 83, attendance: 86 },
    { id: 29, name: 'Isha Desai', email: 'isha.desai@college.edu', semester: 5, performance: 88, attendance: 91 },
    { id: 30, name: 'Abhinav Sharma', email: 'abhinav.sharma@college.edu', semester: 6, performance: 85, attendance: 88 },
    { id: 31, name: 'Neelam Kumari', email: 'neelam.kumari@college.edu', semester: 4, performance: 84, attendance: 87 },
    { id: 32, name: 'Vishal Sharma', email: 'vishal.sharma@college.edu', semester: 5, performance: 82, attendance: 85 },
    { id: 33, name: 'Aisha Patel', email: 'aisha.patel@college.edu', semester: 6, performance: 89, attendance: 92 },
    { id: 34, name: 'Deepak Singh', email: 'deepak.singh@college.edu', semester: 4, performance: 81, attendance: 84 },
    { id: 35, name: 'Pooja Singh', email: 'pooja.singh@college.edu', semester: 5, performance: 86, attendance: 89 },
    { id: 36, name: 'Ankit Verma', email: 'ankit.verma@college.edu', semester: 6, performance: 87, attendance: 90 },
    { id: 37, name: 'Anjali Sharma', email: 'anjali.sharma@college.edu', semester: 4, performance: 83, attendance: 86 },
    { id: 38, name: 'Manish Nair', email: 'manish.nair@college.edu', semester: 5, performance: 85, attendance: 88 },
    { id: 39, name: 'Shreya Desai', email: 'shreya.desai@college.edu', semester: 6, performance: 90, attendance: 93 },
    { id: 40, name: 'Atul Kumar', email: 'atul.kumar@college.edu', semester: 4, performance: 82, attendance: 85 },
  ]

  const performanceTrend = [
    { month: 'Jan', avgPerformance: 78, avgAttendance: 85 },
    { month: 'Feb', avgPerformance: 80, avgAttendance: 87 },
    { month: 'Mar', avgPerformance: 82, avgAttendance: 89 },
    { month: 'Apr', avgPerformance: 84, avgAttendance: 90 },
    { month: 'May', avgPerformance: 85, avgAttendance: 91 },
  ]

  const filteredStudents = studentsEnrolled.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navbar user={user} onLogout={logout} onAccountInfo={onAccountInfo} />}

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Faculties Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome, {user?.name}! Manage your courses and monitor student progress
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-blue-400 transition-all hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Courses Teaching</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{facultyData.coursesTeaching}</p>
              </div>
              <BookOpen className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-green-400 transition-all hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{facultyData.totalStudents}</p>
              </div>
              <Users className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-purple-400 transition-all hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Experience</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{facultyData.experience} yrs</p>
              </div>
              <BarChart3 className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-amber-400 transition-all hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Faculty Rating</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">★ {facultyData.rating}</p>
              </div>
              <Award className="w-12 h-12 text-amber-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Faculty Info Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="pb-4 border-b md:border-b-0 md:border-r border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-1">Email</p>
              <p className="text-gray-900 font-semibold">{facultyData.email}</p>
            </div>
            <div className="pb-4 border-b md:border-b-0 md:border-r border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-1">Phone</p>
              <p className="text-gray-900 font-semibold">{facultyData.phone}</p>
            </div>
            <div className="pb-4 border-b md:border-b-0 md:border-r border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-1">Department</p>
              <p className="text-gray-900 font-semibold">{facultyData.department}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Specialization</p>
              <p className="text-gray-900 font-semibold">{facultyData.specialization}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => {
              setActiveTab('overview')
              setSearchTerm('')
            }}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => {
              setActiveTab('courses')
              setSearchTerm('')
            }}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'courses'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Courses
          </button>
          <button
            onClick={() => {
              setActiveTab('students')
              setSearchTerm('')
            }}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'students'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Students
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Class Performance Trend</h2>
              <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="avgPerformance" stroke="#3b82f6" name="Avg Performance %" strokeWidth={2} />
                    <Line type="monotone" dataKey="avgAttendance" stroke="#10b981" name="Avg Attendance %" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Courses Summary</h2>
                <div className="space-y-4">
                  {myCoursesData.map(course => (
                    <div key={course.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">{course.name}</p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{course.code}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-gray-600">Students</p>
                          <p className="font-bold text-gray-900">{course.totalStudents}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Performance</p>
                          <p className="font-bold text-green-600">{course.performance}%</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Attendance</p>
                          <p className="font-bold text-purple-600">{course.attendance}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Performing Students</h2>
                <div className="space-y-3">
                  {studentsEnrolled.slice(0, 5).map((student, idx) => (
                    <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{student.name}</p>
                          <p className="text-xs text-gray-600">{student.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{student.performance}%</p>
                        <p className="text-xs text-gray-600">Performance</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">My Courses ({myCoursesData.length})</h2>
              <p className="text-gray-600 text-sm mt-1">View all courses you are teaching this semester</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCoursesData && myCoursesData.length > 0 ? (
                myCoursesData.map(course => (
                  <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all">
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-900">{course.name}</h3>
                      <p className="text-sm text-blue-600 font-medium">{course.code}</p>
                    </div>

                    <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Semester</span>
                        <span className="text-sm font-bold text-gray-900">{course.semester}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Credits</span>
                        <span className="text-sm font-bold text-gray-900">{course.credits}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Students Enrolled</span>
                        <span className="text-sm font-bold text-gray-900">{course.totalStudents}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Class Performance</p>
                        <p className="text-2xl font-bold text-green-600">{course.performance}%</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Avg Attendance</p>
                        <p className="text-2xl font-bold text-purple-600">{course.attendance}%</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500">No courses found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">My Students ({studentsEnrolled.length})</h2>
              <p className="text-gray-600 text-sm mt-1">Track student performance and attendance</p>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search students by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <span className="text-sm text-gray-600 font-medium">
                Found: {filteredStudents.length}
              </span>
            </div>

            {filteredStudents.length > 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Student Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Semester</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Performance</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Attendance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredStudents.map(student => (
                        <tr key={student.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                              {student.semester}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                              {student.performance}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-700">
                              {student.attendance}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No students found matching "{searchTerm}"</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
