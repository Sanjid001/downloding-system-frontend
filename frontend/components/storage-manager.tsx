"use client"

import { Button } from "@/components/ui/button"

export function StorageManager({ onCleanup }: { onCleanup?: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card/70 p-4 space-y-3">
      <div className="text-sm font-semibold">Storage Manager</div>
      <p className="text-xs text-muted-foreground">Manual cleanup and storage stats.</p>
      <Button onClick={onCleanup}>Run Cleanup</Button>
    </div>
  )
}
