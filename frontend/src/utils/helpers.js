import { formatDistanceToNow, format, parse } from 'date-fns';
import { REGEX } from './constants';

// Format time ago
export const formatTimeAgo = (date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

// Format date
export const formatDateDisplay = (date) => {
  return format(new Date(date), 'MMM dd, yyyy');
};

// Format date and time
export const formatDateTimeDisplay = (date) => {
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};

// Validate email
export const validateEmail = (email) => {
  return REGEX.EMAIL.test(email);
};

// Validate phone
export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return REGEX.PHONE.test(cleaned);
};

// Validate password
export const validatePassword = (password) => {
  return REGEX.PASSWORD.test(password);
};

// Format currency
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0
  }).format(amount);
};

// Format phone number for display
export const formatPhoneDisplay = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Calculate task duration in hours
export const calculateDuration = (startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end - start;
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours.toFixed(1);
};

// Get user initials
export const getUserInitials = (firstName, lastName) => {
  return (firstName?.[0] || '') + (lastName?.[0] || '');
};

// Get avatar background color
export const getAvatarColor = (seed) => {
  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-yellow-500',
    'bg-orange-500',
    'bg-cyan-500'
  ];
  
  let hash = 0;
  if (typeof seed === 'string') {
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
  }
  
  return colors[Math.abs(hash) % colors.length];
};

// Debounce function
export const debounce = (func, delay) => {
  let timeoutId;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle;
  return function throttled(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    open: 'bg-green-100 text-green-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    pending: 'bg-yellow-100 text-yellow-700',
    accepted: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700'
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
};

// Get initials avatar
export const getInitialsAvatar = (firstName, lastName) => {
  return ((firstName || '')[0] + (lastName || '')[0]).toUpperCase();
};

// Check if image URL is valid
export const isValidImageUrl = (url) => {
  try {
    new URL(url);
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
  } catch {
    return false;
  }
};

// Get file size in readable format
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

// Generate random color
export const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
};

// Check if object is empty
export const isEmpty = (obj) => {
  return Object.keys(obj).length === 0;
};

// Shallow merge objects
export const mergeObjects = (obj1, obj2) => {
  return { ...obj1, ...obj2 };
};

// Get query parameter
export const getQueryParam = (param) => {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
};

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

// Convert base64 to File
export const base64ToFile = (base64, filename) => {
  const arr = base64.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const str = atob(arr[1]);
  let n = str.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = str.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};
