import api from './api';
import { io } from 'socket.io-client';

let socket = null;

export const notificationService = {
  initializeSocket: (userId) => {
    if (socket?.connected) {
      return socket;
    }

    socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: {
        token: localStorage.getItem('authToken')
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    // Emit user join event
    socket.emit('user_join', userId);

    return socket;
  },

  getSocket: () => {
    return socket;
  },

  disconnectSocket: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  getNotifications: async (params = {}) => {
    const { data } = await api.get('/notifications', { params });
    return data;
  },

  getUnreadCount: async () => {
    const { data } = await api.get('/notifications/unread-count');
    return data.unreadCount;
  },

  markAsRead: async (notificationId) => {
    const { data } = await api.put(`/notifications/${notificationId}/read`);
    return data;
  },

  markAllAsRead: async () => {
    const { data } = await api.put('/notifications/mark-all-read');
    return data;
  },

  deleteNotification: async (notificationId) => {
    const { data } = await api.delete(`/notifications/${notificationId}`);
    return data;
  },

  onTaskRequest: (callback) => {
    if (socket) {
      socket.on('task_request_received', callback);
    }
  },

  onRequestResponse: (callback) => {
    if (socket) {
      socket.on('request_response_received', callback);
    }
  },

  onNotificationReceived: (callback) => {
    if (socket) {
      socket.on('notification_received', callback);
    }
  },

  onUserOnline: (callback) => {
    if (socket) {
      socket.on('user_online', callback);
    }
  },

  onUserOffline: (callback) => {
    if (socket) {
      socket.on('user_offline', callback);
    }
  },

  sendTaskRequest: (taskOwnerId) => {
    if (socket) {
      socket.emit('task_request_sent', { taskOwnerId });
    }
  },

  sendRequestResponse: (requesterUserId, data) => {
    if (socket) {
      socket.emit('request_responded', { requesterUserId, ...data });
    }
  },

  sendNotification: (userId, notification) => {
    if (socket) {
      socket.emit('send_notification', { userId, ...notification });
    }
  }
};
