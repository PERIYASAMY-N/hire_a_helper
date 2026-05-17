# HireHelper API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
```
POST /auth/register
```
**Public Endpoint**

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "message": "Registration successful. Please verify your email with OTP.",
  "userId": "user_id",
  "email": "john@example.com"
}
```

---

### Verify OTP
```
POST /auth/verify-otp
```
**Public Endpoint**

**Request Body:**
```json
{
  "userId": "user_id",
  "otp": "123456"
}
```

**Response (200):**
```json
{
  "message": "Email verified successfully",
  "token": "jwt_token",
  "user": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "rating": 0,
    "completedTasks": 0,
    "isEmailVerified": true
  }
}
```

---

### Resend OTP
```
POST /auth/resend-otp
```
**Public Endpoint**

**Request Body:**
```json
{
  "userId": "user_id"
}
```

**Response (200):**
```json
{
  "message": "OTP resent successfully"
}
```

---

### Login
```
POST /auth/login
```
**Public Endpoint**

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "jwt_token",
  "user": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "rating": 0,
    "completedTasks": 0
  }
}
```

---

### Get Current User
```
GET /auth/me
```
**Protected Endpoint**

**Response (200):**
```json
{
  "user": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "bio": "I'm a helpful person",
    "rating": 4.5,
    "completedTasks": 10
  }
}
```

---

### Update Profile
```
PUT /auth/profile
```
**Protected Endpoint**

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "bio": "Updated bio",
  "profilePic": "image_url"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

---

## 📋 Task Endpoints

### Create Task
```
POST /tasks
```
**Protected Endpoint**

**Request Body:**
```json
{
  "title": "Help me move furniture",
  "description": "Need help moving boxes and furniture from 3rd to 4th floor",
  "category": "moving",
  "location": "Delhi, India",
  "startTime": "2024-12-20T10:00:00",
  "endTime": "2024-12-20T14:00:00",
  "budget": 500,
  "tags": ["moving", "heavy-lifting"]
}
```

**Response (201):**
```json
{
  "message": "Task created successfully",
  "task": {
    "_id": "task_id",
    "userId": "user_id",
    "title": "Help me move furniture",
    "description": "...",
    "category": "moving",
    "location": "Delhi, India",
    "startTime": "2024-12-20T10:00:00",
    "endTime": "2024-12-20T14:00:00",
    "budget": 500,
    "status": "open",
    "requests": [],
    "createdAt": "2024-12-18T10:00:00"
  }
}
```

---

### Get Feed (All Tasks)
```
GET /tasks/feed?page=1&limit=10&category=moving&location=Delhi
```
**Protected Endpoint**

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 10)
- `category` (optional)
- `location` (optional)

**Response (200):**
```json
{
  "tasks": [
    {
      "_id": "task_id",
      "title": "Help me move furniture",
      "description": "...",
      "status": "open",
      "budget": 500,
      "userId": {
        "_id": "user_id",
        "firstName": "John",
        "rating": 4.5
      }
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

---

### Get My Tasks
```
GET /tasks/my-tasks?status=open&page=1&limit=10
```
**Protected Endpoint**

**Query Parameters:**
- `status` (optional: open, in-progress, completed, cancelled)
- `page` (optional)
- `limit` (optional)

**Response (200):** Similar to Feed

---

### Get Task Detail
```
GET /tasks/:id
```
**Protected Endpoint**

**Response (200):**
```json
{
  "task": {
    "_id": "task_id",
    "title": "Help me move furniture",
    "description": "...",
    "userId": {
      "_id": "user_id",
      "firstName": "John",
      "bio": "...",
      "rating": 4.5
    },
    "requests": [
      {
        "_id": "request_id",
        "requesterId": {
          "_id": "requester_id",
          "firstName": "Jane",
          "rating": 4.8
        },
        "status": "pending",
        "message": "I can help you move"
      }
    ],
    "reviews": [
      {
        "userId": "user_id",
        "rating": 5,
        "comment": "Great work!",
        "createdAt": "2024-12-18T10:00:00"
      }
    ]
  }
}
```

---

### Update Task
```
PUT /tasks/:id
```
**Protected Endpoint**

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "location": "Updated location",
  "budget": 600
}
```

**Response (200):** Updated task object

---

