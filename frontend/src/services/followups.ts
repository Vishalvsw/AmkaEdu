import api from './api';
export const getFollowupsForLead = async (leadId: number) => { const response = await api.get(`/followups/lead/${leadId}`); return response.data; };
export const createFollowup = async (data: any) => { const response = await api.post('/followups', data); return response.data; };
