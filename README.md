# 🚀 Lead Management System

A full-stack Lead Management System built with React, Node.js, PostgreSQL, and Google Sheets integration. This system allows users to submit leads and enables admins to manage, track, and automate follow-ups efficiently.
---

## 🔗 Live Demo

- 🌐 Frontend: https://lead-management-system-ovwp.vercel.app/
- ⚙️ Backend API: https://lead-management-system-backend-imom.onrender.com
---

## 🔐 Admin Access

- Login URL:https://lead-management-system-ovwp.vercel.app/login
---

## 📌 Features

### 📝 Public Lead Form
- User-friendly "Enroll Now" form
- Form validation (required fields, email format)
- Prevents duplicate email submissions
- Success & error notifications

### 🗄️ Backend & Database
- RESTful APIs using Node.js & Express
- PostgreSQL database (Neon)
- Unique email constraint
- Indexed queries for performance
- Secure parameterized queries

### 🔐 Admin Panel
- JWT Authentication
- Password hashing using bcrypt
- View all leads
- Search by name/email
- Filter by course
- Update lead status (new → contacted)
- Protected routes

### 📊 Google Sheets Integration
- Automatically adds new leads to Google Sheets
- Updates lead status in sheet
- Prevents duplicate entries
- Error handling for API failures

### ⚙️ Automation (Google Apps Script)
- Daily trigger at 9 AM
- Sends reminder email if:
  - Lead is still "new"
  - Created more than 24 hours ago
- Marks "Reminder Sent" in sheet

### 📱 Responsive UI
- Mobile-friendly design
- Clean and modern dashboard UI
- Interactive admin panel

---

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL (Neon)

### Authentication
- JWT (JSON Web Tokens)
- Bcrypt (Password hashing)

### Integration
- Google Sheets API
- Google Apps Script

### Deployment
- Frontend: Vercel
- Backend: Render

---

## 📂 Project Structure

Lead_Management_System/
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── services/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── api/
│ │ └── components/
│ └── index.html
---

## ⚙️ Environment Variables

### Backend (.env)
PORT=5000
DATABASE_URL=your_postgres_url
JWT_SECRET=your_secret
ADMIN_PASSWORD_HASH=your_hashed_password
SHEET_ID=your_google_sheet_id
GOOGLE_CREDENTIALS_JSON=your_credentials_json


### Frontend (.env)
VITE_API_URL=https://your-backend.onrender.com

---

## 🚀 Setup Instructions

### 1. Clone the Repository

git clone https://github.com/your-username/lead-management-system.git

cd lead-management-system
---
### 2. Backend Setup

cd backend
npm install
npm start

---

### 3. Frontend Setup

cd frontend
npm install
npm run dev

---

## 📧 Automation Script (Apps Script)

- Trigger runs daily at 9 AM
- Sends reminder emails for pending leads
- Updates Google Sheet automatically
---

## 🔒 Security Features

- Password hashing using bcrypt
- JWT-based authentication
- Environment variables for sensitive data
- Input validation and error handling
---

## 📈 Future Improvements

- Pagination & sorting
- Analytics dashboard (charts)
- Role-based access control
- Email templates customization
- Real-time updates
---

## 👨‍💻 Author

**Shubham Gupta**  
- Full Stack Developer  
- Skilled in MERN Stack, Data Analytics, and System Design  
