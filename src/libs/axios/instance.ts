import environment from '@/config/environment'
import axios from 'axios'

const headers = {
  'Content-Type': 'application/json',
  'ngrok-skip-browser-warning': 'true',
}

const instance = axios.create({
  baseURL: environment.API_URL,
  headers,
  timeout: 60 * 1000,
})

instance.interceptors.request.use(
  (request) => {
    const token = sessionStorage.getItem('AccessToken')
    if (token) {
      request.headers.Authorization = `Bearer ${token}`
    }
    return request
  },
  (error) => Promise.reject(error),
)

instance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)

export default instance
