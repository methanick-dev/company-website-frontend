import * as React from "react"
import { cn } from "@/lib/utils"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  status?: 'available' | 'busy' | 'offline' | 'on-leave'
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
}

const statusDotSize = 'w-2.5 h-2.5'

const statusColors = {
  available: 'bg-status-available',
  busy: 'bg-status-busy',
  offline: 'bg-status-offline',
  'on-leave': 'bg-status-on-leave',
}

function Avatar({ className, src, alt, fallback, size = 'md', status, ...props }: AvatarProps, ref: React.Ref<HTMLDivElement>) {
  const [imageError, setImageError] = React.useState(false)
  
  const initials = fallback || alt.slice(0, 2).toUpperCase()

  return (
    <div ref={ref} className={cn("relative inline-flex", className)} {...props}>
      <div
        className={cn(
          "rounded-full overflow-hidden bg-background-tertiary flex items-center justify-center ring-2 ring-primary",
          sizeClasses[size]
        )}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <span className="font-medium text-foreground">{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full ring-2 ring-background-secondary",
            statusDotSize,
            statusColors[status]
          )}
        />
      )}
    </div>
  )
}

export { Avatar }