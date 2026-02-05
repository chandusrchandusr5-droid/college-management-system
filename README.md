# College Management System - Premium Dashboard

A comprehensive web-based college management system with role-based dashboards for students, HOD, principal, and administrators.

## 🌟 Features

### Student Dashboard
- 📊 View academic marks and grades
- 📅 Attendance tracking
- 🎯 Performance analytics
- 🎭 Activities and events participation
- 📈 CGPA and progress charts

### HOD (Head of Department) Dashboard
- 👥 Manage department students
- 📊 Department performance analytics
- 🏆 Top student tracking
- 📈 Attendance and marks distribution
- 🎓 Faculty management

### Principal Dashboard
- 🏫 College-wide overview
- 📊 Institution statistics
- 🎯 Department comparisons
- 📑 Annual reports generation
- 💼 Strategic insights

### College (Admin) Dashboard
- ⚙️ System administration
- 👨‍💼 User management
- 📚 Course management
- 💰 Fee management
- 🔒 Security and backups
- 📋 Comprehensive reporting

## 🎨 Design Features

- **Premium UI/UX**: Modern, gradient-based design with Tailwind CSS
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Charts**: Real-time analytics using Recharts
- **Smooth Animations**: Professional transitions and hover effects
- **Accessibility**: WCAG compliant interface

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Zustand** - State management
- **Vite** - Build tool
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **CORS** - Cross-origin support

## 📦 Project Structure

```
college-management/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── StudentDashboard.tsx
│   │   │   ├── HODDashboard.tsx
│   │   │   ├── PrincipalDashboard.tsx
│   │   │   └── CollegeDashboard.tsx
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   ├── store/
│   │   │   └── authStore.ts
│   │   ├── lib/
│   │   │   └── api.ts
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── students.js
│   │   │   └── activities.js
│   │   ├── db.js
│   │   ├── auth.js
│   │   └── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
├── README.md
└── SETUP.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📝 Demo Credentials

All demo accounts use password: `demo123`

| Role | Email | Access |
|------|-------|--------|
| Student | student@college.edu | Student Dashboard |
| HOD | hod@college.edu | Department Dashboard |
| Principal | principal@college.edu | Principal Dashboard |
| Admin | admin@college.edu | College Admin Dashboard |

## 🔐 Features

### Authentication
- Role-based access control
- JWT token-based authentication
- Secure session management
- Auto-logout on token expiry

### Student Records
- Comprehensive student profiles
- Personal information management
- Emergency contact details
- Academic history

### Marks Management
- Subject-wise marks entry
- Grade calculations
- Performance analytics
- Historical records

### Attendance Tracking
- Daily attendance marking
- Monthly statistics
- Attendance analytics
- Attendance trends

### Activities Management
- Event creation and management
- Student participation tracking
- Activity categorization
- Event timeline

## 📊 Analytics & Reports

- **Student Performance**: Charts showing marks distribution
- **Attendance Trends**: Monthly attendance patterns
- **Department Analytics**: Comparative department statistics
- **Institution Overview**: College-wide insights
- **Exportable Reports**: PDF/Excel export functionality

## 🎯 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Mobile app
- [ ] Payment gateway integration
- [ ] Advanced reporting engine
- [ ] AI-based performance prediction
- [ ] Student feedback system
- [ ] Hostel management
- [ ] Library management

## 🔒 Security Features

- Password hashing (bcryptjs)
- JWT-based authentication
- CORS protection
- Input validation
- SQL injection prevention
- XSS protection

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 API Documentation

See [Backend README](./backend/README.md) for complete API documentation.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@collegemanagement.edu or create an issue in the repository.

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for educational institutions

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready
