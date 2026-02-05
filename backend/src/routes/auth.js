import express from 'express'
import { users } from '../db.js'
import { generateToken } from '../auth.js'

const router = express.Router()

router.post('/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email && u.password === password)

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = generateToken(user)
  const userData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    studentId: user.studentId
  }

  res.json({ user: userData, token })
})

router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' })
})

export default router
