import api from './api';
export const getLeads = async (params?: { status?: string; search?: string }) => { const response = await api.get('/leads', { params }); return response.data; };
export const getLead = async (id: number) => { const response = await api.get(`/leads/${id}`); return response.data; };
export const createLead = async (data: any) => { const response = await api.post('/leads', data); return response.data; };
export const updateLead = async (id: number, data: any) => { const response = await api.put(`/leads/${id}`, data); return response.data; };
export const deleteLead = async (id: number) => { await api.delete(`/leads/${id}`); };
