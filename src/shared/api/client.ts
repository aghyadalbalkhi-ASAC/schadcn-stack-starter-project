import axios from 'axios'

import { env } from '@/app/config/env'

export const apiClient = axios.create({
  baseURL: env.VITE_API_BASE_URL || undefined,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)
