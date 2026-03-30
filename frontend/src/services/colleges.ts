import api from './api';
export const getColleges = async (search?: string) => { const response = await api.get('/colleges', { params: { search } }); return response.data; };
export const createCollege = async (data: any) => { const response = await api.post('/colleges', data); return response.data; };
export const updateCollege = async (id: number, data: any) => { const response = await api.put(`/colleges/${id}`, data); return response.data; };
export const deleteCollege = async (id: number) => { await api.delete(`/colleges/${id}`); };
