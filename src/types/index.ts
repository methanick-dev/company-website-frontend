export interface TeamMember {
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

export interface Project {
  id: string
  name: string
  description: string
  client: string
  startDate: string
  endDate?: string
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold'
  agents: {
    id: string
    name: string
    role: string
  }[]
  imageUrl?: string
}