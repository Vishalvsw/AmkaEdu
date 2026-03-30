import api from './api';

export const studentService = {
  getAll: async (params?: any) => {
    const response = await api.get('/students', { params });
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/students', data);
    return response.data;
  },
  update: async (id: number, data: any) => {
    const response = await api.put(`/students/${id}`, data);
    return response.data;
  },
  updateStatus: async (id: number, status: string) => {
    const response = await api.patch(`/students/${id}/status?status=${status}`);
    return response.data;
  },
  uploadDocument: async (studentId: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post(`/students/${studentId}/documents`, formData);
    return response.data;
  }
};
