// src/api/CallAxios.js (React Web)

import axios from 'axios';
import { BASE_URL } from './routes';

const AUTH_PATH = '/auth';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    // ❌ DO NOT set Content-Type globally (breaks FormData uploads)
  },
});

const clearAuthStorage = () => {
  try {
    window.localStorage.removeItem('user');
    window.localStorage.removeItem('token');
    window.localStorage.removeItem('refresh_token');
  } catch (e) {
    console.warn('Error clearing auth storage', e);
  }
};

// Attach token (if any) on every request
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const token = window.localStorage.getItem('token');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn('Error reading auth token from localStorage', e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const normalizeError = (error) => {
  if (error.response) {
    return {
      message: error.response.data?.message || 'Server error',
      status: error.response.status,
      data: error.response.data,
    };
  } else if (error.request) {
    return {
      message: 'No response from server. Check your connection.',
      status: null,
      data: null,
    };
  } else {
    return {
      message: error.message || 'Unknown error',
      status: null,
      data: null,
    };
  }
};

// Handle 401 globally: clear storage + redirect to /auth
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      clearAuthStorage();

      const currentPath = window.location.pathname || '';
      if (!currentPath.startsWith(AUTH_PATH)) {
        window.location.replace(AUTH_PATH);
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Generic axios caller
 * Usage:
 *   const [err, data] = await CallAxios('GET', '/users', null, { params: { page: 1 }});
 */
export async function CallAxios(method, url, body = null, options = {}) {
  const { params, headers: extraHeaders, ...rest } = options;

  try {
    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

    // Build headers per-request
    const headers = { ...(extraHeaders || {}) };

    if (isFormData) {
      // ✅ IMPORTANT: let the browser set multipart boundary
      delete headers['Content-Type'];
      delete headers['content-type'];
    } else {
      // ✅ default JSON content type for non-FormData requests (if not already set)
      if (!headers['Content-Type'] && !headers['content-type']) {
        headers['Content-Type'] = 'application/json';
      }
    }

    const response = await axiosInstance.request({
      method,
      url,
      data: body,
      params,
      headers,
      ...rest,
    });

    return [null, response.data];
  } catch (error) {
    const norm = normalizeError(error);
    return [norm, null];
  }
}

export default CallAxios;
