import { useState, useEffect } from 'react'
import { projectsApi } from '@/services/api'

interface Project {
  id: string
  name: string
  description: string
  client: string
  startDate: string
  endDate?: string
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled'
  agents: {
    id: string
    name: string
    role: string
  }[]
  imageUrl?: string
}

interface UseProjectsReturn {
  projects: Project[]
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useProjects(params?: { page?: number; limit?: number; status?: string }): UseProjectsReturn {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProjects = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await projectsApi.getAll(params)
      const responseData = response.data
      // Handle paginated response: { items: [...] } or { data: { items: [...] } }
      const items = responseData.items || responseData.data?.items || responseData.data || []
      setProjects(Array.isArray(items) ? items : [])
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)])

  return { projects, loading, error, refetch: fetchProjects }
}