import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-background-tertiary text-foreground",
        "status-available": "bg-status-available/10 text-status-available",
        "status-busy": "bg-status-busy/10 text-status-busy",
        "status-offline": "bg-status-offline/10 text-status-offline",
        "status-on-leave": "bg-status-on-leave/10 text-status-on-leave",
        "status-planning": "bg-status-planning/10 text-status-planning",
        "status-in-progress": "bg-status-in-progress/10 text-status-in-progress",
        "status-completed": "bg-status-completed/10 text-status-completed",
        "status-on-hold": "bg-status-on-hold/10 text-status-on-hold",
        "status-cancelled": "bg-status-cancelled/10 text-status-cancelled",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
}

function Badge({ className, variant, size, dot, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current" />
      )}
      {children}
    </div>
  )
}

export { Badge, badgeVariants }