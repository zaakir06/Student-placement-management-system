# Student Placement Management System

A full-stack web application designed to simplify and manage the student placement process, including student records, company information, placement drives, and job applications.

## 🚀 Tech Stack

**Frontend**
- React.js
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Authentication & Security**
- JWT Authentication
- Protected Routes

## ✨ Features

- Student Management – Create, view, update, and delete student records.
- Company Management – Manage company information.
- Placement Drive Management – Create and manage placement opportunities.
- Application Management – Track student applications.
- Dashboard – View placement statistics and summary counts.
- Search and Filtering – Easily find relevant records.
- Authentication – Secure login and protected routes.
- Frontend and Backend Integration – REST API communication.

## 📁 Project Structure

```text
Student-Placement-Management-System/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/zaakir06/Student-placement-management-system.git
cd Student-placement-management-system
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder and configure your environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend using the start script configured in `Backend/package.json`.

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside the Frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## 🔐 Security

- JWT-based authentication.
- Protected application routes.
- Environment variables for sensitive configuration.
- `.gitignore` configuration to exclude environment files and dependencies.

## 👨‍💻 Developer

**Zaakir Ahmed**

GitHub: https://github.com/zaakir06

## 📌 Project

Student Placement Management System – Full Stack Web Development Project.