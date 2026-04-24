import axios from 'axios';

const API_URL = 'http://localhost:5016';

// Configuración base con interceptor para agregar el token
const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string;
    name: string;
  };
}

export interface BuyCornResponse {
  success: boolean;
  message: string;
  quantity: number;
}

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(`${API_URL}/login`, data);
  return response.data;
};

export const buyCorn = async (): Promise<BuyCornResponse> => {
  const response = await api.post<BuyCornResponse>('/buy-corn');
  return response.data;
};