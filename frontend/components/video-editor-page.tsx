"use client"

import { useState, type ReactNode } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { nexusApi } from "@/lib/api"
import { Scissors, Layers, FolderOpen, type LucideIcon } from "lucide-react"

function SectionCard({
  title,
  icon: Icon,
  description,
  children,
}: {
  title: string
  icon: LucideIcon
  description?: string
  children: ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card/70 backdrop-blur-md overflow-hidden">
      <div className="px-6 py-4 border-b border-border/60 flex items-center gap-3">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="px-6 py-5 space-y-4">{children}</div>
    </div>
  )
}

export function VideoEditorPage() {
  const [trimInput, setTrimInput] = useState("")
  const [trimStart, setTrimStart] = useState("0")
  const [trimEnd, setTrimEnd] = useState("")
  const [trimOutput, setTrimOutput] = useState("")
  const [trimBusy, setTrimBusy] = useState(false)
  const [trimStatus, setTrimStatus] = useState("")

  const [mergeInputs, setMergeInputs] = useState("")
  const [mergeOutput, setMergeOutput] = useState("")
  const [mergeBusy, setMergeBusy] = useState(false)
  const [mergeStatus, setMergeStatus] = useState("")

  const addMergeInput = async () => {
    try {
      const res = await nexusApi.selectFile("downloads")
      const picked = String((res as any)?.path || (res as any)?.file_path || "")
      if (!picked) return
      const current = mergeInputs.split(/\r?\n/).filter((x) => x.trim())
      current.push(picked)
      setMergeInputs(current.join("\n"))
    } catch {
      // noop
    }
  }

  const runTrim = async () => {
    if (!trimInput || !trimEnd) {
      setTrimStatus("Provide input path and end time")
      return
    }
    setTrimBusy(true)
    setTrimStatus("")
    try {
      const res = await nexusApi.trimVideo({
        input_path: trimInput,
        start_sec: Number(trimStart || 0),
        end_sec: Number(trimEnd || 0),
        output_path: trimOutput || undefined,
      })
      setTrimStatus(`Trim complete: ${String((res as any)?.output_path || "")}`)
    } catch (err: any) {
      setTrimStatus(String(err?.message || "Trim failed"))
    } finally {
      setTrimBusy(false)
    }
  }

  const runMerge = async () => {
    const inputs = mergeInputs
      .split(/\r?\n/)
      .map((x) => x.trim())
      .filter(Boolean)
    if (inputs.length < 2) {
      setMergeStatus("Add at least two videos")
      return
    }
    setMergeBusy(true)
    setMergeStatus("")
    try {
      const res = await nexusApi.mergeVideos({
        inputs,
        output_path: mergeOutput || undefined,
      })
      setMergeStatus(`Merge complete: ${String((res as any)?.output_path || "")}`)
    } catch (err: any) {
      setMergeStatus(String(err?.message || "Merge failed"))
    } finally {
      setMergeBusy(false)
    }
  }

  const pickTrimInput = async () => {
    try {
      const res = await nexusApi.selectFile("downloads")
      const picked = String((res as any)?.path || (res as any)?.file_path || "")
      if (picked) setTrimInput(picked)
    } catch {
      // noop
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-[960px]">
      <PageHeader title="Video Editor" description="Trim, cut, and merge videos with lightweight tools." />

      <div className="space-y-4">
        <SectionCard
          title="Trim or Cut"
          icon={Scissors}
          description="Create a clean clip using start and end times (seconds)."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Input Path</label>
              <div className="flex items-center gap-2">
                <Input value={trimInput} onChange={(e) => setTrimInput(e.target.value)} placeholder="C:\\path\\video.mp4" />
                <Button variant="secondary" size="sm" onClick={pickTrimInput}>
                  <FolderOpen className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Output Path (Optional)</label>
              <Input value={trimOutput} onChange={(e) => setTrimOutput(e.target.value)} placeholder="downloads\\clip.mp4" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Start (sec)</label>
              <Input value={trimStart} onChange={(e) => setTrimStart(e.target.value)} placeholder="0" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">End (sec)</label>
              <Input value={trimEnd} onChange={(e) => setTrimEnd(e.target.value)} placeholder="12.5" />
            </div>
            <div className="flex items-end">
              <Button className="w-full" onClick={runTrim} disabled={trimBusy}>
                {trimBusy ? "Trimming..." : "Trim Video"}
              </Button>
            </div>
          </div>
          {trimStatus && (
            <div className={cn("text-xs", trimStatus.includes("complete") ? "text-emerald-400" : "text-muted-foreground")}>{trimStatus}</div>
          )}
        </SectionCard>

        <SectionCard
          title="Merge"
          icon={Layers}
          description="Join multiple clips in order. One input per line."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Input List</label>
              <Textarea
                value={mergeInputs}
                onChange={(e) => setMergeInputs(e.target.value)}
                placeholder="C:\\path\\clip1.mp4\nC:\\path\\clip2.mp4"
                className="min-h-[120px]"
              />
              <Button variant="secondary" size="sm" onClick={addMergeInput}>
                <FolderOpen className="h-4 w-4" />
                Add Clip
              </Button>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Output Path (Optional)</label>
              <Input value={mergeOutput} onChange={(e) => setMergeOutput(e.target.value)} placeholder="downloads\\merged.mp4" />
              <Button className="w-full mt-4" onClick={runMerge} disabled={mergeBusy}>
                {mergeBusy ? "Merging..." : "Merge Videos"}
              </Button>
            </div>
          </div>
          {mergeStatus && (
            <div className={cn("text-xs", mergeStatus.includes("complete") ? "text-emerald-400" : "text-muted-foreground")}>{mergeStatus}</div>
          )}
        </SectionCard>
      </div>
    </div>
  )
}
