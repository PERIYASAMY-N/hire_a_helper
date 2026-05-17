// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    VERIFY_OTP: '/auth/verify-otp',
    RESEND_OTP: '/auth/resend-otp',
    ME: '/auth/me',
    PROFILE: '/auth/profile'
  },
  TASKS: {
    CREATE: '/tasks',
    FEED: '/tasks/feed',
    MY_TASKS: '/tasks/my-tasks',
    DETAIL: '/tasks/:id',
    UPDATE: '/tasks/:id',
    DELETE: '/tasks/:id',
    COMPLETE: '/tasks/:id/complete'
  },
  REQUESTS: {
    CREATE: '/requests',
    RECEIVED: '/requests/received',
    SENT: '/requests/sent',
    DETAIL: '/requests/:id',
    ACCEPT: '/requests/:id/accept',
    REJECT: '/requests/:id/reject',
    CANCEL: '/requests/:id/cancel'
  },
  NOTIFICATIONS: {
    GET: '/notifications',
    UNREAD_COUNT: '/notifications/unread-count',
    READ: '/notifications/:id/read',
    MARK_ALL_READ: '/notifications/mark-all-read',
    DELETE: '/notifications/:id'
  }
};

// Task categories
export const TASK_CATEGORIES = [
  { id: 'cleaning', label: 'Cleaning', icon: '🧹' },
  { id: 'delivery', label: 'Delivery', icon: '📦' },
  { id: 'moving', label: 'Moving', icon: '📦' },
  { id: 'repair', label: 'Repair', icon: '🔧' },
  { id: 'shopping', label: 'Shopping', icon: '🛒' },
  { id: 'other', label: 'Other', icon: '⚡' }
];

// Task statuses
export const TASK_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

export const TASK_STATUS_LABELS = {
  'open': { label: 'Open', color: 'success', badge: 'badge-success' },
  'in-progress': { label: 'In Progress', color: 'warning', badge: 'badge-warning' },
  'completed': { label: 'Completed', color: 'success', badge: 'badge-success' },
  'cancelled': { label: 'Cancelled', color: 'danger', badge: 'badge-danger' }
};

// Request statuses
export const REQUEST_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled'
};

export const REQUEST_STATUS_LABELS = {
  'pending': { label: 'Pending', color: 'warning', badge: 'badge-warning' },
  'accepted': { label: 'Accepted', color: 'success', badge: 'badge-success' },
  'rejected': { label: 'Rejected', color: 'danger', badge: 'badge-danger' },
  'cancelled': { label: 'Cancelled', color: 'gray', badge: 'badge-gray' }
};

// Validation regexes
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9]{10,11}$/,
  PASSWORD: /^.{6,}$/,
  STRONG_PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/
};

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER: 'user',
  THEME: 'theme'
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_TIME: 'MMM dd, yyyy HH:mm',
  INPUT: 'yyyy-MM-dd',
  INPUT_TIME: "yyyy-MM-dd'T'HH:mm"
};

// Notification types
export const NOTIFICATION_TYPES = {
  REQUEST: 'request',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COMPLETED: 'task_completed',
  REVIEW: 'review',
  MESSAGE: 'message'
};

// Error messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Phone must be 10 or 11 digits',
  PASSWORD_MISMATCH: 'Passwords do not match',
  WEAK_PASSWORD: 'Password must be at least 6 characters',
  MIN_LENGTH: (min) => `Minimum ${min} characters required`,
  MAX_LENGTH: (max) => `Maximum ${max} characters allowed`,
  NETWORK_ERROR: 'Network error. Please try again.',
  SERVER_ERROR: 'Server error. Please try again later.'
};

// Success messages
export const SUCCESS_MESSAGES = {
  REGISTRATION_SUCCESS: 'Registration successful! Please verify your email.',
  LOGIN_SUCCESS: 'Login successful!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  TASK_CREATED: 'Task created successfully!',
  TASK_UPDATED: 'Task updated successfully!',
  REQUEST_SENT: 'Request sent successfully!',
  REQUEST_ACCEPTED: 'Request accepted!',
  REQUEST_REJECTED: 'Request rejected.',
  TASK_COMPLETED: 'Task marked as completed!'
};

// Pagination
export const PAGINATION = {
  TASKS_PER_PAGE: 10,
  REQUESTS_PER_PAGE: 10,
  NOTIFICATIONS_PER_PAGE: 20
};

// Time in milliseconds
export const TIME_MS = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000
};
