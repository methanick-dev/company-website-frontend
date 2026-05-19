import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Agents API
export const agentsApi = {
  getAll: (params?: { page?: number; limit?: number; search?: string; status?: string }) =>
    apiClient.get('/agents', { params }),
  getOne: (id: string) => apiClient.get(`/agents/${id}`),
  create: (data: any) => apiClient.post('/agents', data),
  update: (id: string, data: any) => apiClient.patch(`/agents/${id}`, data),
  delete: (id: string) => apiClient.delete(`/agents/${id}`),
}

// Projects API
export const projectsApi = {
  getAll: (params?: { page?: number; limit?: number; status?: string }) =>
    apiClient.get('/projects', { params }),
  getOne: (id: string) => apiClient.get(`/projects/${id}`),
  create: (data: any) => apiClient.post('/projects', data),
  update: (id: string, data: any) => apiClient.patch(`/projects/${id}`, data),
  delete: (id: string) => apiClient.delete(`/projects/${id}`),
}

// Status API
export const statusApi = {
  getAll: () => apiClient.get('/status'),
  updateAgentStatus: (id: string, status: string) =>
    apiClient.patch(`/status/agents/${id}`, { status }),
  updateProjectStatus: (id: string, status: string) =>
    apiClient.patch(`/status/projects/${id}`, { status }),
}

// Approvals API
export const approvalsApi = {
  getAll: () => apiClient.get('/approvals'),
  getOne: (id: string) => apiClient.get(`/approvals/${id}`),
  create: (data: any) => apiClient.post('/approvals', data),
  update: (id: string, data: any) => apiClient.patch(`/approvals/${id}`, data),
}

export default apiClient