import axios from 'axios'

// Base API instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.encodex.com.mx/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Request interceptor: inject auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('encodex_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      // Token expired or invalid
      localStorage.removeItem('encodex_token')
      localStorage.removeItem('encodex_user')
      window.location.href = '/login'
    }

    if (status === 403) {
      console.warn('Acceso denegado')
    }

    if (status >= 500) {
      console.error('Error del servidor:', error.response?.data)
    }

    return Promise.reject(error)
  }
)

export default api
