import axios from 'axios'
import { getToken } from '../context/AuthHelpers'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor untuk otomatis tambahin Authorization header
client.interceptors.request.use(async (config) => {
  const token = await getToken()
  if (token && config.headers) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

// interceptor untuk handle error response (401, dll)
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn(' Unauthorized – Token mungkin expired atau invalid.')
    } else if (error.response?.status >= 500) {
      console.error(' Server error:', error.response?.statusText)
    }
    return Promise.reject(error)
  }
)

export default client
