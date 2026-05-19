import { useState, useEffect } from 'react'
import { approvalsApi } from '@/services/api'
import { Card, CardContent, Badge, Button, Skeleton } from '@/components/ui'
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react'

interface Approval {
  id: string
  title: string
  description?: string
  status: 'pending' | 'approved' | 'rejected'
  type: 'agent' | 'project' | 'expense' | 'leave' | 'other'
  requester: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string
  updatedAt: string
}

const approvalConfig: Record<string, { variant: 'default' | 'status-available' | 'status-busy' | 'status-offline' | 'status-on-leave' | 'status-planning' | 'status-in-progress' | 'status-completed' | 'status-on-hold' | 'status-cancelled'; label: string }> = {
  pending: { variant: 'status-busy', label: 'รอดำเนินการ' },
  approved: { variant: 'status-completed', label: 'อนุมัติแล้ว' },
  rejected: { variant: 'status-cancelled', label: 'ปฏิเสธ' },
}

const typeLabels: Record<string, string> = {
  agent: 'การเพิ่ม Agent',
  project: 'การสร้าง Project',
  expense: 'ค่าใช้จ่าย',
  leave: 'การลา',
  other: 'อื่นๆ',
}

function ApprovalCard({ approval, onApprove, onReject }: { approval: Approval; onApprove?: (id: string) => void; onReject?: (id: string) => void }) {
  const config = approvalConfig[approval.status] || approvalConfig.pending
  const isPending = approval.status === 'pending'

  return (
    <Card variant="default" className="h-full">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate">{approval.title}</h4>
            <p className="text-xs text-foreground-muted mt-1">
              โดย {approval.requester?.name || 'ไม่ทราบ'}
            </p>
          </div>
          <Badge variant={config.variant as any} size="sm">
            {config.label}
          </Badge>
        </div>

        {approval.description && (
          <p className="text-sm text-foreground-secondary line-clamp-2 mb-4">
            {approval.description}
          </p>
        )}

        <div className="flex items-center gap-2 mb-4">
          <Badge variant="default" size="sm">
            {typeLabels[approval.type] || approval.type}
          </Badge>
        </div>

        <div className="text-xs text-foreground-muted mb-4">
          {new Date(approval.createdAt).toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </div>

        {isPending && (onApprove || onReject) && (
          <div className="flex gap-2 pt-4 border-t border-border">
            {onApprove && (
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => onApprove(approval.id)}
              >
                <CheckCircle size={14} />
                อนุมัติ
              </Button>
            )}
            {onReject && (
              <Button
                variant="destructive"
                size="sm"
                className="flex-1"
                onClick={() => onReject(approval.id)}
              >
                <XCircle size={14} />
                ปฏิเสธ
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<Approval[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending')

  const fetchApprovals = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await approvalsApi.getAll()
      const data = response.data.data || response.data.approvals || response.data || []
      setApprovals(Array.isArray(data) ? data : [])
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch approvals')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApprovals()
  }, [])

  const handleApprove = async (id: string) => {
    try {
      await approvalsApi.update(id, { status: 'approved' })
      fetchApprovals()
    } catch (err) {
      console.error('Failed to approve:', err)
    }
  }

  const handleReject = async (id: string) => {
    try {
      await approvalsApi.update(id, { status: 'rejected' })
      fetchApprovals()
    } catch (err) {
      console.error('Failed to reject:', err)
    }
  }

  const filteredApprovals = approvals.filter((a) => a.status === activeTab)

  const stats = {
    total: approvals.length,
    pending: approvals.filter((a) => a.status === 'pending').length,
    approved: approvals.filter((a) => a.status === 'approved').length,
    rejected: approvals.filter((a) => a.status === 'rejected').length,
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
            Approval Dashboard
          </h1>
          <p className="mt-4 text-foreground-secondary">
            จัดการคำขออนุมัติต่างๆ
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-foreground/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="text-foreground" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{loading ? '-' : stats.total}</div>
                <div className="text-xs text-foreground-muted">ทั้งหมด</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-busy/10 rounded-lg flex items-center justify-center">
                <Clock className="text-status-busy" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-busy">{loading ? '-' : stats.pending}</div>
                <div className="text-xs text-foreground-muted">รอดำเนินการ</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-completed/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-status-completed" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-completed">{loading ? '-' : stats.approved}</div>
                <div className="text-xs text-foreground-muted">อนุมัติแล้ว</div>
              </div>
            </div>
          </Card>
          <Card variant="elevated" className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-status-cancelled/10 rounded-lg flex items-center justify-center">
                <XCircle className="text-status-cancelled" size={20} />
              </div>
              <div>
                <div className="text-2xl font-bold text-status-cancelled">{loading ? '-' : stats.rejected}</div>
                <div className="text-xs text-foreground-muted">ปฏิเสธ</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6">
          <div className="flex gap-6">
            {(['pending', 'approved', 'rejected'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab
                    ? 'text-foreground border-primary'
                    : 'text-foreground-muted border-transparent hover:text-foreground'
                }`}
              >
                {tab === 'pending' ? 'รอดำเนินการ' : tab === 'approved' ? 'อนุมัติแล้ว' : 'ปฏิเสธ'}
                ({loading ? '-' : approvals.filter((a) => a.status === tab).length})
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} variant="default" className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <Skeleton variant="text" width="70%" height={20} />
                    <Skeleton variant="rectangular" width={80} height={24} />
                  </div>
                  <Skeleton variant="text" width="100%" height={16} />
                  <Skeleton variant="text" width="60%" height={16} className="mt-2" />
                  <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                    <Skeleton variant="rectangular" width="50%" height={32} />
                    <Skeleton variant="rectangular" width="50%" height={32} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredApprovals.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-foreground-muted">ไม่มีรายการ</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredApprovals.map((approval) => (
              <ApprovalCard
                key={approval.id}
                approval={approval}
                onApprove={activeTab === 'pending' ? handleApprove : undefined}
                onReject={activeTab === 'pending' ? handleReject : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}