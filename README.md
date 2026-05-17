# 🏠 HireHelper - Task Marketplace Platform

A complete full-stack application where users can post tasks, browse tasks from others, send requests to help, and earn money by completing tasks.

![version](https://img.shields.io/badge/version-1.0.0-blue)
![license](https://img.shields.io/badge/license-ISC-green)
![node](https://img.shields.io/badge/node-v14%2B-brightgreen)

## ✨ Features

### 🔐 Authentication & Authorization
- Email registration with OTP verification
- Secure JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- Auto-logout on token expiration

### 📋 Task Management
- Create tasks with detailed information
- Browse all available tasks (Feed)
- Filter tasks by category and location
- View your posted tasks
- Update or delete tasks
- Complete tasks and leave reviews
- Task status tracking (open, in-progress, completed, cancelled)

### 🤝 Request System
- Send requests to help with tasks
- Accept or reject requests from helpers
- View all received and sent requests
- Request status management
- Proposed budget for tasks

### 🔔 Real-time Notifications
- Socket.io integration for real-time updates
- Notifications for task requests
- Acceptance/rejection notifications
- Task completion notifications
- Notification bell with unread count
- Mark notifications as read

### 👤 User Profile
- Customize profile information
- Upload profile picture
- View user ratings and reviews
- Track completed tasks
- Manage account settings
- Change password and logout

### 📊 Dashboard
- Overview of your activities
- Recent tasks
- Pending requests
- Completed tasks count
- User rating display

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI Library
- **Vite** - Build tool
- **TailwindCSS** - Utility-first CSS
- **Axios** - HTTP client
- **React Router** - Navigation
- **Socket.io Client** - Real-time communication
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js & Express** - Server & framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **Cloudinary** - Image storage
- **Socket.io** - Real-time features

## 📁 Project Structure

```
hirehelper/
├── backend/                 # Node.js + Express server
│   ├── models/             # MongoDB schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API routes
│   ├── middleware/         # Auth & error handling
│   ├── config/             # Database, email, cloudinary
│   ├── utils/              # Validators & helpers
│   ├── server.js           # Server entry point
│   └── package.json
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API & socket services
│   │   ├── context/        # React context
│   │   ├── styles/         # CSS files
│   │   ├── utils/          # Helpers & constants
│   │   └── App.jsx         # Main app component
│   ├── index.html          # Entry HTML
│   └── package.json
│
├── SETUP_GUIDE.md          # Detailed setup instructions
├── FEATURES.md             # Feature documentation
├── API_DOCS.md             # API documentation
├── quick-start.sh          # Setup script (Mac/Linux)
└── quick-start.bat         # Setup script (Windows)
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14 or higher
- npm or yarn
- MongoDB (local or cloud)
- Cloudinary account
- Gmail account

### Installation

#### Automatic Setup (Recommended)

**On Mac/Linux:**
```bash
chmod +x quick-start.sh
./quick-start.sh
```

**On Windows:**
```bash
quick-start.bat
```

#### Manual Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd hirehelper
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

3. **Setup Frontend** (in another terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 📖 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[FEATURES.md](./FEATURES.md)** - Feature documentation
- **[API_DOCS.md](./API_DOCS.md)** - Complete API reference
- **[backend/README.md](./backend/README.md)** - Backend documentation
- **[frontend/README.md](./frontend/README.md)** - Frontend documentation (coming soon)

## 🔧 Configuration

### Backend Environment Variables
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hirehelper
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

### Frontend Environment Variables
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 📸 Screenshots

### Login Page
- Clean, modern login interface
- Social login ready
- Quick registration link

### Dashboard
- Overview of user activities
- Recent tasks
- Statistics (ratings, completed tasks)
- Quick action buttons

### Feed
- Browse all available tasks
- Search and filter functionality
- Task cards with detailed information
- User ratings display

### Task Management
- Create new tasks
- View your tasks
- Update or delete tasks
- Complete tasks with reviews

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- OTP email verification
- Protected API routes
- CORS configuration
- Input validation and sanitization
- SQL injection prevention (MongoDB)
- XSS protection

## 🚀 Performance Optimizations

- Lazy loading of routes
- Image optimization via Cloudinary
- Database indexing
- API pagination
- Caching strategies
- Code splitting with Vite
- Minification and compression

## 🐛 Known Issues

None currently known. Please report issues on GitHub.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🎯 Future Enhancements

- [ ] In-app messaging/chat system
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Email notifications for events
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Admin panel
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Video verification
- [ ] Escrow payment system

## 📞 Support

For support, email support@hirehelper.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by platforms like TaskRabbit and Fiverr
- Community-driven development

## 📊 Project Stats

- **Frontend Components**: 10+
- **Backend Models**: 4
- **API Endpoints**: 25+
- **Database Collections**: 4
- **Lines of Code**: 5000+
- **Documentation Pages**: 3

---

**Made with ❤️ by the HireHelper Team**

Last Updated: December 2024
