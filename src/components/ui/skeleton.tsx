import * as React from "react"
import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
}

function Skeleton({ className, variant = 'text', width, height, ...props }: SkeletonProps) {
  const style: React.CSSProperties = {}
  if (width) style.width = typeof width === 'number' ? `${width}px` : width
  if (height) style.height = typeof height === 'number' ? `${height}px` : height

  return (
    <div
      className={cn(
        "animate-pulse bg-background-tertiary",
        variant === 'text' && "h-4 rounded-sm",
        variant === 'circular' && "rounded-full w-10 h-10",
        variant === 'rectangular' && "rounded-md h-24",
        className
      )}
      style={style}
      {...props}
    />
  )
}

export { Skeleton }