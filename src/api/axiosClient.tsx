import axios, { AxiosError } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from './config';


const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const parseApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<any>;
    if (axiosErr.response) {
      const data = axiosErr.response.data;
      if (data) {
        if (Array.isArray(data.errors) && data.errors.length > 0) {
          return data.errors.join('\n');
        }
        if (data.message) {
          return data.message;
        }
      }
      return `Server error: ${axiosErr.response.status}`;
    } else if (axiosErr.request) {
      return 'Network error. Please check your internet connection.';
    }
  } else if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
};


axiosClient.interceptors.request.use(
  config => {
    
    const sanitizedData = config.data ? { ...config.data } : null;
    if (sanitizedData) {
      if (sanitizedData.password) sanitizedData.password = '***';
      if (sanitizedData.newPassword) sanitizedData.newPassword = '***';
      if (sanitizedData.confirmPassword) sanitizedData.confirmPassword = '***';
      if (sanitizedData.otp) sanitizedData.otp = '***';
      if (sanitizedData.resetToken) sanitizedData.resetToken = '***';
    }

    console.log(`[API REQUEST] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`, sanitizedData || '');
    return config;
  },
  error => {
    console.log('[API REQUEST ERROR]', error);
    return Promise.reject(error);
  }
);


axiosClient.interceptors.response.use(
  response => {
    console.log(`[API RESPONSE SUCCESS] ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  error => {
    if (error.response) {
      console.log(
        `[API RESPONSE ERROR] Status: ${error.response.status} URL: ${error.config?.url}`,
        error.response.data
      );
    } else if (error.request) {
      console.log(`[API NETWORK ERROR] URL: ${error.config?.url}`, error.message);
    } else {
      console.log('[API ERROR]', error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
