import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
  leftIcon?: React.ElementType
  rightIcon?: React.ElementType
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, leftIcon: LeftIcon, rightIcon: RightIcon, ...props }, ref) => {
    return (
      <div className="relative">
        {LeftIcon && (
          <LeftIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" />
        )}
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-md bg-background-secondary border border-border px-3 py-2 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-destructive focus:ring-destructive",
            LeftIcon && "pl-10",
            RightIcon && "pr-10",
            className
          )}
          ref={ref}
          {...props}
        />
        {RightIcon && (
          <RightIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" />
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }