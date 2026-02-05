// Mock database data
export const users = [
  {
    id: '1',
    name: 'Raj Kumar',
    email: 'student@college.edu',
    password: 'demo123', // In production, this would be hashed
    role: 'student',
    studentId: 'STU001',
    department: 'CSE'
  },
  {
    id: '2',
    name: 'Dr. Sharma',
    email: 'hod@college.edu',
    password: 'demo123',
    role: 'hod',
    department: 'CSE'
  },
  {
    id: '3',
    name: 'Prof. Verma',
    email: 'principal@college.edu',
    password: 'demo123',
    role: 'principal'
  },
  {
    id: '4',
    name: 'Secretary User',
    email: 'secretary@college.edu',
    password: 'demo123',
    role: 'secretary'
  },
  {
    id: '5',
    name: 'Dr. Rajesh Kumar',
    email: 'faculty@college.edu',
    password: 'demo123',
    role: 'faculty',
    department: 'CSE',
    specialization: 'Data Science'
  }
]

export const studentRecords = [
  {
    id: '1',
    name: 'Raj Kumar',
    studentId: 'STU001',
    email: 'raj@college.edu',
    department: 'CSE',
    semester: 6,
    cgpa: 8.9,
    phone: '9876543210'
  },
  {
    id: '2',
    name: 'Priya Singh',
    studentId: 'STU002',
    email: 'priya@college.edu',
    department: 'CSE',
    semester: 5,
    cgpa: 8.8,
    phone: '9876543211'
  }
]

export const marks = [
  {
    studentId: 'STU001',
    semester: 6,
    courses: [
      { name: 'Web Development', marks: 95, total: 100 },
      { name: 'Database Management', marks: 88, total: 100 },
      { name: 'Data Structures', marks: 92, total: 100 }
    ]
  }
]

export const attendance = [
  {
    studentId: 'STU001',
    month: 'February',
    percentage: 91,
    classesAttended: 28,
    totalClasses: 30
  }
]

export const activities = [
  {
    id: '1',
    name: 'Science Fair 2026',
    date: '2026-02-15',
    type: 'Technical',
    description: 'Annual science fair showcasing student projects'
  },
  {
    id: '2',
    name: 'Sports Day',
    date: '2026-02-20',
    type: 'Sports',
    description: 'Inter-departmental sports competition'
  },
  {
    id: '3',
    name: 'Debate Competition',
    date: '2026-02-25',
    type: 'Cultural',
    description: 'National debate championship'
  }
]
