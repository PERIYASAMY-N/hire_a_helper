# HireHelper - Features Documentation

## 📑 Table of Contents
1. [Authentication](#authentication)
2. [Task Management](#task-management)
3. [Request System](#request-system)
4. [Notifications](#notifications)
5. [User Profile](#user-profile)
6. [Dashboard](#dashboard)
7. [Advanced Features](#advanced-features)

---

## 🔐 Authentication

### Registration
- **Email-based registration** with first name, last name, phone number, and password
- **OTP Email Verification** - Receive 6-digit OTP via email
- **Resend OTP** - Request new OTP if expired (valid for 10 minutes)
- **Password Hashing** - Passwords are securely hashed using bcryptjs
- **Input Validation** - All fields are validated for format and length

**Registration Flow:**
1. User enters details and submits
2. Account created with `isEmailVerified: false`
3. OTP sent to email automatically
4. User verifies OTP
5. Account activated and JWT token issued

### Login
- **Email and Password** based login
- **JWT Token Generation** - Secure token with 7-day expiration
- **Error Handling** - Different messages for unverified email and invalid credentials
- **Auto Token Refresh** - Token automatically validated on each request

### Security Features
- Password minimum 6 characters
- Email format validation
- Phone number 10-digit validation
- Session management with JWT
- Automatic logout on token expiration
- Protected routes with middleware

---

## 📋 Task Management

### Create Task
Create a new task with comprehensive details:

**Fields:**
- **Title** (5-100 characters) - Short description of the task
- **Description** (20-2000 characters) - Detailed explanation
- **Category** - Choose from: Cleaning, Delivery, Moving, Repair, Shopping, Other
- **Location** - City or area where task needs to be done
- **Start Time** - When task should start (cannot be in past)
- **End Time** - When task should end (must be after start time)
- **Budget** - Payment amount in rupees
- **Image** (Optional) - Upload task image (auto-uploaded to Cloudinary)
- **Tags** (Optional) - Comma-separated task tags

**Validation:**
- All required fields must be filled
- Title and description have minimum and maximum length
- End time must be after start time
- Start time cannot be in the past
- Budget must be positive number
- Image file size limited to 10MB

### View Tasks
**Feed/Browse All Tasks**
- See all open tasks from other users
- Filter by:
  - Category (Cleaning, Delivery, Moving, Repair, Shopping, Other)
  - Location (search by city/area)
  - Search text (searches title and description)
- Pagination (10 tasks per page)
- Task cards show:
  - Task image
  - Title and description (truncated)
  - Location
  - Start time and duration
  - Budget
  - Posted by user info and rating
  - Time posted (relative)

**My Tasks**
- View tasks you've posted
- Filter by status:
  - **Open** - Tasks waiting for helpers
  - **In Progress** - Tasks with accepted helpers
  - **Completed** - Finished tasks
  - **Cancelled** - Cancelled tasks
- Shows number of requests for each task
- Can edit or delete open tasks
- Can complete in-progress tasks

### Task Details
- View complete task information
- See helper requests with their profiles
- Check user rating and completed tasks
- View existing reviews if completed
- Leave review when completing task

### Update Task
**For open tasks only:**
- Update title, description, location
- Modify start time, end time
- Change budget amount
- Cannot update completed/cancelled tasks
- Changes saved immediately

### Delete Task
- Only open tasks can be deleted
- No requests present on the task
- Action is permanent

### Complete Task
- Mark in-progress task as completed
- Optionally leave rating and review for helper
- Updates helper's rating
- Increments helper's completed task count
- Sends completion notification

---

## 🤝 Request System

### Send Request
Send a request to help with a specific task:

**What you can provide:**
- **Message** (Optional) - Explain why you're good for this task
- **Proposed Budget** (Optional) - Suggest different budget if needed
- Task owner receives notification

**Validations:**
- Cannot request your own task
- Cannot request cancelled/completed tasks
- Cannot send duplicate requests (pending/accepted only)

**Request Status Journey:**
```
Pending → Accepted → (Help Complete) → Task Completion
       ↘ Rejected
```

### View Requests

**Received Requests** (For task owners)
- Requests from helpers for your tasks
- Filter by status:
  - **Pending** - Awaiting your decision
  - **Accepted** - You selected this helper
  - **Rejected** - You declined
- See helper's profile:
  - Name, profile picture
  - Rating
  - Number of completed tasks
  - Request message
- Actions: Accept or Reject pending requests

**Sent Requests** (For helpers)
- Track requests you've sent
- Filter by status
- See task owner and task details
- Track which requests were accepted

### Accept Request
- Mark helper as selected for task
- Automatically rejects other pending requests
- Helper receives acceptance notification
- Task status changes to "in-progress"
- Task owner can see helper info

### Reject Request
- Decline a helper's request
- Optional rejection reason
- Helper receives rejection notification
- Helper can send new request

### Cancel Request
- Withdraw your request before it's accepted
- Only pending requests can be cancelled
- Task owner doesn't receive notification

---

## 🔔 Notifications

### Notification Types
1. **Task Request** - Someone requested to help with your task
2. **Request Accepted** - Your request was accepted
3. **Request Rejected** - Your request was rejected
4. **Task Completed** - Task you helped with is completed
5. **Review** - Someone left a review

### Notification Features
- **Real-time Updates** - Socket.io integration
- **Notification Bell** - Shows unread count badge
- **Notification List** - Dropdown with recent notifications
- **Mark as Read** - Click to mark individual notification as read
- **Mark All as Read** - Mark all notifications as read
- **Delete** - Remove notification
- **Auto-Cleanup** - Notifications auto-delete after 30 days
- **Persistence** - All notifications saved to database

### Notification Dropdown
- Shows up to 10 recent notifications
- Unread count displayed
- Time stamp (e.g., "5 minutes ago")
- Related user and task information
- Quick actions (mark as read, delete)

### Socket.io Events
**Real-time notification delivery:**
- `user_join` - User comes online
- `user_offline` - User goes offline
- `task_request_received` - New request for your task
- `request_response_received` - Response to your request
- `notification_received` - General notification

---

## 👤 User Profile

### Profile Information
Edit your profile details:
- **First Name** and **Last Name** - Display name
- **Phone Number** - Contact information
- **Bio** (Optional, up to 500 characters) - About yourself
- **Profile Picture** (Optional) - Upload profile image

### Profile Statistics
- **Rating** - Average rating from completed tasks (0-5)
- **Completed Tasks** - Total number of completed tasks
- **Member Since** - Account creation date
- **Email** - Account email (verified)

### Profile Picture
- Upload from device
- Auto-compressed via Cloudinary
- Used in task cards and request cards
- Avatar fallback with initials

### Account Settings
- Update all profile information
- Change profile picture
- Logout from account
- All changes saved instantly

---

## 📊 Dashboard

### Dashboard Overview
Personalized dashboard showing:
1. **Welcome Section** - Greeting with user's name
2. **Statistics Cards** showing:
   - Active Tasks (open + in-progress)
   - Pending Requests received
   - Completed Tasks total
   - Your Rating (0-5)

### Recent Tasks
- Shows last 3 of your posted tasks
- Displays task cards with:
  - Task image
  - Title and description
  - Location and time
  - Budget
  - Request count
  - Task status

### Quick Tips
- Suggestions for new users
- Best practices for task posting
- Tips for getting better ratings

### Navigation
Quick access to:
- Create new task
- Browse all tasks (Feed)
- Manage your tasks
- View requests
- Settings

---

## 🚀 Advanced Features

### Search and Filter
**Task Search:**
- Full-text search on title and description
- Category filter
- Location filter
- Combine multiple filters
- Clear filters button
- Real-time filtering

### Real-time Notifications
- WebSocket connection via Socket.io
- Instant notification delivery
- Online/offline user tracking
- Connection auto-recovery
- Multi-tab support

### Pagination
- 10 items per page for tasks
- 10 items per page for requests
- 20 items per page for notifications
- Next/Previous navigation
- Page indicator

### Image Management
- Upload images with tasks
- Images stored on Cloudinary
- Auto-compression and optimization
- Secure URL generation
- Image preview on creation

### User Ratings
- Calculate average rating from reviews
- Display rating on profiles
- Show rating on task cards
- Stars visualization (0-5)
- Number of ratings shown

### Review System
- Leave review when completing task
- Rate from 1-5 stars
- Optional comment
- Reviews visible on completed tasks
- Review count displayed

### Error Handling
- User-friendly error messages
- Toast notifications for feedback
- Input validation errors
- Network error handling
- Auto-retry on failures

### Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop optimization
- Touch-friendly buttons
- Adaptive layouts

---

## 🔄 Data Flow

### Task Creation Flow
```
1. User fills task form
2. Input validation
3. Image upload to Cloudinary (if provided)
4. Task saved to MongoDB
5. Task appears in other users' feeds
6. Users can send requests
```

### Request Flow
```
1. Helper sends request
2. Task owner receives notification
3. Task owner accepts/rejects
4. Helper receives notification
5. Task status changes to in-progress
6. Other requests auto-rejected
7. Task can be completed
```

### Notification Flow
```
1. Event triggered (request sent, accepted, etc.)
2. Notification created in DB
3. Socket.io emits real-time update
4. User receives instant notification
5. Notification added to dropdown
6. User can read, delete, or ignore
```

---

## 📱 UI/UX Features

### Design System
- Indigo primary color with gradients
- Consistent spacing and typography
- Smooth animations and transitions
- Card-based layout
- Accessibility-first approach

### Interactive Elements
- Hover effects on buttons
- Loading states with spinners
- Skeleton screens (when needed)
- Toast notifications
- Modal dialogs for confirmations

### Animations
- Page transitions
- Button click animations
- Card entry animations
- Notification fade-in/out
- Smooth scrolling

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Screen reader support

---

## 📊 Performance Features

### Optimization
- Code splitting with Vite
- Lazy loading of routes
- Image optimization via Cloudinary
- Database indexing
- Pagination for large datasets
- Caching strategies

### Monitoring
- Error logging
- API response times
- User activity tracking
- Performance metrics
- Debug logging in development

---

## 🔒 Security Features

### Authentication Security
- JWT token-based auth
- Secure token storage
- Token expiration (7 days)
- Password hashing (bcryptjs)
- Email verification with OTP

### Data Protection
- Input validation
- SQL injection prevention
- XSS protection
- CSRF protection
- CORS configuration

### API Security
- Protected routes with middleware
- Rate limiting ready (not implemented)
- Input sanitization
- Error message sanitization
- Secure password requirements

---

For implementation details, refer to:
- Backend Controllers: `backend/controllers/`
- Frontend Pages: `frontend/src/pages/`
- Services: `frontend/src/services/`
