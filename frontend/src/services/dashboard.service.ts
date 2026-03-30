import api from './api';

export const dashboardService = {
  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },
  getRecentApplications: async (limit: number = 5) => {
    const response = await api.get(`/dashboard/recent-applications?limit=${limit}`);
    return response.data;
  }
};
