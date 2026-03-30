import api from './api';

export const agentService = {
  getAll: async () => {
    const response = await api.get('/agents');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/agents/${id}`);
    return response.data;
  },
  getStats: async () => {
    const response = await api.get('/agents/stats');
    return response.data;
  },
  register: async (data: any) => {
    const response = await api.post('/auth/register-agent', data);
    return response.data;
  }
};
