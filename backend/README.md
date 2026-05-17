# HireHelper Backend

Backend API for HireHelper - Task Marketplace Platform

## Features

- User authentication with JWT and OTP email verification
- Task CRUD operations
- Request management system
- Real-time notifications with Socket.io
- Image uploads to Cloudinary
- Email notifications

## Tech Stack

- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- Socket.io for real-time features
- Cloudinary for image storage
- Nodemailer for email

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)
- Cloudinary account
- Gmail account (for email service)

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create .env file:**
```bash
cp .env.example .env
```

3. **Configure environment variables:**
Edit `.env` and add your credentials:
- MongoDB URI
- JWT Secret
- Email credentials (Gmail)
- Cloudinary credentials
- Frontend URL

4. **Email Setup (Gmail):**
- Enable 2-Factor Authentication on your Gmail account
- Generate an App Password: https://myaccount.google.com/apppasswords
- Use the 16-character password in .env as EMAIL_PASSWORD

5. **Cloudinary Setup:**
- Sign up at https://cloudinary.com
- Get your cloud name, API key, and API secret
- Add them to .env

## Running the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify-otp` - Verify email with OTP
- `POST /api/auth/resend-otp` - Resend OTP
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Tasks
- `POST /api/tasks` - Create task (Protected)
- `GET /api/tasks/feed` - Get all tasks (Protected)
- `GET /api/tasks/my-tasks` - Get user's tasks (Protected)
- `GET /api/tasks/:id` - Get task detail (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)
- `PUT /api/tasks/:id/complete` - Complete task (Protected)

### Requests
- `POST /api/requests` - Send request (Protected)
- `GET /api/requests/received` - Get received requests (Protected)
- `GET /api/requests/sent` - Get sent requests (Protected)
- `GET /api/requests/:id` - Get request detail (Protected)
- `PUT /api/requests/:id/accept` - Accept request (Protected)
- `PUT /api/requests/:id/reject` - Reject request (Protected)
- `PUT /api/requests/:id/cancel` - Cancel request (Protected)

### Notifications
- `GET /api/notifications` - Get notifications (Protected)
- `GET /api/notifications/unread-count` - Get unread count (Protected)
- `PUT /api/notifications/:id/read` - Mark as read (Protected)
- `PUT /api/notifications/mark-all-read` - Mark all as read (Protected)
- `DELETE /api/notifications/:id` - Delete notification (Protected)

## Socket.io Events

### Client → Server
- `user_join` - User joins with userId
- `task_request_sent` - Task request sent
- `request_responded` - Request accepted/rejected
- `send_notification` - Send notification to user

### Server → Client
- `user_online` - User came online
- `user_offline` - User went offline
- `task_request_received` - New task request
- `request_response_received` - Request response
- `notification_received` - New notification

## Error Handling

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

Status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Database Schema

### User
- firstName, lastName, email, phone, password
- profilePic, bio, rating, totalRatings
- isEmailVerified, otp, otpExpiry
- completedTasks, createdAt, updatedAt

### Task
- userId, title, description, category
- location, latitude, longitude
- startTime, endTime, budget, image
- status (open, in-progress, completed, cancelled)
- acceptedBy, requests, reviews, tags
- createdAt, updatedAt

### Request
- taskId, requesterId, taskOwnerId
- message, proposedBudget
- status (pending, accepted, rejected, cancelled)
- respondedAt, respondedBy, rejectionReason
- createdAt, updatedAt

### Notification
- userId, type, title, message
- relatedTaskId, relatedRequestId, relatedUserId
- isRead, actionUrl, createdAt

## Project Structure

```
backend/
├── models/          # Mongoose models
├── controllers/     # Request handlers
├── routes/         # API routes
├── middleware/     # Custom middleware
├── config/         # Configuration files
├── utils/          # Utility functions
├── server.js       # Server entry point
├── package.json
├── .env.example
└── .gitignore
```

## Deployment

### Heroku Deployment
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name
git push heroku main
```

### Environment Variables (Production)
Make sure all .env variables are set in Heroku:
```bash
heroku config:set MONGODB_URI=your_production_uri
heroku config:set JWT_SECRET=your_secret
# ... add other variables
```

## Troubleshooting

### Email not sending
- Check EMAIL_SERVICE, EMAIL_USER, EMAIL_PASSWORD in .env
- Enable "Less secure app access" or use App Password for Gmail

### Image upload fails
- Verify Cloudinary credentials
- Check file size limits
- Ensure files folder exists

### Database connection error
- Verify MONGODB_URI
- Check MongoDB is running
- Ensure network access (if using MongoDB Atlas)

## License

ISC

## Support

For issues and questions, please create an issue in the repository.
