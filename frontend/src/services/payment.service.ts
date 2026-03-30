import api from './api';

export const paymentService = {
  getAll: async () => {
    const response = await api.get('/payments');
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/payments', data);
    return response.data;
  },
  getStats: async () => {
    const response = await api.get('/payments/stats');
    return response.data;
  }
};
