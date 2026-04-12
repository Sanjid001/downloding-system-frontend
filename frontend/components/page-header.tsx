"use client"

import { Settings, type LucideIcon } from "lucide-react"

export function PageHeader({ title, description, icon: Icon }: { title: string; description?: string; icon?: LucideIcon }) {
  const IconComp = Icon || Settings
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-1">
        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 border border-primary/20">
          <IconComp className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-wide text-foreground text-balance">{title}</h1>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          )}
        </div>
      </div>
    </div>
  )
}
