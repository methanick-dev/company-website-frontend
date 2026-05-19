import { useState, useMemo } from 'react'
import { useProjects } from '@/hooks/useProjects'
import { Card, CardContent, Badge, Avatar, Skeleton } from '@/components/ui'
import { Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'

const statusConfig: Record<string, { variant: 'status-planning' | 'status-in-progress' | 'status-completed' | 'status-on-hold' | 'status-cancelled'; label: string }> = {
  planning: { variant: 'status-planning', label: 'วางแผน' },
  in_progress: { variant: 'status-in-progress', label: 'กำลังดำเนินงาน' },
  completed: { variant: 'status-completed', label: 'เสร็จสิ้น' },
  on_hold: { variant: 'status-on-hold', label: 'พักไว้' },
  cancelled: { variant: 'status-cancelled', label: 'ยกเลิก' },
}

const filterTabs = [
  { value: 'all', label: 'ทั้งหมด' },
  { value: 'planning', label: 'วางแผน' },
  { value: 'in_progress', label: 'กำลังดำเนิน' },
  { value: 'completed', label: 'เสร็จสิ้น' },
  { value: 'on_hold', label: 'พักไว้' },
]

function ProjectCardSkeleton() {
  return (
    <Card variant="default" className="h-full overflow-hidden">
      <Skeleton variant="rectangular" height={160} className="w-full" />
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <Skeleton variant="text" width="70%" height={20} />
            <Skeleton variant="text" width="40%" height={16} className="mt-1" />
          </div>
          <Skeleton variant="rectangular" width={80} height={24} />
        </div>
        <Skeleton variant="text" width="100%" height={16} />
        <Skeleton variant="text" width="80%" height={16} className="mt-2" />
        <div className="flex gap-4 mt-4">
          <Skeleton variant="text" width={80} height={14} />
          <Skeleton variant="text" width={60} height={14} />
        </div>
        <div className="flex mt-4 pt-4 border-t border-border">
          <Skeleton variant="circular" width={32} height={32} />
          <Skeleton variant="circular" width={32} height={32} className="-ml-2" />
        </div>
      </CardContent>
    </Card>
  )
}

function ProjectCard({ project }: { project: any }) {
  const status = project.status || 'planning'
  const config = statusConfig[status] || statusConfig.planning

  return (
    <Card variant="interactive" className="h-full overflow-hidden">
      {project.imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground truncate">{project.name}</h3>
            <p className="text-sm text-foreground-muted mt-1">{project.client}</p>
          </div>
          <Badge variant={config.variant} size="sm" dot>
            {config.label}
          </Badge>
        </div>

        <p className="text-sm text-foreground-secondary line-clamp-2 mb-4">
          {project.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-foreground-muted mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {formatDate(project.startDate)}
            {project.endDate && ` - ${formatDate(project.endDate)}`}
          </span>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-1">
            {(project.agents || []).slice(0, 3).map((agent: any, index: number) => (
              <Avatar
                key={agent.id}
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${agent.id}`}
                alt={agent.name}
                size="sm"
                className={index > 0 ? '-ml-2' : ''}
              />
            ))}
            {(project.agents || []).length > 3 && (
              <span className="ml-2 text-xs text-foreground-muted">
                +{(project.agents || []).length - 3}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const { projects, loading, error, refetch } = useProjects()

  // Filter projects by status
  const filteredProjects = useMemo(() => {
    if (statusFilter === 'all') return projects
    return projects.filter((p) => p.status === statusFilter)
  }, [projects, statusFilter])

  const stats = {
    total: projects.length,
    inProgress: projects.filter((p) => p.status === 'in_progress').length,
    completed: projects.filter((p) => p.status === 'completed').length,
    planning: projects.filter((p) => p.status === 'planning').length,
  }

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
            ผลงานของเรา
          </h1>
          <p className="mt-4 text-foreground-secondary max-w-2xl">
            สำเร็จงานมาแล้วหลายโปรเจคทั้ง web application, mobile app และ system integration
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card variant="elevated" className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground mb-1">
              {loading ? '-' : stats.total}
            </div>
            <div className="text-xs text-foreground-muted">ทั้งหมด</div>
          </Card>
          <Card variant="elevated" className="p-4 text-center">
            <div className="text-2xl font-bold text-status-in-progress mb-1">
              {loading ? '-' : stats.inProgress}
            </div>
            <div className="text-xs text-foreground-muted">กำลังดำเนิน</div>
          </Card>
          <Card variant="elevated" className="p-4 text-center">
            <div className="text-2xl font-bold text-status-completed mb-1">
              {loading ? '-' : stats.completed}
            </div>
            <div className="text-xs text-foreground-muted">เสร็จสิ้น</div>
          </Card>
          <Card variant="elevated" className="p-4 text-center">
            <div className="text-2xl font-bold text-status-planning mb-1">
              {loading ? '-' : stats.planning}
            </div>
            <div className="text-xs text-foreground-muted">วางแผน</div>
          </Card>
        </div>

        {/* Status Filter Tabs */}
        <div className="border-b border-border mb-8">
          <div className="flex gap-4 flex-wrap">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                  statusFilter === tab.value
                    ? 'text-foreground border-primary'
                    : 'text-foreground-muted border-transparent hover:text-foreground'
                }`}
              >
                {tab.label}
                {loading ? '' : ` (${tab.value === 'all' ? projects.length : projects.filter((p) => p.status === tab.value).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-foreground-muted">ไม่มีโปรเจคในหมวดนี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}