# How to Use New Features - College Management System

## 🎯 Quick Start Guide

### 1. **Search Options in Dashboard Columns**

#### In Student Dashboard:

**Search Marks:**
1. Go to Student Dashboard → Click "Marks" tab
2. Find the search box in the "Subject Scores" section (right side)
3. Type any subject name (e.g., "Math", "Physics", "Chemistry")
4. The list and chart will filter to show only matching subjects

**Search Activities:**
1. Go to Student Dashboard → Click "Activities" tab
2. Find the search box at the top right
3. Type any activity name (e.g., "Sports", "Debate", "Workshop")
4. The activity cards will filter to show only matching events

---

### 2. **Register a Complaint (Student)**

#### Step-by-step:

1. **Open Student Dashboard**
2. **Click "Complaints" tab** at the bottom of the tab bar
3. **Click "Register Complaint" button** (blue button with + icon)
4. **Fill the form:**
   - **Complaint Title**: Enter a brief title (e.g., "Lab Equipment Not Working")
   - **Category**: Select from dropdown:
     - Academic
     - Disciplinary
     - Facilities
     - Fees
     - Other
   - **Description**: Write detailed explanation of the issue
5. **Click "Submit Complaint" button**
6. **Success message** will show and modal closes
7. **Your complaint** now appears in the Complaints tab with status "Pending"

#### Example:
```
Title: Lab Computers Not Functioning
Category: Facilities
Description: Three computers in Computer Lab 1 are not turning on. 
This is affecting our practical assignments.
```

---

### 3. **View & Manage Complaints (Admin)**

#### In College Dashboard:

1. **Click the "Complaints" tab** (4th tab)
2. **View all student complaints** in a clean list
3. **Each complaint shows:**
   - Title and full description
   - Student name who filed it
   - Date and time submitted
   - Complaint category (color-coded)
   - Current status (Pending/Resolved)

#### Take Action:
- **Mark as Resolved**: Click button to change status to green "Resolved"
- **Add Note**: Click button to add administrative notes/response

#### Features:
- Shows total count of complaints
- Empty state message if no complaints
- Color-coded badges for easy identification

---

### 4. **View & Manage Complaints (Principal)**

#### In Principal Dashboard:

1. **Click the "Complaints" tab** (4th tab)
2. **Same interface as Admin Dashboard**
3. **Principal can:**
   - View all complaints from all students
   - Understand the nature and severity
   - Mark complaints as resolved
   - Add acknowledgment notes

#### Use Cases:
- Monitor institutional issues
- Ensure complaints are being addressed
- Identify patterns in complaint types
- Track resolution status

---

### 5. **Add a New Student (Admin)**

#### In Admin Dashboard:

1. **Click "Management" tab** (3rd tab)
2. **Find "All Departments" card**
3. **At the bottom, look for the student modal link** OR
4. **Go to any KPI card** and click to see all students
5. **In the modal header, click "Add Student" button** (white button with + icon)
6. **Fill the form:**
   - **Student Name**: Type full name (e.g., "Raj Kumar")
   - **Department**: Select from dropdown (CSE, ECE, ME, CE)
7. **Click "Add Student" button**
8. **Confirmation message** shows student was added
9. **New student appears** at the end of the student list with:
   - Auto-generated email
   - Random password
   - CGPA between 5.0-8.9
   - Semester 1
   - Status: Online
   - Current date as login/logout time

#### Auto-Generated Details:
```
Name: Raj Kumar
Department: CSE
Email: raj.kumar@college.edu
Password: student@512847
CGPA: 7.45
Semester: 1
Status: Online
Total Logins: 1
```

---

### 6. **Delete a Student (Admin)**

#### In Admin Dashboard:

1. **Go to Institution Overview modal**
2. **Click "Students" tab**
3. **Find the student you want to delete**
4. **Click the red "Delete Student" button** (bottom right of student card)
5. **Confirmation dialog appears**: "Are you sure you want to delete this student?"
6. **Click "OK" to confirm** or "Cancel" to abort
7. **Success message** shows student was deleted
8. **Student is immediately removed** from the list

#### ⚠️ Important:
- Deletion is **permanent for the current session**
- Added students are stored in component state (not database)
- Refresh page will reset to original student count
- For permanent deletion, need backend integration

---

## 🔐 Login Credentials for Testing

### Student Account:
- **Email**: student@college.edu
- **Password**: student123
- **Role**: Student
- **Can**: Search marks/activities, register complaints, view complaint status

### Admin Account:
- **Email**: admin@college.edu
- **Password**: admin123
- **Role**: Admin
- **Can**: View complaints, add/delete students, manage all students

### Principal Account:
- **Email**: principal@college.edu
- **Password**: principal123
- **Role**: Principal
- **Can**: View complaints, review student data, oversee all operations

---

## 📝 Complaint Status Tracking

### Complaint Lifecycle:

```
Registration (Student)
     ↓
Pending (Yellow badge)
     ↓
     ├─→ Admin Reviews
     ├─→ Principal Reviews
     ↓
Resolved (Green badge)
     ↓
Archived
```

### Status Indicators:
- 🟡 **Pending**: Complaint submitted, awaiting action
- 🟢 **Resolved**: Issue addressed, complaint closed
- Blue badge: Category of complaint

---

## 🎨 Visual Indicators

### Complaint Categories:
- **Academic** → Blue badge
- **Disciplinary** → Red border
- **Facilities** → Yellow badge
- **Fees** → Orange badge
- **Other** → Gray badge

### Student Status:
- 🟢 **Online** → Green indicator (active in last day)
- 🔘 **Offline** → Gray indicator (inactive)

---

## 💡 Tips & Tricks

### For Students:
1. Be specific in complaint title (helps admin track issues)
2. Provide detailed description with date/time if applicable
3. Choose correct category for faster resolution
4. Check complaint status regularly
5. Use search to find old activities quickly

### For Admin:
1. Review complaints daily
2. Categorize similar issues to identify patterns
3. Update complaint status once resolved
4. Add notes explaining action taken
5. Keep adding important students one by one

### For Principal:
1. Monitor high-priority complaints (Facilities, Fees)
2. Follow up on unresolved complaints
3. Use this data for institutional improvements
4. Review complaint patterns monthly
5. Ensure admin team is responsive

---

## 🔄 Data Persistence

### What Persists:
✅ **Complaints**: Stored in browser localStorage
   - Survives page refresh
   - Survives browser close (in same browser)
   - Accessible across all dashboards

❌ **Added Students**: Stored in component state
   - Lost on page refresh
   - Lost on browser close
   - For production, need backend database

### Clear Complaints (Advanced):
- Open Browser DevTools (F12)
- Go to Application → Local Storage
- Search for "studentComplaints"
- Delete to clear all complaints

---

## 📞 Support & Troubleshooting

### Issue: Complaints not showing in Admin/Principal Dashboard
**Solution**: 
- Ensure you registered complaint in Student Dashboard first
- Check browser console for errors (F12)
- Verify localStorage is enabled in browser

### Issue: New student not appearing after adding
**Solution**:
- Check if you filled both name and department fields
- Look at the end of the student list (newest added last)
- Try scrolling down in the modal

### Issue: Search not working
**Solution**:
- Ensure you're typing in the search box (not clicking button)
- Try with exact spelling
- Clear search box to reset

### Issue: Can't delete student
**Solution**:
- Click on red "Delete Student" button at bottom right
- Not the student name itself
- Confirm in the popup dialog that appears

---

## 🎉 Enjoy Your Enhanced College Management System!

All features are fully functional and tested. Happy managing! 🚀
