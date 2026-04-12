"use client"

import { Button } from "@/components/ui/button"

export function QueueManager({ jobs = [], onPause, onResume, onCancel }: { jobs?: any[]; onPause?: () => void; onResume?: () => void; onCancel?: (id: string) => void }) {
  return (
    <div className="rounded-xl border border-border bg-card/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Queue</div>
        <div className="flex gap-2">
          <Button size="sm" onClick={onResume}>Resume</Button>
          <Button size="sm" variant="secondary" onClick={onPause}>Pause</Button>
        </div>
      </div>
      <div className="space-y-2">
        {jobs.length === 0 && <div className="text-xs text-muted-foreground">No jobs queued.</div>}
        {jobs.map((job) => (
          <div key={job.job_id} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
            <div className="text-xs">{job.video_path}</div>
            <Button size="sm" variant="destructive" onClick={() => onCancel?.(job.job_id)}>Cancel</Button>
          </div>
        ))}
      </div>
    </div>
  )
}