### Delete Task
```
DELETE /tasks/:id
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

---

### Complete Task
```
PUT /tasks/:id/complete
```
**Protected Endpoint**

**Request Body:**
```json
{
  "rating": 5,
  "review": "Excellent work! Very professional."
}
```

**Response (200):**
```json
{
  "message": "Task completed successfully",
  "task": { /* updated task */ }
}
```

---

## 🤝 Request Endpoints

### Send Request
```
POST /requests
```
**Protected Endpoint**

**Request Body:**
```json
{
  "taskId": "task_id",
  "message": "I can help you move the furniture",
  "proposedBudget": 450
}
```

**Response (201):**
```json
{
  "message": "Request sent successfully",
  "request": {
    "_id": "request_id",
    "taskId": { "_id": "task_id", "title": "Help me move furniture" },
    "requesterId": { "_id": "requester_id", "firstName": "Jane" },
    "status": "pending",
    "message": "I can help you move the furniture",
    "proposedBudget": 450,
    "createdAt": "2024-12-18T10:00:00"
  }
}
```

---

### Get Received Requests
```
GET /requests/received?status=pending&page=1&limit=10
```
**Protected Endpoint**

**Query Parameters:**
- `status` (optional: pending, accepted, rejected)
- `page` (optional)
- `limit` (optional)

**Response (200):**
```json
{
  "requests": [
    {
      "_id": "request_id",
      "taskId": { "_id": "task_id", "title": "..." },
      "requesterId": {
        "_id": "requester_id",
        "firstName": "Jane",
        "rating": 4.8,
        "completedTasks": 25
      },
      "status": "pending",
      "message": "I can help",
      "proposedBudget": 450,
      "createdAt": "2024-12-18T10:00:00"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### Get Sent Requests
```
GET /requests/sent?status=pending&page=1&limit=10
```
**Protected Endpoint**

**Response (200):** Similar to Received Requests

---

### Accept Request
```
PUT /requests/:id/accept
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "Request accepted successfully",
  "request": { /* updated request */ }
}
```

---

### Reject Request
```
PUT /requests/:id/reject
```
**Protected Endpoint**

**Request Body:**
```json
{
  "reason": "Found someone with more experience"
}
```

**Response (200):**
```json
{
  "message": "Request rejected successfully",
  "request": { /* updated request */ }
}
```

---

### Cancel Request
```
PUT /requests/:id/cancel
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "Request cancelled successfully",
  "request": { /* updated request */ }
}
```

---

## 🔔 Notification Endpoints

### Get Notifications
```
GET /notifications?unreadOnly=false&page=1&limit=20
```
**Protected Endpoint**

**Query Parameters:**
- `unreadOnly` (optional, default: false)
- `page` (optional)
- `limit` (optional)

**Response (200):**
```json
{
  "notifications": [
    {
      "_id": "notification_id",
      "userId": "user_id",
      "type": "request",
      "title": "New Request",
      "message": "Jane requested to help with your task",
      "relatedUserId": { "_id": "user_id", "firstName": "Jane" },
      "relatedTaskId": { "_id": "task_id", "title": "..." },
      "isRead": false,
      "createdAt": "2024-12-18T10:00:00"
    }
  ],
  "unreadCount": 5,
  "pagination": { /* pagination */ }
}
```

---

### Get Unread Count
```
GET /notifications/unread-count
```
**Protected Endpoint**

**Response (200):**
```json
{
  "unreadCount": 5
}
```

---

### Mark Notification as Read
```
PUT /notifications/:id/read
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "Notification marked as read",
  "notification": { /* updated notification */ }
}
```

---

### Mark All as Read
```
PUT /notifications/mark-all-read
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "All notifications marked as read"
}
```

---

### Delete Notification
```
DELETE /notifications/:id
```
**Protected Endpoint**

**Response (200):**
```json
{
  "message": "Notification deleted successfully"
}
```

---

## ⚠️ Error Responses

### 400 - Bad Request
```json
{
  "message": "All required fields must be provided"
}
```

### 401 - Unauthorized
```json
{
  "message": "Invalid token"
}
```

### 403 - Forbidden
```json
{
  "message": "Not authorized to perform this action"
}
```

### 404 - Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 - Server Error
```json
{
  "message": "Internal server error"
}
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get My Tasks (with token)
```bash
curl -X GET http://localhost:5000/api/tasks/my-tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📝 Rate Limiting

Currently, no rate limiting is implemented. For production, implement rate limiting using packages like `express-rate-limit`.

## 🔐 Security Best Practices

1. Always use HTTPS in production
2. Keep your JWT secret secure
3. Validate all input on backend
4. Use CORS appropriately
5. Keep dependencies updated
6. Use environment variables for sensitive data
7. Implement rate limiting
8. Add request logging

---

For more information, see the backend README.md
