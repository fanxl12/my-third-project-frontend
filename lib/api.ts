import axios from 'axios'

const http = axios.create({
  baseURL: '/api',
})

export interface HealthResponse {
  code: number
  message: string
  data: {
    status: string
    timestamp: string
  }
}

export function getHealth() {
  return http.get<HealthResponse>('/health')
}
