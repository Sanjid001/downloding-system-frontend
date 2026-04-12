"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function BatchUploader({ onAdd }: { onAdd?: (files: FileList) => void }) {
  const [files, setFiles] = useState<FileList | null>(null)

  return (
    <div className="rounded-xl border border-border bg-card/70 p-4 space-y-3">
      <div className="text-sm font-semibold">Batch Upload</div>
      <input type="file" multiple onChange={(e) => setFiles(e.target.files)} />
      <Button onClick={() => files && onAdd?.(files)} disabled={!files || files.length === 0}>Add to Queue</Button>
    </div>
  )
}
