# 🚀 TaskFlow – Task Management System (MERN Stack)

TaskFlow is a full-stack task management web application designed to help users efficiently create, manage, and track tasks. The system supports role-based access, real-time progress tracking, and a clean, responsive UI.

---

## 🔥 Features

* 🔐 User Authentication (JWT + bcrypt)
* 👤 Role-Based Access (Admin & User)
* 📝 Create, Update, Delete Tasks
* 📊 Task Status Tracking (Pending, In Progress, Completed)
* ⚡ Priority Levels (Low, Medium, High)
* ✅ Checklist-Based Progress Tracking
* 📅 Due Date Management
* 📎 File Attachments Support
* 📈 Dashboard with Task Distribution & Progress
* 📥 Export Task Report

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Redux Toolkit

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JSON Web Token (JWT)
* bcrypt.js

---

## 📂 Project Structure

```
Task-Manager/
│
├── frontend/        # React Application
├── backend/         # Node.js + Express API
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager
```

---

### 2️⃣ Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

---

### 3️⃣ Environment Variables

Create `.env` file inside **backend**:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_JOIN_CODE=admin123
```

---

### 4️⃣ Run Application

#### Start Backend

```bash
npm start
```

#### Start Frontend

```bash
npm run dev
```

---

## 🌐 Application Flow

1. User signs up / logs in
2. JWT token is generated and stored securely
3. User creates tasks with priority, due date, and checklist
4. Tasks are stored in MongoDB
5. Dashboard displays task progress and statistics
6. Progress updates dynamically based on completed checklist items

---

## 📊 Key Highlights

* Dynamic progress calculation based on checklist completion
* Clean glassmorphism UI design
* Fully responsive layout
* Secure authentication & protected routes

---

## 🚀 Future Enhancements

* 🔔 Real-time notifications
* 🌙 Dark/Light mode toggle
* 📱 Mobile app version
* 👥 Team collaboration features

---

## 👨‍💻 Author

**Mohammed Ghouse**

---

## 💡 Note

This project was developed as part of a full-stack learning experience, focusing on real-world application architecture, authentication, and UI/UX design.
