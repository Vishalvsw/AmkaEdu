import api from './api';
export interface LoginResponse { access_token: string; token_type: string; }
export const login = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};
export const getCurrentUser = async () => { const response = await api.get('/auth/me'); return response.data; };
