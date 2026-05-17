import api from './api';

export const taskService = {
  createTask: async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    return data;
  },

  getFeed: async (params = {}) => {
    const { data } = await api.get('/tasks/feed', { params });
    return data;
  },

  getMyTasks: async (params = {}) => {
    const { data } = await api.get('/tasks/my-tasks', { params });
    return data;
  },

  getTaskDetail: async (taskId) => {
    const { data } = await api.get(`/tasks/${taskId}`);
    return data.task;
  },

  updateTask: async (taskId, taskData) => {
    const { data } = await api.put(`/tasks/${taskId}`, taskData);
    return data;
  },

  deleteTask: async (taskId) => {
    const { data } = await api.delete(`/tasks/${taskId}`);
    return data;
  },

  completeTask: async (taskId, reviewData) => {
    const { data } = await api.put(`/tasks/${taskId}/complete`, reviewData);
    return data;
  }
};
