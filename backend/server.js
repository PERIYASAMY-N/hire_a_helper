import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

// Import configurations
import { connectDatabase } from './config/database.js';
import { configureCloudinary } from './config/cloudinary.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import requestRoutes from './routes/requestRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.js';

// Initialize Express app
const app = express();

// Create HTTP server
const httpServer = createServer(app);

// Socket.io configuration
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));

// Configure Cloudinary
configureCloudinary();

// Store active users for socket connections
const activeUsers = new Map();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // User joins
  socket.on('user_join', (userId) => {
    activeUsers.set(userId, socket.id);
    socket.userId = userId;
    socket.broadcast.emit('user_online', { userId });
    console.log('User joined:', userId);
  });

  // Listen for task request notification
  socket.on('task_request_sent', (data) => {
    const { taskOwnerId } = data;
    const ownerSocketId = activeUsers.get(taskOwnerId);
    if (ownerSocketId) {
      io.to(ownerSocketId).emit('task_request_received', data);
    }
  });

  // Listen for request response
  socket.on('request_responded', (data) => {
    const { requesterUserId } = data;
    const requesterSocketId = activeUsers.get(requesterUserId);
    if (requesterSocketId) {
      io.to(requesterSocketId).emit('request_response_received', data);
    }
  });

  // Send notification to specific user
  socket.on('send_notification', (data) => {
    const { userId } = data;
    const userSocketId = activeUsers.get(userId);
    if (userSocketId) {
      io.to(userSocketId).emit('notification_received', data);
    }
  });

  // User disconnects
  socket.on('disconnect', () => {
    if (socket.userId) {
      activeUsers.delete(socket.userId);
      socket.broadcast.emit('user_offline', { userId: socket.userId });
    }
    console.log('Client disconnected:', socket.id);
  });

  // Handle errors
  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });
});

// Make io accessible to routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

// Seed Admin User
const seedAdmin = async () => {
  try {
    const User = (await import('./models/User.js')).default;
    let admin = await User.findOne({ email: 'hierhelp@admin' });
    
    if (!admin) {
      admin = new User({
        firstName: 'System',
        lastName: 'Admin',
        email: 'hierhelp@admin',
        phone: '00000000000',
        password: 'admin411',
        role: 'admin',
        isEmailVerified: true
      });
      await admin.save();
      console.log('✅ Admin user "hierhelp@admin" created');
    } else {
      // Ensure existing user has admin role and correct password
      admin.role = 'admin';
      admin.password = 'admin411';
      admin.isEmailVerified = true;
      await admin.save();
      console.log('✅ Admin user "hierhelp@admin" updated/verified');
    }
  } catch (error) {
    console.error('❌ Failed to seed admin user:', error);
  }
};

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    // Seed admin
    await seedAdmin();

    // Start HTTP server
    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

startServer();

export { io, activeUsers };
