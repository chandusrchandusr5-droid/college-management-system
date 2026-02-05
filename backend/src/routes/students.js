import express from 'express'
import { studentRecords, marks, attendance, activities } from '../db.js'
import { authMiddleware } from '../auth.js'

const router = express.Router()

router.use(authMiddleware)

// Get all student records
router.get('/records', (req, res) => {
  res.json(studentRecords)
})

// Get student by ID
router.get('/records/:id', (req, res) => {
  const student = studentRecords.find(s => s.studentId === req.params.id)
  if (!student) {
    return res.status(404).json({ message: 'Student not found' })
  }
  res.json(student)
})

// Get student marks
router.get('/marks/:studentId', (req, res) => {
  const studentMarks = marks.find(m => m.studentId === req.params.studentId)
  if (!studentMarks) {
    return res.status(404).json({ message: 'Marks not found' })
  }
  res.json(studentMarks)
})

// Get student attendance
router.get('/attendance/:studentId', (req, res) => {
  const studentAttendance = attendance.find(a => a.studentId === req.params.studentId)
  if (!studentAttendance) {
    return res.status(404).json({ message: 'Attendance not found' })
  }
  res.json(studentAttendance)
})

// Update marks
router.put('/marks/:studentId', (req, res) => {
  const marksRecord = marks.find(m => m.studentId === req.params.studentId)
  if (!marksRecord) {
    return res.status(404).json({ message: 'Marks not found' })
  }
  Object.assign(marksRecord, req.body)
  res.json(marksRecord)
})

// Update attendance
router.put('/attendance/:studentId', (req, res) => {
  const attendanceRecord = attendance.find(a => a.studentId === req.params.studentId)
  if (!attendanceRecord) {
    return res.status(404).json({ message: 'Attendance not found' })
  }
  Object.assign(attendanceRecord, req.body)
  res.json(attendanceRecord)
})

export default router
