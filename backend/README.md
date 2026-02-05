# College Management System - Backend API

Express.js backend for the College Management System providing REST API endpoints for:
- User authentication
- Student records management
- Marks and grades
- Attendance tracking
- Activities management

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/logout` - User logout

### Students
- GET `/api/students/records` - Get all students
- GET `/api/students/records/:id` - Get student by ID
- GET `/api/students/marks/:studentId` - Get student marks
- GET `/api/students/attendance/:studentId` - Get student attendance
- PUT `/api/students/marks/:studentId` - Update marks
- PUT `/api/students/attendance/:studentId` - Update attendance

### Activities
- GET `/api/activities` - Get all activities
- GET `/api/activities/:id` - Get activity by ID
- POST `/api/activities` - Create new activity
- PUT `/api/activities/:id` - Update activity
- DELETE `/api/activities/:id` - Delete activity

## Demo Credentials

**Student:**
- Email: student@college.edu
- Password: demo123

**HOD:**
- Email: hod@college.edu
- Password: demo123

**Principal:**
- Email: principal@college.edu
- Password: demo123

**Admin:**
- Email: admin@college.edu
- Password: demo123
