import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import studentRoutes from './routes/students.js'
import activitiesRoutes from './routes/activities.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/activities', activitiesRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`✅ College Management API running on http://localhost:${PORT}`)
  console.log(`📊 Dashboard: http://localhost:3000`)
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`)
})
