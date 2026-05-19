import * as React from "react"
import { cn } from "@/lib/utils"

interface Column {
  key: string
  label: string
  sortable?: boolean
}

interface TableProps {
  columns: Column[]
  data: Record<string, any>[]
  onRowClick?: (row: Record<string, any>) => void
  emptyState?: React.ReactNode
}

function Table({ columns, data, onRowClick, emptyState }: TableProps) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>
  }

  return (
    <div className="w-full overflow-auto rounded-lg border border-border bg-background-secondary">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-background-tertiary">
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-4 py-3 text-left text-sm font-medium text-foreground"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                "border-b border-border transition-colors hover:bg-background-tertiary",
                onRowClick && "cursor-pointer"
              )}
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-sm text-foreground-secondary">
                  {row[column.key] as React.ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { Table }