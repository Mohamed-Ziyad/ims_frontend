const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/';
const TIMEOUT = Number(import.meta.env.VITE_TIMEOUT) || 10000;

export const BASE_URL = `${API_BASE}api/`;
export const REQUEST_TIMEOUT = TIMEOUT;

export const Login = `${BASE_URL}auth/login/`;
