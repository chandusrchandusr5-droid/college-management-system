import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { Building2, PieChart, Users, Zap, X, AlertCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import {
  PieChart as RechartsPie, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export default function PrincipalDashboard({ onAccountInfo }: { onAccountInfo?: () => void }) {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')
  const [showStudentsModal, setShowStudentsModal] = useState(false)
  const [modalTab, setModalTab] = useState('summary')
  const [complaints, setComplaints] = useState<any[]>([])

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
  }, [])

  const collegeStats = [
    { category: 'CSE', value: 450, color: '#3b82f6', faculty: 18 },
    { category: 'ECE', value: 380, color: '#8b5cf6', faculty: 14 },
    { category: 'Mechanical', value: 420, color: '#ec4899', faculty: 16 },
    { category: 'Civil', value: 320, color: '#f97316', faculty: 12 },
  ]

  const allCollegeStudents = [
    // CSE Students (450 students)
    ...Array.from({ length: 450 }, (_, i) => {
      const studentName = generateRealisticName(i)
      return {
        id: i + 1,
        name: studentName,
        email: `${studentName.toLowerCase().replace(' ', '.')}@college.edu`,
        cgpa: (5 + Math.random() * 3.9).toFixed(2),
        semester: ((i % 8) + 1),
        department: 'CSE'
      }
    }),
    // ECE Students (380 students)
    ...Array.from({ length: 380 }, (_, i) => {
      const studentName = generateRealisticName(i + 450)
      return {
        id: i + 451,
        name: studentName,
        email: `${studentName.toLowerCase().replace(' ', '.')}@college.edu`,
        cgpa: (5 + Math.random() * 3.9).toFixed(2),
        semester: ((i % 8) + 1),
        department: 'ECE'
      }
    }),
    // ME Students (420 students)
    ...Array.from({ length: 420 }, (_, i) => {
      const studentName = generateRealisticName(i + 830)
      return {
        id: i + 831,
        name: studentName,
        email: `${studentName.toLowerCase().replace(' ', '.')}@college.edu`,
        cgpa: (5 + Math.random() * 3.9).toFixed(2),
        semester: ((i % 8) + 1),
        department: 'ME'
      }
    }),
    // CE Students (320 students)
    ...Array.from({ length: 320 }, (_, i) => {
      const studentName = generateRealisticName(i + 1250)
      return {
        id: i + 1251,
        name: studentName,
        email: `${studentName.toLowerCase().replace(' ', '.')}@college.edu`,
        cgpa: (5 + Math.random() * 3.9).toFixed(2),
        semester: ((i % 8) + 1),
        department: 'CE'
      }
    })
  ]

  const specializations = {
    CSE: ['Data Science', 'Algorithms', 'Web Development', 'AI/ML', 'Database Systems', 'Cloud Computing', 'Cybersecurity', 'Mobile Apps', 'Software Engineering'],
    ECE: ['Signal Processing', 'Circuit Design', 'Power Systems', 'Communication Systems', 'Microelectronics', 'VLSI Design', 'RF Engineering', 'Digital Systems'],
    ME: ['Mechanical Design', 'Thermodynamics', 'Fluid Mechanics', 'Manufacturing', 'Robotics', 'CAD/CAM', 'Heat Transfer', 'Dynamics'],
    CE: ['Structural Analysis', 'Geotechnical', 'Transportation', 'Water Resources', 'Environmental', 'Construction Management', 'Concrete Technology', 'Surveying']
  }

  const collegeAllFaculty = [
    // CSE Faculty (30 faculty)
    ...Array.from({ length: 30 }, (_, i) => {
      const spec = specializations.CSE[i % specializations.CSE.length]
      return {
        id: i + 1,
        name: `Dr./Prof. CSE Faculty ${i + 1}`,
        specialization: spec,
        department: 'CSE',
        email: `cse.faculty${i + 1}@college.edu`,
        phone: `+91-${9000000000 + i}`
      }
    }),
    // ECE Faculty (30 faculty)
    ...Array.from({ length: 30 }, (_, i) => {
      const spec = specializations.ECE[i % specializations.ECE.length]
      return {
        id: i + 31,
        name: `Dr./Prof. ECE Faculty ${i + 1}`,
        specialization: spec,
        department: 'ECE',
        email: `ece.faculty${i + 1}@college.edu`,
        phone: `+91-${9000000030 + i}`
      }
    }),
    // ME Faculty (30 faculty)
    ...Array.from({ length: 30 }, (_, i) => {
      const spec = specializations.ME[i % specializations.ME.length]
      return {
        id: i + 61,
        name: `Dr./Prof. ME Faculty ${i + 1}`,
        specialization: spec,
        department: 'ME',
        email: `me.faculty${i + 1}@college.edu`,
        phone: `+91-${9000000060 + i}`
      }
    }),
    // CE Faculty (30 faculty)
    ...Array.from({ length: 30 }, (_, i) => {
      const spec = specializations.CE[i % specializations.CE.length]
      return {
        id: i + 91,
        name: `Dr./Prof. CE Faculty ${i + 1}`,
        specialization: spec,
        department: 'CE',
        email: `ce.faculty${i + 1}@college.edu`,
        phone: `+91-${9000000090 + i}`
      }
    })
  ]

  const departmentWithFaculty = [
    { name: 'Computer Science & Engineering', code: 'CSE', students: 450, faculty: 18, labs: 8 },
    { name: 'Electronics & Communication', code: 'ECE', students: 380, faculty: 14, labs: 6 },
    { name: 'Mechanical Engineering', code: 'ME', students: 420, faculty: 16, labs: 7 },
    { name: 'Civil Engineering', code: 'CE', students: 320, faculty: 12, labs: 5 },
  ]

  const departmentPerformance = [
    { department: 'CSE', avgCgpa: 7.9, pass: 97, placement: 92 },
    { department: 'ECE', avgCgpa: 7.5, pass: 95, placement: 88 },
    { department: 'Mechanical', avgCgpa: 7.2, pass: 93, placement: 85 },
    { department: 'Civil', avgCgpa: 7.4, pass: 94, placement: 87 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} onAccountInfo={onAccountInfo} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Principal Dashboard
          </h1>
          <p className="text-gray-600">
            College-wide overview and institutional performance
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
                <p className="text-3xl font-bold text-gray-900 mt-2">1,570</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
          <div 
            onClick={() => {
              setModalTab('departments')
              setShowStudentsModal(true)
            }}
            className="card p-6 cursor-pointer hover:shadow-lg hover:border-green-400 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Departments</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">4</p>
              </div>
              <Building2 className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>
          <div 
            onClick={() => {
              setModalTab('faculty')
              setShowStudentsModal(true)
            }}
            className="card p-6 cursor-pointer hover:shadow-lg hover:border-yellow-400 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Faculty</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">120</p>
              </div>
              <Zap className="w-12 h-12 text-yellow-500 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg CGPA</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">7.51</p>
              </div>
              <PieChart className="w-12 h-12 text-purple-500 opacity-20" />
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
            onClick={() => setActiveTab('departments')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'departments'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Departments
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`pb-4 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'reports'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Reports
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
              <h2 className="text-xl font-bold text-gray-900 mb-4">Department-wise Student Distribution</h2>
              <ResponsiveContainer width="100%" height={320}>
                <RechartsPie data={collegeStats} innerRadius={60} outerRadius={110}>
                  {collegeStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                  <Tooltip formatter={(value) => `${value} students`} />
                </RechartsPie>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {collegeStats.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <div className="text-sm">
                      <p className="font-semibold text-gray-700">{item.category}</p>
                      <p className="text-xs text-gray-600">{item.value} students</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6 space-y-3">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Key Institutional Metrics</h2>
              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Pass Rate</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">94.2%</p>
                <p className="text-xs text-gray-600 mt-2">Across all departments</p>
              </div>
              <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Placement Rate</p>
                <p className="text-3xl font-bold text-green-600 mt-1">89.5%</p>
                <p className="text-xs text-gray-600 mt-2">2025 batch placement</p>
              </div>
              <div className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Student Satisfaction</p>
                <p className="text-3xl font-bold text-purple-600 mt-1">4.6/5</p>
                <p className="text-xs text-gray-600 mt-2">Based on recent survey</p>
              </div>
              <div className="border-l-4 border-pink-500 bg-pink-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Research Publications</p>
                <p className="text-3xl font-bold text-pink-600 mt-1">145</p>
                <p className="text-xs text-gray-600 mt-2">Faculty research papers</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Department Performance Analysis</h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={departmentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="department" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Bar dataKey="avgCgpa" fill="#3b82f6" name="Avg CGPA" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Department Statistics</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-300 bg-gray-50">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Avg CGPA</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Pass Rate</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Placement %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentPerformance.map((dept, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                        <td className="py-3 px-4 font-medium text-gray-900">{dept.department}</td>
                        <td className="py-3 px-4">
                          <span className="text-blue-600 font-bold text-lg">{dept.avgCgpa}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                            {dept.pass}%
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                                style={{ width: `${dept.placement}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-700">{dept.placement}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Annual Reports</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300">
                  <div>
                    <h3 className="font-medium text-gray-900">Academic Year 2025-26</h3>
                    <p className="text-sm text-gray-600">Comprehensive yearly report</p>
                  </div>
                  <button className="btn-primary text-sm">Download</button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300">
                  <div>
                    <h3 className="font-medium text-gray-900">Student Placement Report</h3>
                    <p className="text-sm text-gray-600">2025 placements and statistics</p>
                  </div>
                  <button className="btn-primary text-sm">Download</button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300">
                  <div>
                    <h3 className="font-medium text-gray-900">Research & Publications</h3>
                    <p className="text-sm text-gray-600">Faculty research achievements</p>
                  </div>
                  <button className="btn-primary text-sm">Download</button>
                </div>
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

        {/* Students Modal */}
        {showStudentsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-screen overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-center justify-between text-white">
                <h2 className="text-2xl font-bold">College-Wide Overview</h2>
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
                  Departments ({departmentWithFaculty.length})
                </button>
                <button
                  onClick={() => setModalTab('faculty')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    modalTab === 'faculty'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Faculty ({collegeAllFaculty.length})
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
                        <p className="text-4xl font-bold text-green-600 mt-3">{collegeAllFaculty.length}</p>
                      </div>
                      <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6 text-center">
                        <p className="text-sm font-medium text-gray-700">Departments</p>
                        <p className="text-4xl font-bold text-purple-600 mt-3">{departmentWithFaculty.length}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Departments Tab */}
                {modalTab === 'departments' && (
                  <div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-lg p-6 mb-6">
                      <p className="text-sm font-medium text-gray-700">Total Departments</p>
                      <p className="text-4xl font-bold text-green-600 mt-2">{departmentWithFaculty.length}</p>
                      <p className="text-xs text-gray-600 mt-2">Across the institution</p>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">All Departments ({departmentWithFaculty.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departmentWithFaculty.map((dept, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all bg-white">
                          <p className="font-bold text-gray-900 text-lg">{dept.name}</p>
                          <p className="text-sm text-gray-600 mt-1">📝 Code: {dept.code}</p>
                          <div className="mt-4 space-y-2 border-t pt-3">
                            <p className="text-gray-700 font-semibold">👨‍🎓 Students: <span className="text-blue-600 text-lg">{dept.students}</span></p>
                            <p className="text-gray-700 font-semibold">👨‍🏫 Faculty: <span className="text-green-600 text-lg">{dept.faculty}</span></p>
                            <p className="text-gray-700 font-semibold">🔬 Labs: <span className="text-purple-600 text-lg">{dept.labs}</span></p>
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
                      <p className="text-4xl font-bold text-blue-600 mt-2">{collegeAllFaculty.length}</p>
                      <p className="text-xs text-gray-600 mt-2">Across all departments</p>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Faculty Members ({collegeAllFaculty.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                      {collegeAllFaculty.map((faculty) => (
                        <div key={faculty.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all bg-white">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                              {faculty.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-gray-900">{faculty.name}</p>
                              <p className="text-xs text-gray-600 mt-1">📚 {faculty.specialization}</p>
                              <p className="text-xs text-gray-600 mt-1">🏢 {faculty.department}</p>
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
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 rounded-lg p-6 mb-6">
                      <p className="text-sm font-medium text-gray-700">Total Students Enrolled</p>
                      <p className="text-4xl font-bold text-purple-600 mt-2">{allCollegeStudents.length}</p>
                      <p className="text-xs text-gray-600 mt-2">Across all departments</p>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">All Students ({allCollegeStudents.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {allCollegeStudents.map((student) => (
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
                                <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold">
                                  {student.department}
                                </span>
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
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
