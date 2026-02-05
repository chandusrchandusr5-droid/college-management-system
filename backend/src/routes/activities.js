import express from 'express'
import { activities } from '../db.js'
import { authMiddleware } from '../auth.js'

const router = express.Router()

router.use(authMiddleware)

// Get all activities
router.get('/', (req, res) => {
  res.json(activities)
})

// Get activity by ID
router.get('/:id', (req, res) => {
  const activity = activities.find(a => a.id === req.params.id)
  if (!activity) {
    return res.status(404).json({ message: 'Activity not found' })
  }
  res.json(activity)
})

// Create new activity
router.post('/', (req, res) => {
  const newActivity = {
    id: String(activities.length + 1),
    ...req.body,
    createdAt: new Date()
  }
  activities.push(newActivity)
  res.status(201).json(newActivity)
})

// Update activity
router.put('/:id', (req, res) => {
  const activity = activities.find(a => a.id === req.params.id)
  if (!activity) {
    return res.status(404).json({ message: 'Activity not found' })
  }
  Object.assign(activity, req.body)
  res.json(activity)
})

// Delete activity
router.delete('/:id', (req, res) => {
  const index = activities.findIndex(a => a.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: 'Activity not found' })
  }
  const deleted = activities.splice(index, 1)
  res.json(deleted[0])
})

export default router
