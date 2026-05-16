import axios from 'axios';
export const api = axios.create({ baseURL: '/api' });
export async function login(email: string, password: string) { const { data } = await api.post('/auth/login', { email, password }); return data; }
export async function analyzeImage(file: File) { const form = new FormData(); form.append('image', file); const { data } = await api.post('/analyze', form); return data; }
