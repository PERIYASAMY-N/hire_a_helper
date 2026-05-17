import api from './api';

export const adminService = {
  getAllUsers: async (params = {}) => {
    const { data } = await api.get('/admin/users', { params });
    return data;
  }
};
