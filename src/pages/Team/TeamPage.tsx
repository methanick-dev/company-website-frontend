import { useState, useMemo } from 'react'
import { useAgents } from '@/hooks/useAgents'
import { Card, CardContent, Badge, Avatar, Skeleton, Input } from '@/components/ui'
import { Mail, ExternalLink, Search } from 'lucide-react'

// Helper to get status from agent (handles nested status object)
const getAgentStatus = (agent: any): string => {
  if (!agent.status) return 'offline'
  if (typeof agent.status === 'string') return agent.status.toLowerCase()
  if (agent.status.name) return agent.status.name.toLowerCase()
  return 'offline'
}

const statusVariant: Record<string, 'status-available' | 'status-busy' | 'status-offline' | 'status-on-leave'> = {
  available: 'status-available',
  busy: 'status-busy',
  offline: 'status-offline',
  'on_leave': 'status-on-leave',
}

const statusLabel: Record<string, string> = {
  available: 'พร้อมทำงาน',
  busy: 'ไม่ว่าง',
  offline: 'ออฟไลน์',
  'on_leave': 'ลาพัก',
}

function AgentCardSkeleton() {
  return (
    <Card variant="default" className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Skeleton variant="circular" width={56} height={56} />
          <div className="flex-1">
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="40%" height={16} className="mt-1" />
            <Skeleton variant="rectangular" width={60} height={20} className="mt-2" />
          </div>
        </div>
        <Skeleton variant="text" width="100%" height={16} className="mt-4" />
        <Skeleton variant="text" width="80%" height={16} className="mt-2" />
        <div className="flex gap-1.5 mt-4">
          <Skeleton variant="rectangular" width={60} height={24} />
          <Skeleton variant="rectangular" width={60} height={24} />
        </div>
      </CardContent>
    </Card>
  )
}

function AgentCard({ agent }: { agent: any }) {
  const status = getAgentStatus(agent)
  const variant = statusVariant[status] || 'status-offline'
  const label = statusLabel[status] || 'ออฟไลน์'

  return (
    <Card variant="interactive" className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar
            src={agent.avatar}
            alt={agent.name}
            size="lg"
            status={status as any}
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">
              {agent.name}
            </h3>
            <p className="text-sm text-foreground-secondary">{agent.role}</p>
            <Badge variant={variant} size="sm" className="mt-2">
              {label}
            </Badge>
          </div>
        </div>

        {agent.bio && (
          <p className="mt-4 text-sm text-foreground-secondary line-clamp-2">
            {agent.bio}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(agent.skills || []).slice(0, 4).map((skill: string) => (
            <Badge key={skill} size="sm" variant="default">
              {skill}
            </Badge>
          ))}
          {(agent.skills || []).length > 4 && (
            <Badge size="sm" variant="default">
              +{(agent.skills || []).length - 4}
            </Badge>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
          <a
            href={`mailto:${agent.email}`}
            className="p-2 text-foreground-muted hover:text-foreground hover:bg-background-tertiary rounded-md transition-colors"
          >
            <Mail size={16} />
          </a>
          {agent.social?.linkedin && (
            <a
              href={agent.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground-muted hover:text-foreground hover:bg-background-tertiary rounded-md transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
          {agent.social?.github && (
            <a
              href={agent.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground-muted hover:text-foreground hover:bg-background-tertiary rounded-md transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
          {agent.social?.twitter && (
            <a
              href={agent.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground-muted hover:text-foreground hover:bg-background-tertiary rounded-md transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function TeamPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  
  const { agents, loading, error, refetch } = useAgents()

  // Filter agents based on search and status
  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      // Search filter
      const matchesSearch = searchTerm === '' || 
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (agent.skills || []).some((s: string) => s.toLowerCase().includes(searchTerm.toLowerCase()))
      
      // Status filter
      const agentStatus = getAgentStatus(agent)
      const matchesStatus = statusFilter === 'all' || agentStatus === statusFilter
      
      return matchesSearch && matchesStatus
    })
  }, [agents, searchTerm, statusFilter])

  const availableCount = agents.filter((m) => getAgentStatus(m) === 'available').length
  const totalSkills = new Set(agents.flatMap((m) => m.skills || [])).size

  const maxExperience = Math.max(
    ...agents.map((m) => {
      const match = m.bio?.match(/(\d+)\+/)
      return match ? parseInt(match[1]) : 0
    }),
    0
  )
  const experienceLabel = maxExperience > 0 ? `${maxExperience}+` : '5+'

  if (error) {
    return (
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <p className="text-destructive mb-4">Error: {error}</p>
            <button onClick={refetch} className="text-primary hover:underline">
              ลองใหม่
            </button>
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
            ทีมงานของเรา
          </h1>
          <p className="mt-4 text-foreground-secondary max-w-2xl">
            ทีม MataDev ประกอบด้วยผู้เชี่ยวชาญด้าน development, design และ DevOps
            ที่พร้อมสร้าง software คุณภาพให้คุณ
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              placeholder="ค้นหาชื่อ, ตำแหน่ง, หรือ skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={Search}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'available', 'busy', 'offline', 'on_leave'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  statusFilter === status
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-foreground-secondary hover:text-foreground'
                }`}
              >
                {status === 'all' ? 'ทั้งหมด' : statusLabel[status] || status}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <AgentCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredAgents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-foreground-muted">ไม่พบผู้ใช้งานที่ตรงกับการค้นหา</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card variant="elevated" className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-1">
              {loading ? '-' : agents.length}
            </div>
            <div className="text-sm text-foreground-secondary">ทีมงาน</div>
          </Card>
          <Card variant="elevated" className="text-center p-6">
            <div className="text-3xl font-bold text-status-available mb-1">
              {loading ? '-' : availableCount}
            </div>
            <div className="text-sm text-foreground-secondary">พร้อมรับงาน</div>
          </Card>
          <Card variant="elevated" className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-1">
              {loading ? '-' : totalSkills}
            </div>
            <div className="text-sm text-foreground-secondary">Skills</div>
          </Card>
          <Card variant="elevated" className="text-center p-6">
            <div className="text-3xl font-bold text-primary mb-1">
              {experienceLabel}
            </div>
            <div className="text-sm text-foreground-secondary">ประสบการณ์ ปี</div>
          </Card>
        </div>
      </div>
    </div>
  )
}