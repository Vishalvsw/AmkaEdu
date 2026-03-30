import api from './api';
export const getAdmissions = async () => { const response = await api.get('/admissions'); return response.data; };
export const createAdmission = async (data: any) => { const response = await api.post('/admissions', data); return response.data; };
