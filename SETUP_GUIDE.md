# HireHelper - Complete Setup Guide

## 🚀 Project Overview

HireHelper is a full-stack task marketplace platform where users can:
- Register with email OTP verification
- Post and browse tasks
- Send/receive requests
- Real-time notifications via Socket.io
- Rate and review completed tasks

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud - MongoDB Atlas)
- Cloudinary account (for image uploads)
- Gmail account (for email notifications)
- Git

## 🛠️ Technology Stack

### Frontend
- React 18 with Vite
- TailwindCSS for styling
- Axios for API calls
- Socket.io-client for real-time updates
- React Router for navigation
- React Hot Toast for notifications

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for email
- Cloudinary for image storage
- Socket.io for real-time features
- Bcryptjs for password hashing

---

## 📚 BACKEND SETUP

### Step 1: Create Backend Directory

```bash
mkdir hirehelper
cd hirehelper
mkdir backend
cd backend
```

### Step 2: Initialize Node Project

```bash
npm init -y
```

### Step 3: Install Dependencies

```bash
npm install express mongoose bcryptjs jsonwebtoken dotenv cors nodemailer cloudinary express-fileupload socket.io validator
npm install --save-dev nodemon
```

### Step 4: Setup Environment Variables

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/hirehelper
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hirehelper?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_secret_key_here_generate_a_random_string_in_production
JWT_EXPIRE=7d

# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Socket.io Configuration
SOCKET_PORT=5001
```

### Step 5: Email Setup (Gmail App Password)

1. Go to your Google Account: https://myaccount.google.com
2. Enable 2-Factor Authentication
3. Go to App Passwords: https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer" (or other device)
5. Copy the 16-character password and use it as EMAIL_PASSWORD in .env

### Step 6: Cloudinary Setup

1. Sign up at https://cloudinary.com
2. Go to Dashboard and copy:
   - Cloud Name
   - API Key
   - API Secret
3. Add them to .env

### Step 7: Run Backend

```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Step 8: Test Backend

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{ "message": "Server is running" }
```

---

## 🎨 FRONTEND SETUP

### Step 1: Create Frontend Directory

```bash
cd ..
npm create vite@latest frontend -- --template react
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### Step 4: Configure Tailwind CSS

The tailwind config is already created. Just install additional dependencies:

```bash
npm install -D tailwindcss postcss autoprefixer
```

### Step 5: Run Frontend

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Step 6: Build for Production

```bash
npm run build
```

---

## 💾 DATABASE SETUP

### MongoDB Local Setup

1. **Install MongoDB:**
   - Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
   - Mac: `brew tap mongodb/brew && brew install mongodb-community`
   - Linux: https://docs.mongodb.com/manual/installation/

2. **Start MongoDB:**
   ```bash
   # Windows
   mongod
   
   # Mac/Linux
   brew services start mongodb-community
   ```

3. **Verify Connection:**
   ```bash
   mongosh
   ```

### MongoDB Atlas (Cloud Setup)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get connection string
5. Add to `.env` as MONGODB_URI

---

## 🧪 API TESTING

### Using Postman

1. Download Postman from https://www.postman.com/downloads/
2. Import the API collection (you can create one with these endpoints)

### Sample API Requests

#### Register
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "confirmPassword": "password123"
}
```

#### Verify OTP
```
POST http://localhost:5000/api/auth/verify-otp
Content-Type: application/json

