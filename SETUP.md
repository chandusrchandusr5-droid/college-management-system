# Setup Guide - College Management System

## Prerequisites

Ensure you have installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

## Installation Steps

### 1. Backend Installation & Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file (already included with defaults):

```
PORT=5000
JWT_SECRET=college-management-secret-key-2026
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

✅ Backend will start on: `http://localhost:5000`

Test API health:
```bash
curl http://localhost:5000/api/health
```

### 2. Frontend Installation & Setup

In a new terminal, navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

✅ Frontend will start on: `http://localhost:3000`

## 🚀 Accessing the System

1. Open your browser and go to: `http://localhost:3000`
2. You'll see the login page
3. Use any of these demo credentials:

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 🎓 Student | student@college.edu | demo123 |
| 👨‍🏫 HOD | hod@college.edu | demo123 |
| 👔 Principal | principal@college.edu | demo123 |
| ⚙️ Admin | admin@college.edu | demo123 |

## 📋 Dashboard Features by Role

### Student Dashboard
- View personal academic records
- Check marks and grades
- Monitor attendance
- Participate in activities
- View performance analytics

### HOD Dashboard
- Manage department students
- View department performance
- Monitor attendance trends
- Identify top students
- Generate department reports

### Principal Dashboard
- View college-wide statistics
- Analyze department performance
- Generate institutional reports
- Monitor key metrics
- Download annual reports

### College Admin Dashboard
- Manage all users
- Configure courses
- Handle fees
- Manage system settings
- Generate system reports

## 🔧 Development

### Frontend Commands

```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Backend Commands

```bash
cd backend

# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

## 📊 API Endpoints Reference

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Student Records
- `GET /api/students/records` - Get all students
- `GET /api/students/records/:id` - Get specific student
- `GET /api/students/marks/:studentId` - Get student marks
- `PUT /api/students/marks/:studentId` - Update marks

### Attendance
- `GET /api/students/attendance/:studentId` - Get attendance
- `PUT /api/students/attendance/:studentId` - Update attendance

### Activities
- `GET /api/activities` - Get all activities
- `POST /api/activities` - Create activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

## 🎨 Customization

### Change Branding

**Frontend** - Edit in `frontend/src/App.tsx`:
- Update college name
- Change colors in `tailwind.config.js`
- Modify logo in `Navbar.tsx`

**Backend** - Edit in `backend/src/server.js`:
- Update API messages
- Configure CORS settings

### Styling

Tailwind CSS configuration is in `frontend/tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: "#3b82f6",      // Change primary color
      secondary: "#8b5cf6",    // Change secondary color
      accent: "#ec4899",       // Change accent color
    }
  }
}
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

**For Frontend (port 3000):**
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

**For Backend (port 5000):**
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS Errors

If you get CORS errors, ensure:
1. Backend is running on `http://localhost:5000`
2. Frontend is running on `http://localhost:3000`
3. Backend has CORS enabled (it does by default)

### Module Not Found

If you get "module not found" errors:

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Issues

Test backend connectivity:
```bash
curl -X GET http://localhost:5000/api/health
```

Should return:
```json
{"status":"API is running"}
```

## 📦 Production Deployment

### Frontend Build

```bash
cd frontend
npm run build
```

Output files will be in `frontend/dist/`

Deploy to services like:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag and drop `dist` folder
- **AWS S3** - Upload `dist` folder
- **GitHub Pages** - Push to gh-pages branch

### Backend Deployment

Deploy to services like:
- **Heroku** - `git push heroku main`
- **Railway** - Connect GitHub repo
- **Render** - Connect GitHub repo
- **AWS EC2** - SSH and run Node.js

Environment variables needed:
```
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=production
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ✅ Checklist

- [ ] Node.js and npm installed
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with demo credentials
- [ ] Dashboard loads without errors
- [ ] Charts and data display correctly

## 🆘 Need Help?

1. Check the [README.md](./README.md) for feature overview
2. Review backend [README.md](./backend/README.md) for API details
3. Check browser console for JavaScript errors
4. Check terminal for backend errors
5. Verify ports are not blocked by firewall

---

**Happy Learning! 🎓**
