import { useState, useEffect } from 'react'
import { agentsApi } from '@/services/api'

interface Agent {
  id: string
  name: string
  role: string
  email: string
  phone?: string
  avatar?: string
  bio?: string
  skills: string[]
  social?: {
    linkedin?: string
    github?: string
    twitter?: string
  }
  status: 'available' | 'busy' | 'offline'
}

interface UseAgentsReturn {
  agents: Agent[]
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useAgents(params?: { page?: number; limit?: number; search?: string; status?: string }): UseAgentsReturn {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAgents = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await agentsApi.getAll(params)
      const responseData = response.data
      // Handle paginated response: { data: { items: [...] } }
      const items = responseData.data?.items || responseData.items || responseData.data || []
      setAgents(Array.isArray(items) ? items : [])
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch agents')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAgents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)])

  return { agents, loading, error, refetch: fetchAgents }
}