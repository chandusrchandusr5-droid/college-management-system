# 🚀 College Management System - Complete Setup

Your premium college management system is **READY** to use! 

## ⚡ Quick Start

### Step 1: Install Node.js (Required)

**🔗 Download Node.js from:** https://nodejs.org/

1. Go to nodejs.org
2. Download the **LTS (Latest Stable)** version
3. Run the installer and follow the steps
4. **Restart your terminal/PowerShell after installation**
5. Verify installation:
   ```
   node --version
   npm --version
   ```

### Step 2: Start Backend (Terminal 1)

```bash
cd backend
npm install
npm run dev
```

✅ Backend will run on: **http://localhost:5000**

### Step 3: Start Frontend (Terminal 2)

Open a **NEW terminal/PowerShell window** and run:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend will run on: **http://localhost:3000**

### Step 4: Open in Browser

🌐 Open: **http://localhost:3000**

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| 🎓 **Student** | student@college.edu | demo123 |
| 👨‍🏫 **HOD** | hod@college.edu | demo123 |
| 👔 **Principal** | principal@college.edu | demo123 |
| ⚙️ **Admin** | admin@college.edu | demo123 |

## 📁 Project Structure

```
college-management/
├── frontend/              # React + Tailwind UI
│   ├── src/
│   │   ├── pages/        # 5 Dashboard pages
│   │   ├── components/   # Reusable components
│   │   ├── store/        # Zustand state management
│   │   └── styles/       # Tailwind CSS
│   └── package.json
│
├── backend/              # Express.js API
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── db.js        # Mock database
│   │   └── server.js    # Express server
│   └── package.json
│
├── README.md            # Full documentation
├── SETUP.md            # Detailed setup guide
├── START.bat           # Quick start (Windows)
└── START.sh            # Quick start (Mac/Linux)
```

## 🎨 Features Included

### Student Dashboard 🎓
- View marks and grades
- Check attendance
- See activities
- Performance analytics

### HOD Dashboard 👨‍🏫
- Manage department students
- View department performance
- Track top students
- Generate reports

### Principal Dashboard 👔
- College-wide overview
- Department comparisons
- Annual reports
- Key metrics

### Admin Dashboard ⚙️
- System management
- User management
- Course management
- Fee management

## 📊 Technology Stack

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Recharts (charts)
- Zustand (state)

**Backend:**
- Node.js
- Express.js
- JWT Auth
- Mock Database

## 🔧 Troubleshooting

### Q: "npm is not recognized"
**A:** Node.js is not installed. Download from https://nodejs.org/ and restart your terminal.

### Q: "Port already in use"
**A:** Another app is using port 3000 or 5000. Kill the process or use different ports.

### Q: "CORS error in console"
**A:** Make sure backend is running on port 5000 AND frontend on port 3000.

### Q: "Can't connect to API"
**A:** Check if backend terminal shows "API running on http://localhost:5000"

## 📖 More Information

- Full README: Read [README.md](./README.md)
- Setup Guide: Read [SETUP.md](./SETUP.md)
- API Docs: Read [backend/README.md](./backend/README.md)

## 🎯 Next Steps

1. ✅ Install Node.js
2. ✅ Run `npm install` in backend
3. ✅ Run `npm install` in frontend
4. ✅ Start backend with `npm run dev`
5. ✅ Start frontend with `npm run dev`
6. ✅ Login with demo credentials
7. ✅ Explore all 5 dashboards

## 💡 Tips

- Keep both terminals open while developing
- Check browser console (F12) for errors
- Check terminal for backend errors
- Demo data can be modified in `backend/src/db.js`

## 🆘 Need Help?

1. Read [SETUP.md](./SETUP.md) for detailed steps
2. Read [README.md](./README.md) for features
3. Check terminal output for error messages
4. Verify ports 3000 and 5000 are free

---

**Everything is set up and ready to go! 🎉**

Just install Node.js and follow the Quick Start steps above.

**Happy Learning! 🎓**
