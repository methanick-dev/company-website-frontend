import { useState, useEffect } from 'react'
import { agentsApi, projectsApi } from '@/services/api'
import { Card, CardContent, Badge, Avatar, Skeleton } from '@/components/ui'
import { Users, FolderOpen, Activity } from 'lucide-react'

interface AgentStatus {
  id: string
  name: string
  role: string
  avatar?: string
  status: 'available' | 'busy' | 'offline' | 'on_leave'
}

interface ProjectStatus {
  id: string
  name: string
  client: string
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled'
  agents: { name: string }[]
}

const agentStatusConfig: Record<string, { variant: 'status-available' | 'status-busy' | 'status-offline' | 'status-on-leave'; label: string }> = {
  available: { variant: 'status-available', label: 'พร้อมทำงาน' },
  busy: { variant: 'status-busy', label: 'ไม่ว่าง' },
  offline: { variant: 'status-offline', label: 'ออฟไลน์' },
  on_leave: { variant: 'status-on-leave', label: 'ลาพัก' },
}

const projectStatusConfig: Record<string, { variant: 'status-planning' | 'status-in-progress' | 'status-completed' | 'status-on-hold' | 'status-cancelled'; label: string }> = {
  planning: { variant: 'status-planning', label: 'วางแผน' },
  in_progress: { variant: 'status-in-progress', label: 'กำลังดำเนินงาน' },
  completed: { variant: 'status-completed', label: 'เสร็จสิ้น' },
  on_hold: { variant: 'status-on-hold', label: 'พักไว้' },
  cancelled: { variant: 'status-cancelled', label: 'ยกเลิก' },
}

function AgentStatusCard({ agent }: { agent: AgentStatus }) {
  const config = agentStatusConfig[agent.status] || agentStatusConfig.offline

  return (
    <Card variant="interactive" className="h-full">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Avatar
            src={agent.avatar}
            alt={agent.name}
            size="md"
            status={agent.status as any}
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-foreground truncate">{agent.name}</h4>
            <p className="text-xs text-foreground-muted">{agent.role}</p>
          </div>
          <Badge variant={config.variant} size="sm">
            {config.label}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

function ProjectStatusCard({ project }: { project: ProjectStatus }) {
  const config = projectStatusConfig[project.status] || projectStatusConfig.planning

  return (
    <Card variant="interactive" className="h-full">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="font-medium text-foreground truncate">{project.name}</h4>
            <p className="text-xs text-foreground-muted">{project.client}</p>
          </div>
          <Badge variant={config.variant} size="sm" dot>
            {config.label}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

export default function StatusPage() {
  const [agents, setAgents] = useState<AgentStatus[]>([])
  const [projects, setProjects] = useState<ProjectStatus[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'agents' | 'projects'>('agents')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [agentsRes, projectsRes] = await Promise.all([
          agentsApi.getAll({ limit: 50 }),
          projectsApi.getAll({ limit: 50 }),
        ])

        const agentsData = agentsRes.data.data || agentsRes.data.agents || agentsRes.data || []
        const projectsData = projectsRes.data.data || projectsRes.data.projects || projectsRes.data || []

        setAgents(Array.isArray(agentsData) ? agentsData : [])
        setProjects(Array.isArray(projectsData) ? projectsData : [])
      } catch (err: any) {
        setError(err.response?.data?.message || err.message || 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const agentStats = {
    total: agents.length,
    available: agents.filter((a) => a.status === 'available').length,
    busy: agents.filter((a) => a.status === 'busy').length,
    offline: agents.filter((a) => a.status === 'offline').length,
  }

  const projectStats = {
    total: projects.length,
    inProgress: projects.filter((p) => p.status === 'in_progress').length,
    completed: projects.filter((p) => p.status === 'completed').length,
    onHold: projects.filter((p) => p.status === 'on_hold').length,
  }

  if (error) {
    return (
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <p className="text-destructive mb-4">Error: {error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="mb-8 pb-8 border-b border-border">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Status Dashboard
          </h1>
          <p className="mt-4 text-foreground-secondary">
            ภาพรวมสถานะของทีมและโปรเจคทั้งหมด
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{loading ? '-' : agentStats.total}</div>
                <div className="text-xs text-foreground-muted">ทีมงาน</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-available/10 rounded-lg flex items-center justify-center">
                <Activity className="text-status-available" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-available">{loading ? '-' : agentStats.available}</div>
                <div className="text-xs text-foreground-muted">พร้อมทำงาน</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-in-progress/10 rounded-lg flex items-center justify-center">
                <FolderOpen className="text-status-in-progress" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-in-progress">{loading ? '-' : projectStats.inProgress}</div>
                <div className="text-xs text-foreground-muted">กำลังดำเนิน</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-completed/10 rounded-lg flex items-center justify-center">
                <Activity className="text-status-completed" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-completed">{loading ? '-' : projectStats.completed}</div>
                <div className="text-xs text-foreground-muted">เสร็จสิ้น</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('agents')}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'agents'
                  ? 'text-foreground border-primary'
                  : 'text-foreground-muted border-transparent hover:text-foreground'
              }`}
            >
              Agents ({loading ? '-' : agentStats.total})
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'projects'
                  ? 'text-foreground border-primary'
                  : 'text-foreground-muted border-transparent hover:text-foreground'
              }`}
            >
              Projects ({loading ? '-' : projectStats.total})
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} variant="default" className="h-full">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton variant="circular" width={40} height={40} />
                    <div className="flex-1">
                      <Skeleton variant="text" width="60%" height={16} />
                      <Skeleton variant="text" width="40%" height={14} className="mt-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : activeTab === 'agents' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agents.map((agent) => (
              <AgentStatusCard key={agent.id} agent={agent} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <ProjectStatusCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}