import api from './api';

export const requestService = {
  sendRequest: async (taskId, requestData) => {
    const { data } = await api.post('/requests', {
      taskId,
      ...requestData
    });
    return data;
  },

  getReceivedRequests: async (params = {}) => {
    const { data } = await api.get('/requests/received', { params });
    return data;
  },

  getSentRequests: async (params = {}) => {
    const { data } = await api.get('/requests/sent', { params });
    return data;
  },

  getRequestDetail: async (requestId) => {
    const { data } = await api.get(`/requests/${requestId}`);
    return data.request;
  },

  acceptRequest: async (requestId) => {
    const { data } = await api.put(`/requests/${requestId}/accept`);
    return data;
  },

  rejectRequest: async (requestId, reason) => {
    const { data } = await api.put(`/requests/${requestId}/reject`, { reason });
    return data;
  },

  cancelRequest: async (requestId) => {
    const { data } = await api.put(`/requests/${requestId}/cancel`);
    return data;
  }
};