{
  "userId": "user_id_from_register",
  "otp": "123456"
}
```

#### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Create Task
```
POST http://localhost:5000/api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Help me move furniture",
  "description": "Need help moving 3 large boxes and 2 couches from 3rd floor to 4th floor",
  "category": "moving",
  "location": "Delhi, India",
  "startTime": "2024-12-20T10:00:00",
  "endTime": "2024-12-20T14:00:00",
  "budget": 500
}
```

---

## 🚀 FULL PROJECT STARTUP (Easy Method)

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Terminal 3 - MongoDB (if running locally)
```bash
mongod
```

Now:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

---

## 📁 PROJECT STRUCTURE

```
hirehelper/
├── backend/
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Business logic
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth, error handling
│   ├── config/         # DB, email, cloudinary
│   ├── utils/          # Validators, helpers
│   ├── server.js       # Entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API calls
    │   ├── context/     # React context
    │   ├── styles/      # CSS files
    │   ├── utils/       # Helpers and constants
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .env.example
```

---

## 🔐 Key Features Implemented

### Authentication
- ✅ Register with email
- ✅ OTP email verification
- ✅ Login with JWT
- ✅ Password hashing with bcryptjs
- ✅ Protected routes

### Task Management
- ✅ Create tasks with title, description, location, time, budget
- ✅ Browse all tasks (Feed)
- ✅ View my tasks
- ✅ Update tasks
- ✅ Delete tasks
- ✅ Complete tasks with reviews

### Request System
- ✅ Send requests to help with tasks
- ✅ View received requests
- ✅ View sent requests
- ✅ Accept/reject requests
- ✅ Cancel requests

### Real-time Features
- ✅ Socket.io integration
- ✅ Real-time notifications
- ✅ Notification bell with badge
- ✅ Mark notifications as read

### User Profile
- ✅ View profile
- ✅ Update profile information
- ✅ Profile picture upload
- ✅ Rating and completed tasks tracking

---

## 🐛 TROUBLESHOOTING

### Backend Issues

**MongoDB Connection Error**
```
Solution: Ensure MongoDB is running
mongod  # or brew services start mongodb-community on Mac
```

**Port Already in Use**
```
Solution: Change PORT in .env or kill process using port 5000
lsof -i :5000  # on Mac/Linux
netstat -ano | findstr :5000  # on Windows
kill -9 <PID>  # on Mac/Linux
```

**Email Not Sending**
```
Solution: 
1. Check EMAIL_USER and EMAIL_PASSWORD in .env
2. Use Gmail App Password, not regular password
3. Enable Less Secure App Access if using regular Gmail password
```

### Frontend Issues

**Module not found errors**
```
Solution: npm install
```

**Vite port already in use**
```
Solution: npm run dev uses next available port automatically
Or change in vite.config.js: server: { port: 5174 }
```

**Tailwind CSS not applying**
```
Solution: Ensure globals.css is imported in main.jsx
Check if tailwind.config.js exists and is configured correctly
```

### API Connection Issues

**CORS Error**
```
Solution: Check FRONTEND_URL in backend .env
Ensure it matches your frontend URL (http://localhost:5173)
```

**Token Expiration**
```
Solution: The app automatically redirects to login
localStorage is cleared on token expiration
```

---

## 📦 DEPLOYMENT

### Deploy Backend on Heroku

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add MongoDB: `heroku addons:create mongolab:sandbox`
5. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET=your_secret
   heroku config:set CLOUDINARY_CLOUD_NAME=your_name
   # ... set all other env variables
   ```
6. Deploy: `git push heroku main`

### Deploy Frontend on Vercel

1. Push frontend to GitHub
2. Go to https://vercel.com
3. Import GitHub repository
4. Set environment variables in Vercel dashboard
5. Deploy

### Environment Variables for Production

Update `.env` with production URLs:
```env
# Production API URL
VITE_API_URL=https://your-backend-url.herokuapp.com/api
VITE_SOCKET_URL=https://your-backend-url.herokuapp.com

# Backend JWT Secret (generate a strong one)
JWT_SECRET=generate-a-random-strong-string-here
```

---

## 📞 SUPPORT

For issues or questions:
1. Check the README files in backend and frontend directories
2. Review the code comments
3. Check error logs in browser console (Frontend)
4. Check terminal output (Backend)

---

## 📄 LICENSE

ISC License - Feel free to use this project for learning and development.

---

## ✨ Next Steps for Enhancement

- [ ] Add search and advanced filtering
- [ ] Implement chat system between users
- [ ] Add payment integration (Stripe/Razorpay)
- [ ] Email notifications for various events
- [ ] User ratings and reviews
- [ ] Location-based task recommendations
- [ ] Mobile app using React Native
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] In-app messaging system

---

Created with ❤️ for the community
