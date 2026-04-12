"use client"

import { useState, useCallback, useEffect, useMemo, memo } from "react"
import {
  Download,
  Link2,
  Plus,
  Play,
  Pause,
  Trash2,
  FolderOpen,
  ChevronDown,
  Copy,
  CheckCircle2,
  Clock,
  Zap,
  FileVideo,
  FileAudio,
  File,
  AlertCircle,
  X,
  Subtitles,
  Mic,
  Gauge,
  HardDrive,
  Cpu,
  Activity,
  ListVideo,
  Terminal,
  Filter,
  Layers,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  RefreshCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { nexusApi } from "@/lib/api"
import { toast } from "sonner"
import { Search } from "lucide-react"

/* â•â•â• Types â•â•â• */
interface DownloadItem {
  id: string
  url: string
  filename: string
  size: string
  progress: number
  speed: string
  eta: string
  status: "downloading" | "paused" | "completed" | "error" | "queued"
  type: "video" | "audio" | "file"
  autoSubtitle: boolean
  autoDub: boolean
  lipSync: boolean
}

import { useNexus } from "@/hooks/use-nexus"

/* â•â•â• Helpers â•â•â• */
function getFileIcon(type: string) {
  switch (type) {
    case "video": return FileVideo
    case "audio": return FileAudio
    default: return File
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "downloading": return "text-primary"
    case "completed": return "text-emerald-400"
    case "paused": return "text-muted-foreground"
    case "cancelled": return "text-muted-foreground"
    case "error": return "text-destructive"
    case "queued": return "text-muted-foreground"
    default: return "text-foreground"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "downloading": return Zap
    case "completed": return CheckCircle2
    case "paused": return Pause
    case "cancelled": return X
    case "error": return AlertCircle
    case "queued": return Clock
    default: return Download
  }
}

function parseSpeedToMbps(value: string | number | null | undefined): number {
  if (value === null || value === undefined) return 0
  if (typeof value === "number") return Number.isFinite(value) ? value : 0
  const text = String(value).trim()
  if (!text) return 0
  const match = text.match(/([\d.]+)\s*([a-zA-Z/]+)?/)
  if (!match) return 0
  const raw = Number.parseFloat(match[1])
  if (!Number.isFinite(raw)) return 0
  const unit = (match[2] || "").toLowerCase()
  if (unit.includes("kb") || unit.includes("kib")) return raw / 1024
  if (unit.includes("gb") || unit.includes("gib")) return raw * 1024
  if (unit.includes("mb") || unit.includes("mib")) return raw
  if (unit.includes("b/s") || unit === "b") return raw / (1024 * 1024)
  return raw
}

function getPlaylistGroupKey(item: any): string | null {
  const explicit = item?.playlist_group || item?.playlist_id || item?.group_id
  if (explicit) return String(explicit)

  const rawUrl = String(item?.request?.url || item?.url || "").trim()
  if (!rawUrl) return item?.playlist ? `playlist:${item?.id || "unknown"}` : null

  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase()
    const path = parsed.pathname.replace(/\/+$/, "")
    const listId = parsed.searchParams.get("list")
    const bilibiliPage = parsed.searchParams.get("p")
    const playlistFlag = Boolean(item?.request?.playlist ?? item?.playlist)

    if (listId) return `${host}${path}?list=${listId}`
    if (playlistFlag && (bilibiliPage || host.includes("bilibili.com"))) return `${host}${path}`
    if (playlistFlag) return `${host}${path}`
  } catch {
    if (item?.playlist) {
      return `playlist:${rawUrl.split("?")[0] || item?.id || "unknown"}`
    }
  }

  return null
}

function getPlaylistGroupName(items: any[]): string {
  const first = items[0]
  const explicit = String(first?.playlist_title || first?.playlist_name || "").trim()
  if (explicit) return explicit
  const fromUrl = String(first?.request?.url || first?.url || "").trim()
  try {
    const parsed = new URL(fromUrl)
    const path = parsed.pathname.split("/").filter(Boolean)
    return path[path.length - 1] || "Playlist"
  } catch {
    return "Playlist"
  }
}

const TaskCard = memo(function TaskCard({
  item,
  keepAudio,
  onPause,
  onResume,
  onCancel,
  onOpenFile,
  showPulse,
}: {
  item: any
  keepAudio: boolean
  onPause: (id: string) => void
  onResume: (id: string) => void
  onCancel: (id: string) => void
  onOpenFile: (path: string) => void
  showPulse: boolean
}) {
  const cqiValueRaw = item?.report?.summary?.cqi_score ?? item?.cqi_score
  const cqiValue = Number.isFinite(Number(cqiValueRaw)) ? Number(cqiValueRaw) : null
  const releaseReady = Boolean(item?.report?.summary?.release_ready ?? item?.release_ready)
  const cqiTone =
    cqiValue === null
      ? "text-muted-foreground border-border bg-secondary/50"
      : cqiValue >= 90
        ? "text-emerald-300 border-emerald-500/25 bg-emerald-500/10"
        : cqiValue >= 75
          ? "text-amber-300 border-amber-500/25 bg-amber-500/10"
          : "text-rose-300 border-rose-500/25 bg-rose-500/10"
  const StatusIcon = getStatusIcon(item.status)
  const FileIcon = getFileIcon(item.type)
  return (
    <div
      className={cn(
        "rounded-xl border bg-card/70 backdrop-blur-sm p-4 transition-all duration-300 hover:border-primary/20",
        item.status === "downloading" ? "border-primary/10" : "border-border"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg relative",
          item.status === "downloading" ? "bg-primary/10" : "bg-secondary"
        )}>
          <FileIcon className={cn("h-5 w-5", item.status === "downloading" ? "text-primary" : "text-muted-foreground")} />
          {showPulse && item.status === "downloading" && (
            <div className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full animate-pulse" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold tracking-wide text-foreground truncate">{item.filename}</h3>
            {item.autoSubtitle && (
              <span className="shrink-0 rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary border border-primary/20">SUB</span>
            )}
            {item.autoDub && (
              <span className="shrink-0 rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">DUB</span>
            )}
            {keepAudio && item.autoDub && (
              <span className="shrink-0 rounded-md bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 border border-amber-400/30">AUDIO</span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <StatusIcon className={cn("h-3 w-3", getStatusColor(item.status))} />
              <span className={cn("capitalize", getStatusColor(item.status))}>{item.status}</span>
            </span>
            <span className="font-medium text-foreground/80">{item.current_stage || "Queued"}</span>
            {item.pipeline_step && (
              <span className="rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300 border border-blue-500/20">
                {String(item.pipeline_step)} {typeof item.pipeline_percent === "number" ? `${item.pipeline_percent.toFixed(1)}%` : ""}
              </span>
            )}
            {item.bg_mode && item.autoDub && (
              <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 border border-emerald-500/20">
                BGM {String(item.bg_mode)}
              </span>
            )}
            {cqiValue !== null && (
              <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider border", cqiTone)}>
                CQI {cqiValue.toFixed(1)}{releaseReady ? " PASS" : ""}
              </span>
            )}
            <span>{item.size}</span>
            {item.status === "downloading" && (
              <>
                <span className="font-mono text-primary">{item.speed}</span>
                <span className="font-mono text-muted-foreground">{item.eta}</span>
              </>
            )}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Progress
              value={Number(item.progress || 0)}
              className={cn(
                "flex-1 h-2 bg-secondary/60 nexus-progress",
                item.status === "downloading" && "nexus-progress-active"
              )}
            />
            <span className="text-xs font-mono text-primary">{Number(item.progress || 0).toFixed(1)}%</span>
          </div>
          {item.autoDub && item.dubbing_stage && (
            <div className="mt-2 rounded-md border border-cyan-500/25 bg-cyan-500/5 px-2 py-1 text-[10px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold uppercase tracking-wide text-cyan-300">
                  Dub {String(item.dubbing_stage)}
                  {typeof item.dubbing_stage_pct === "number" ? ` ${Number(item.dubbing_stage_pct).toFixed(1)}%` : ""}
                </span>
                <span className="text-cyan-100/80">
                  ETA {typeof item.dubbing_eta_seconds === "number" ? `${Math.max(0, Math.round(item.dubbing_eta_seconds))}s` : "--"}
                </span>
              </div>
              <div className="mt-0.5 truncate text-cyan-100/70">{String(item.dubbing_message || "Checkpoint stream active")}</div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1">
          {item.status === "downloading" ? (
            <Button variant="ghost" size="sm" onClick={() => onPause(item.id)}>
              <Pause className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => onResume(item.id)}>
              <Play className="h-4 w-4" />
            </Button>
          )}
          {item.status === "completed" && item.file && (
            <Button variant="ghost" size="sm" onClick={() => onOpenFile(item.file)}>
              <FolderOpen className="h-4 w-4" />
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => onCancel(item.id)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
})

/* â•â•â• Log Entry Component â•â•â• */
function LogEntry({ entry, index }: { entry: { time: string; level: string; type?: string; stage?: string; msg: string }; index: number }) {
  const isPipeline = entry.msg.startsWith("PIPELINE:")
  const message = isPipeline ? entry.msg.replace(/^PIPELINE:\s*/i, "") : entry.msg
  const entryType = (entry.type || entry.level || "INFO").toUpperCase()
  const stageKey = (entry.stage || "system").toLowerCase().replace(/\s+/g, "-")
  return (
    <div
      className={cn(
        "log-entry flex items-start gap-2 px-3 py-1.5 font-mono text-[11px] leading-relaxed border-l-2 transition-all",
        `log-stage-${stageKey}`,
        entryType === "SUCCESS" && "border-l-emerald-500/60 bg-emerald-500/5",
        entryType === "ERROR" && "border-l-destructive/60 bg-destructive/5",
        entryType === "WARNING" && "border-l-primary/60 bg-primary/5",
        entryType === "PROCESS" && "border-l-blue-500/60 bg-blue-500/5",
        entryType === "INFO" && "border-l-border bg-transparent",
        entryType === "SYSTEM" && "border-l-info/60 bg-info/5",
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <span className="text-muted-foreground/50 shrink-0 w-16">{entry.time}</span>
      <span className="shrink-0 w-28 text-[10px] uppercase tracking-wide text-primary/80">{entry.stage || "System"}</span>
      <span className={cn(
        "shrink-0 w-14 font-semibold",
        entryType === "SUCCESS" && "text-emerald-400",
        entryType === "ERROR" && "text-destructive",
        entryType === "WARNING" && "text-primary",
        entryType === "PROCESS" && "text-blue-400",
        entryType === "INFO" && "text-muted-foreground",
        entryType === "SYSTEM" && "text-info",
      )}>
        [{entryType}]
      </span>
      <span className={cn(
        entryType === "SUCCESS" ? "text-emerald-400/80" :
          entryType === "ERROR" ? "text-destructive/80" :
            entryType === "SYSTEM" ? "text-info/80" :
              entryType === "PROCESS" ? "text-blue-300/80" :
              "text-muted-foreground"
      )}>
        {isPipeline && (
          <span className="mr-2 rounded-sm bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
            PIPELINE
          </span>
        )}
        {message}
      </span>
    </div>
  )
}

/* â•â•â• Stat Card â•â•â• */
function StatCard({ icon: Icon, label, value, sub, accent = false, pulse = false, meterValue }: {
  icon: React.ElementType
  label: string
  value: string
  sub?: string
  accent?: boolean
  pulse?: boolean
  meterValue?: number
}) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border bg-card/70 backdrop-blur-sm p-4 transition-all duration-300 hover:border-primary/20",
      pulse && "nexus-stat-pulse",
      accent ? "border-primary/20" : "border-border",
      meterValue !== undefined && "nexus-speed-meter"
    )}
    style={meterValue !== undefined ? ({ ["--meter-level" as any]: meterValue } as React.CSSProperties) : undefined}
    >
      {accent && <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />}
      {meterValue !== undefined && (
        <div className="nexus-speed-gauge" aria-hidden="true">
          <div className="nexus-speed-arc" />
          <div className="nexus-speed-needle" />
        </div>
      )}
      <div className="relative flex items-center gap-3">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg",
          accent ? "bg-primary/15" : "bg-secondary"
        )}>
          <Icon className={cn("h-4.5 w-4.5", accent ? "text-primary" : "text-muted-foreground")} />
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
          <p className={cn("text-lg font-bold text-foreground font-mono tabular-nums", (pulse || meterValue !== undefined) && "nexus-stat-value")}>{value}</p>
          {sub && <p className="text-[10px] text-muted-foreground/60">{sub}</p>}
        </div>
      </div>
    </div>
  )
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/*              NEXUS HUB PAGE                */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
export function NexusHubPage() {
  const { tasks, stats, systemStatus, systemSummary, uiRecommendation, communitySyncStatus, logs, logsPaused, setLogsPaused, addDownload, pauseTask, resumeTask, cancelTask, openFile, selectFolder, clearLogs, isConnected, refreshSystemStatus, requestUiRecommendation, predictions, telemetry, autonomousStatus, neuralStatus, federatedPeers, sourceBenchmarks, securityStatus, energyMetrics, anomalies, fetchPredictions, fetchTelemetry, fetchAutonomousStatus, toggleAutonomousMode, fetchNeuralStatus, fetchFederatedPeers, fetchSourceBenchmarks, fetchSecurityStatus, fetchEnergyMetrics, fetchAnomalies } = useNexus()
  const [url, setUrl] = useState("")
  const [autoSubtitle, setAutoSubtitle] = useState(true)
  const [autoDub, setAutoDub] = useState(false)
  const [lipSync, setLipSync] = useState(false)
  const [showOptions, setShowOptions] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState("Best Quality")
  const [threadChoice, setThreadChoice] = useState("8")
  const [logFilter, setLogFilter] = useState<string>("all")
  const [outputDir, setOutputDir] = useState("")
  const [dubLang, setDubLang] = useState("en")
  const [urlStatus, setUrlStatus] = useState("")
  const [pulseActive, setPulseActive] = useState(false)
  const [isPasting, setIsPasting] = useState(false)
  const [folderPulse, setFolderPulse] = useState(false)
  const [keepAudio, setKeepAudio] = useState(false)
  const [playlistOn, setPlaylistOn] = useState(false)
  const [dubbingTier, setDubbingTier] = useState("balanced_pro")
  const [bgModePref, setBgModePref] = useState("auto")
  const [showAllLogs, setShowAllLogs] = useState(false)

  const filteredLogs =
    logFilter === "all"
      ? logs
      : logFilter === "PIPELINE"
        ? logs.filter(e => e.msg.startsWith("PIPELINE:"))
        : logs.filter((e: any) => (e.type || e.level) === logFilter)

  const visibleLogs = useMemo(() => {
    return showAllLogs ? filteredLogs : filteredLogs.slice(0, 150)
  }, [filteredLogs, showAllLogs])

  const copyTaskUrl = async (taskUrl: string) => {
    try {
      await navigator.clipboard.writeText(taskUrl || "")
    } catch (err) {
      console.warn("Copy unavailable in this environment:", err)
    }
  }

  useEffect(() => {
    let active = true
    nexusApi.getConfig().then((cfg) => {
      if (!active) return
      setOutputDir(String(cfg?.default_output_dir || "downloads"))
      setDubLang(String(cfg?.default_dub_language || "en"))
      setAutoSubtitle(Boolean(cfg?.auto_subtitle ?? true))
      setAutoDub(Boolean(cfg?.auto_dub ?? false))
      setThreadChoice(String(cfg?.max_threads || 8))
      setKeepAudio(Boolean(cfg?.keep_audio ?? false))
      setPlaylistOn(Boolean(cfg?.playlist_enabled ?? false))
      setDubbingTier(String(cfg?.dubbing_tier || "balanced_pro"))
      setBgModePref(String(cfg?.bg_preservation_mode || "auto"))
    }).catch(() => {
      if (!active) return
      setOutputDir("downloads")
      setDubLang("en")
      setPlaylistOn(false)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    nexusApi.updateConfig({
      default_dub_language: dubLang,
      auto_subtitle: autoSubtitle,
      auto_dub: autoDub,
      playlist_enabled: playlistOn,
      dubbing_tier: dubbingTier,
      bg_preservation_mode: bgModePref,
    }).catch(() => {})
  }, [dubLang, autoSubtitle, autoDub, playlistOn, dubbingTier, bgModePref])

  useEffect(() => {
    const parsed = Number.parseInt(threadChoice, 10)
    if (Number.isFinite(parsed) && parsed > 0) {
      nexusApi.updateConfig({ max_threads: parsed }).catch(() => {})
    }
  }, [threadChoice])

  const triggerPulse = () => {
    setPulseActive(true)
    window.setTimeout(() => setPulseActive(false), 360)
  }

  const extractClipboardUrl = (raw: string): string => {
    const text = String(raw || "").trim()
    if (!text) return ""
    const m = text.match(/https?:\/\/[^\s]+/i)
    return m ? m[0].trim() : text
  }

  const handlePasteAndStart = useCallback(async () => {
    if (isPasting) return
    setIsPasting(true)
    setUrlStatus("")
    try {
      if (navigator.vibrate) {
        navigator.vibrate(10)
      }
      triggerPulse()
      let candidate = extractClipboardUrl(url)
      if (!candidate) {
        try {
          candidate = extractClipboardUrl(await navigator.clipboard.readText())
        } catch (err) {
          console.warn("Clipboard read failed:", err)
          setUrlStatus("Type a URL or allow clipboard access, then retry.")
          return
        }
      }
      if (!candidate) {
        setUrlStatus("Enter or copy a valid URL first.")
        return
      }
      if (!/^https?:\/\//i.test(candidate)) {
        setUrl("")
        setUrlStatus("Invalid URL — must start with http:// or https://")
        return
      }
      try {
        const parsed = new URL(candidate)
        if (!parsed.hostname) {
          setUrl("")
          setUrlStatus("Invalid URL — host missing.")
          return
        }
      } catch {
        setUrl("")
        setUrlStatus("Invalid URL — malformed link.")
        return
      }
      setUrl(candidate)
      try {
        const policyRes = await nexusApi.checkSitePolicy(candidate)
        const p = policyRes?.policy || {}
        void p
      } catch {
        // Keep download flow resilient even if policy check fails.
      }

      const isAudio = selectedFormat.includes("Audio")
      const isVideoOnly = selectedFormat.includes("Video Only")
      const quality =
        selectedFormat.includes("4K") ? "4K" :
          selectedFormat.includes("1080") ? "1080p" :
            selectedFormat.includes("720") ? "720p" :
              "Best"

      try {
        await addDownload(candidate, {
          quality,
          auto_subtitle: autoSubtitle,
          auto_dub: autoDub,
          lip_sync: autoDub ? lipSync : false,
          mode: isVideoOnly ? "Video Only" : isAudio ? "Audio Only" : "Video+Audio",
          target_lang: dubLang,
          output_path: outputDir,
          playlist: playlistOn,
          keep_audio: keepAudio,
        })
        setUrl("")
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Download start failed."
        setUrlStatus(msg)
      }
    } finally {
      setIsPasting(false)
    }
  }, [isPasting, url, selectedFormat, autoSubtitle, autoDub, lipSync, dubLang, outputDir, playlistOn, keepAudio, addDownload])

  const handleSelectFolder = useCallback(async () => {
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
    setFolderPulse(true)
    window.setTimeout(() => setFolderPulse(false), 360)
    const result = await selectFolder(outputDir)
    if (result?.status === "ok" && result.path) {
      setOutputDir(result.path)
      await nexusApi.updateConfig({ default_output_dir: result.path })
    } else if (result?.status === "error") {
      setUrlStatus("Folder picker unavailable in this environment.")
    }
  }, [outputDir, selectFolder])

  const handleAutoSubtitleToggle = (enabled: boolean) => {
    setAutoSubtitle(enabled)
    if (enabled) {
      setAutoDub(false)
      setLipSync(false)
    }
  }

  const handleAutoDubToggle = (enabled: boolean) => {
    setAutoDub(enabled)
    if (enabled) {
      setAutoSubtitle(false)
    } else {
      setLipSync(false)
    }
  }

  const handleLipSyncToggle = (enabled: boolean) => {
    if (!autoDub) {
      setLipSync(false)
      return
    }
    setLipSync(enabled)
  }

  const activeCount = tasks.filter(d => d.status === "downloading").length
  const queuedCount = tasks.filter(d => d.status === "queued").length
  const completedCount = tasks.filter(d => d.status === "completed").length
  const totalSpeed = tasks
    .filter((t: any) => {
      if (t.status !== "downloading") return false
      const stageText = String(t.current_stage || t.stage || "").toLowerCase()
      return !stageText || stageText.includes("download")
    })
    .reduce((acc, t: any) => {
      const raw = typeof t.speed_value === "number" ? t.speed_value : parseSpeedToMbps(t.speed)
      return acc + (Number.isFinite(raw) ? raw : 0)
    }, 0)

  const groupedTaskBlocks = useMemo(() => {
    const groups = new Map<string, any[]>()
    const singles: any[] = []
    for (const task of tasks as any[]) {
      const groupKey = getPlaylistGroupKey(task)
      if (!groupKey) {
        singles.push(task)
        continue
      }
      const bucket = groups.get(groupKey) || []
      bucket.push(task)
      groups.set(groupKey, bucket)
    }

    const orderedGroups = Array.from(groups.values())
      .map((items) => ({
        id: `playlist:${items.map((x) => x.id).join("|")}`,
        name: getPlaylistGroupName(items),
        items: items.sort((a, b) => {
          const ai = Number(a?.playlist_index ?? a?.index ?? 99999)
          const bi = Number(b?.playlist_index ?? b?.index ?? 99999)
          if (Number.isFinite(ai) && Number.isFinite(bi) && ai !== bi) return ai - bi
          return String(a.id || "").localeCompare(String(b.id || ""))
        }),
      }))
      .sort((a, b) => a.name.localeCompare(b.name))

    const standalone = singles.sort((a, b) => String(a.id || "").localeCompare(String(b.id || "")))
    return { orderedGroups, standalone }
  }, [tasks])

  const handlePause = useCallback((id: string) => pauseTask(id), [pauseTask])
  const handleResume = useCallback((id: string) => resumeTask(id), [resumeTask])
  const handleCancel = useCallback((id: string) => cancelTask(id), [cancelTask])
  const handleOpenFile = useCallback((path: string) => openFile(path), [openFile])
  const getTaskRenderKey = useCallback((item: any, index: number) => {
    const baseId = String(item?.id || item?.task_id || item?.url || "task")
    const updatedAt = String(item?.updated_at || item?.created_at || item?.status || "state")
    return `${baseId}:${updatedAt}:${index}`
  }, [])

  const systemReadyCount = systemStatus
    ? Object.entries(systemStatus).filter(([key, value]) => key !== "timestamp" && value === true).length
    : 0
  const systemTotalCount = systemStatus
    ? Object.keys(systemStatus).filter((key) => key !== "timestamp").length
    : 0
  const systemPhaseSummary = systemStatus
    ? [1, 2, 3, 4, 5, 6, 7].map((phase) => `Phase ${phase}: ${systemStatus[`phase_${phase}_complete` as keyof typeof systemStatus] ? "Ready" : "Pending"}`).join(" · ")
    : "Loading..."
  const systemCompletedPhaseCount = systemStatus
    ? [1, 2, 3, 4, 5, 6, 7].filter((phase) => systemStatus[`phase_${phase}_complete` as keyof typeof systemStatus]).length
    : 0
  const overallPipelineCompletion = systemStatus ? Math.round((systemCompletedPhaseCount / 7) * 100) : 0
  const currentPipelinePhase = systemStatus
    ? `Phase ${Math.min(systemCompletedPhaseCount + 1, 7)}: ${systemStatus[`phase_${Math.min(systemCompletedPhaseCount + 1, 7)}_complete` as keyof typeof systemStatus] ? "Finalizing" : "Active"}`
    : "Loading..."

  return (
    <div className="p-6 lg:p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 border border-primary/20">
            <Layers className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-wide text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Main hub for downloads, AI processing, and system monitoring</p>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard icon={Activity} label="Active" value={`${activeCount}`} sub={`${queuedCount} queued`} accent />
        <StatCard icon={CheckCircle2} label="Completed" value={`${completedCount}`} sub="This session" />
        <StatCard
          icon={Gauge}
          label="Total Speed"
          value={`${totalSpeed.toFixed(1)} MB/s`}
          sub={`Link: ${isConnected ? "Fast" : "Offline"}`}
          pulse={totalSpeed > 0}
          meterValue={Math.max(0, Math.min(1, totalSpeed / 50))}
        />
        <StatCard icon={HardDrive} label="Storage" value={`${stats?.disk || 0} GB`} sub="Available" />
      </div>

      {/* Advanced Pipeline Progress */}
      <div className="rounded-3xl border border-cyan-500/10 bg-card/70 p-5 shadow-sm backdrop-blur-sm mb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Pipeline Intelligence</p>
            <h2 className="text-xl font-semibold text-foreground">Advanced Process Progress</h2>
            <p className="mt-2 text-sm text-muted-foreground">Live phase readiness and completion metrics for the main dashboard.</p>
          </div>
          <div className="rounded-2xl bg-slate-950/80 px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Overall completion</p>
            <p className="mt-1 text-2xl font-semibold text-emerald-300">{overallPipelineCompletion}%</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 transition-all duration-500" style={{ width: `${overallPipelineCompletion}%` }} />
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[1, 2, 3, 4, 5, 6, 7].map((phase) => {
            const complete = systemStatus?.[`phase_${phase}_complete` as keyof typeof systemStatus]
            return (
              <div key={phase} className={cn(
                "rounded-2xl border p-3 bg-slate-950/80",
                complete ? "border-emerald-400/20 bg-emerald-500/5" : "border-slate-700/60"
              )}>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Phase {phase}</p>
                <p className="mt-2 text-sm font-semibold text-white">{complete ? "Ready" : phase === systemCompletedPhaseCount + 1 ? "Running" : "Pending"}</p>
              </div>
            )
          })}
        </div>
        <div className="mt-5 rounded-2xl border border-border/60 bg-secondary/50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Current pipeline status</p>
          <p className="mt-2 text-base font-semibold text-foreground">{currentPipelinePhase}</p>
          <p className="mt-1 text-sm text-muted-foreground">{systemPhaseSummary}</p>
        </div>
      </div>

      {/* Integrated System Intelligence */}
      <div className="grid gap-4 mb-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-xl border border-primary/15 bg-card/70 p-4 shadow-sm backdrop-blur-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">System Intelligence</p>
              <h2 className="text-lg font-semibold text-foreground">Full AI integration health</h2>
              <p className="mt-1 text-sm text-muted-foreground">Next-level monitoring for dubbing, subtitles, optimization and community sync.</p>
            </div>
            <Button variant="outline" size="sm" className="h-9" onClick={() => { void refreshSystemStatus(); }}>
              <RefreshCcw className="h-4 w-4 mr-2" /> Refresh
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {systemStatus ? [1, 2, 3, 4, 5, 6, 7].map((phase) => (
              <div key={phase} className="rounded-xl border border-border/70 bg-secondary/70 p-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Phase {phase}</p>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {systemStatus[`phase_${phase}_complete` as keyof typeof systemStatus] ? "Ready" : "Pending"}
                </p>
              </div>
            )) : (
              <div className="rounded-xl border border-border/70 bg-secondary/70 p-3 col-span-2 text-center text-sm text-muted-foreground">Loading system phases...</div>
            )}
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Components ready</p>
              <p className="mt-2 text-xl font-semibold text-foreground">{systemReadyCount}/{systemTotalCount}</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Community peers</p>
              <p className="mt-2 text-xl font-semibold text-foreground">{communitySyncStatus?.peers_registered ?? "--"}</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/70 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Last sync</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{communitySyncStatus?.last_synced ?? "Not synced"}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border/70 bg-secondary/70 p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> System readiness
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-border/70 bg-card/80 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Integration summary</p>
              <p className="mt-2 text-sm text-foreground">{systemSummary?.integration_status ? "Active system intelligence is mounted" : "Waiting for full system response"}</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-card/80 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">UI recommendation</p>
              {uiRecommendation ? (
                <div className="mt-2 space-y-2 text-sm text-foreground">
                  <p className="font-semibold">{uiRecommendation.layout}</p>
                  <p className="text-muted-foreground">Priority: {uiRecommendation.priority}</p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">Use the button below to get a live UI recommendation.</p>
              )}
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={() => { void requestUiRecommendation("guest") }}>
              <Sparkles className="h-4 w-4 mr-2" /> Get UI Recommendation
            </Button>
            <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={() => { void refreshSystemStatus(); }}>
              <MessageSquare className="h-4 w-4 mr-2" /> Refresh advanced state
            </Button>
          </div>
        </div>
      </div>

      {/* URL Input Section */}
      <div className={cn(
        "glow-border rounded-xl border border-border bg-card/70 backdrop-blur-sm p-5 shadow-[0_6px_20px_rgba(0,0,0,0.25)] nexus-url-shell",
        pulseActive && "nexus-url-ignite"
      )}>
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
          Enter URL to Download
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  void handlePasteAndStart()
                }
              }}
              placeholder="Paste or type URL, then click Add"
              className={cn(
                "pl-9 h-11 bg-secondary/80 border-border text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary nexus-url-input",
                pulseActive && "nexus-pulse"
              )}
            />
          </div>
          <Button
            onClick={handlePasteAndStart}
            disabled={isPasting}
            className={cn(
              "h-11 px-6 text-primary-foreground font-semibold relative overflow-hidden nexus-click-feedback nexus-add-button hover:brightness-110",
              pulseActive && "nexus-pulse-button"
            )}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
        {urlStatus && (
          <p className="mt-2 text-xs text-destructive/90 font-medium">{urlStatus}</p>
        )}

        {/* Feature Toggles */}
        <div className="mt-4 flex items-center gap-4 flex-wrap">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown className={cn("h-3 w-3 transition-transform", showOptions && "rotate-180")} />
            Advanced Options
          </button>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-3 flex-wrap">
            <label className={cn(
              "nexus-toggle nexus-click-feedback flex items-center gap-2 cursor-pointer rounded-lg px-3 py-1.5 border transition-all",
              autoSubtitle ? "nexus-toggle-active border-primary/30 bg-primary/5" : "border-border/50 bg-transparent hover:border-border"
            )}>
              <input
                type="checkbox"
                checked={autoSubtitle}
                onChange={(e) => handleAutoSubtitleToggle(e.target.checked)}
                className="sr-only"
              />
              <Subtitles className={cn("h-3.5 w-3.5", autoSubtitle ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium", autoSubtitle ? "text-foreground" : "text-muted-foreground")}>Auto Subtitle</span>
              {autoSubtitle && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
            </label>
            <label className={cn(
              "nexus-toggle nexus-click-feedback flex items-center gap-2 cursor-pointer rounded-lg px-3 py-1.5 border transition-all",
              autoDub ? "nexus-toggle-active border-primary/30 bg-primary/5" : "border-border/50 bg-transparent hover:border-border"
            )}>
              <input
                type="checkbox"
                checked={autoDub}
                onChange={(e) => handleAutoDubToggle(e.target.checked)}
                className="sr-only"
              />
              <Mic className={cn("h-3.5 w-3.5", autoDub ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium", autoDub ? "text-foreground" : "text-muted-foreground")}>Auto Dubbing</span>
              {autoDub && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
            </label>
            <label className={cn(
              "nexus-toggle nexus-click-feedback flex items-center gap-2 cursor-pointer rounded-lg px-3 py-1.5 border transition-all",
              lipSync ? "nexus-toggle-active border-emerald-500/30 bg-emerald-500/5" : "border-border/50 bg-transparent hover:border-border",
              !autoDub && "opacity-50 cursor-not-allowed"
            )}>
              <input
                type="checkbox"
                checked={lipSync}
                onChange={(e) => handleLipSyncToggle(e.target.checked)}
                disabled={!autoDub}
                className="sr-only"
              />
              <Activity className={cn("h-3.5 w-3.5", lipSync ? "text-emerald-400" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium", lipSync ? "text-foreground" : "text-muted-foreground")}>Lip Sync</span>
              {lipSync && <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
            </label>
            <label className={cn(
              "nexus-toggle nexus-click-feedback flex items-center gap-2 cursor-pointer rounded-lg px-3 py-1.5 border transition-all",
              playlistOn ? "nexus-toggle-active border-primary/30 bg-primary/5" : "border-border/50 bg-transparent hover:border-border"
            )}>
              <input
                type="checkbox"
                checked={playlistOn}
                onChange={(e) => setPlaylistOn(e.target.checked)}
                className="sr-only"
              />
              <ListVideo className={cn("h-3.5 w-3.5", playlistOn ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium", playlistOn ? "text-foreground" : "text-muted-foreground")}>Playlist Mode</span>
              {playlistOn && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
            </label>
          </div>
        </div>

        {showOptions && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-6 gap-3 pt-3 border-t border-border/50">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Format</label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary nexus-select"
              >
                <option>Best Quality</option>
                <option>4K MP4</option>
                <option>1080p MP4</option>
                <option>720p MP4</option>
                <option>Audio Only (MP3)</option>
                <option>Audio Only (WAV)</option>
                <option>Video Only</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Threads</label>
              <select
                value={threadChoice}
                onChange={(e) => setThreadChoice(e.target.value)}
                className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary nexus-select"
              >
                <option value="4">4 Threads</option>
                <option value="8">8 Threads (Default)</option>
                <option value="16">16 Threads</option>
                <option value="32">32 Threads</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Dubbing Language</label>
              <select
                value={dubLang}
                onChange={(e) => setDubLang(e.target.value)}
                className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary nexus-select"
              >
                <option value="en">English</option>
                <option value="bn">Bengali</option>
                <option value="hi">Hindi</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="ja">Japanese</option>
                <option value="ko">Korean</option>
                <option value="zh">Chinese</option>
                <option value="de">German</option>
                <option value="ar">Arabic</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Dubbing Tier</label>
              <select
                value={dubbingTier}
                onChange={(e) => setDubbingTier(e.target.value)}
                className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary nexus-select"
              >
                <option value="balanced_pro">Balanced-Pro</option>
                <option value="cinema_max">Cinema-Max</option>
                <option value="fast_light">Fast-Light</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">BGM Mode</label>
              <select
                value={bgModePref}
                onChange={(e) => setBgModePref(e.target.value)}
                className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary nexus-select"
              >
                <option value="auto">Auto</option>
                <option value="demucs">Demucs</option>
                <option value="center_cancel">Center Cancel</option>
                <option value="dub_only">Dub Only</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Save To</label>
              <div className="flex gap-2">
                <Input
                  value={outputDir}
                  readOnly
                  className="h-9 bg-secondary/80 border-border text-foreground text-sm font-mono cursor-not-allowed"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "h-9 shrink-0 border-border text-foreground nexus-click-feedback",
                    folderPulse && "nexus-pulse-button"
                  )}
                  onClick={handleSelectFolder}
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Downloads Queue */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
            Active Downloads
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/15 text-primary">
              {activeCount} active
            </span>
            {queuedCount > 0 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-secondary text-muted-foreground">
                {queuedCount} queued
              </span>
            )}
          </h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs border-border text-foreground hover:bg-secondary"
              onClick={() => tasks.forEach((t: any) => t.status === "paused" && resumeTask(t.id))}
            >
              <Play className="h-3 w-3 mr-1" /> Resume All
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs border-border text-foreground hover:bg-secondary"
              onClick={() => tasks.forEach((t: any) => t.status === "downloading" && pauseTask(t.id))}
            >
              <Pause className="h-3 w-3 mr-1" /> Pause All
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          {groupedTaskBlocks.orderedGroups.map((group) => {
            const groupActive = group.items.filter((x) => x.status === "downloading").length
            const groupProgress = group.items.length
              ? group.items.reduce((acc, x) => acc + Number(x.progress || 0), 0) / group.items.length
              : 0
            return (
              <div key={group.id} className="rounded-xl border border-border/70 bg-card/40">
                <div className="flex items-center justify-between px-3 py-2 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <ListVideo className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold text-foreground truncate max-w-[320px]">{group.name}</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/15 text-primary">
                      {group.items.length} items
                    </span>
                    {groupActive > 0 && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-400">
                        {groupActive} active
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground tabular-nums">{groupProgress.toFixed(1)}%</span>
                </div>
                <div className="space-y-2 p-2">
                  {group.items.map((item: any, index: number) => (
                    <TaskCard
                      key={getTaskRenderKey(item, index)}
                      item={item}
                      keepAudio={keepAudio}
                      onPause={handlePause}
                      onResume={handleResume}
                      onCancel={handleCancel}
                      onOpenFile={handleOpenFile}
                      showPulse={activeCount <= 3}
                    />
                  ))}
                </div>
              </div>
            )
          })}
          {groupedTaskBlocks.standalone.map((item: any, index: number) => (
            <TaskCard
              key={getTaskRenderKey(item, index)}
              item={item}
              keepAudio={keepAudio}
              onPause={handlePause}
              onResume={handleResume}
              onCancel={handleCancel}
              onOpenFile={handleOpenFile}
              showPulse={activeCount <= 3}
            />
          ))}
        </div>
      </div>

      {/* Advanced Intelligence Widgets */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Recommended Content Widget */}
        <div className="rounded-xl border border-primary/15 bg-card/70 p-4 shadow-sm backdrop-blur-sm">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Predictive Intelligence</p>
              <h3 className="text-lg font-semibold text-foreground">Recommended Content</h3>
              <p className="text-sm text-muted-foreground">AI-powered suggestions based on your download patterns</p>
            </div>
            <Button variant="outline" size="sm" className="h-8" onClick={() => void fetchPredictions()}>
              <Sparkles className="h-4 w-4 mr-2" /> Refresh
            </Button>
          </div>
          {predictions?.recommended_content ? (
            <div className="space-y-2">
              {predictions.recommended_content.slice(0, 3).map((item: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border/50">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Content ID: {item.content_id}</p>
                    <p className="text-xs text-muted-foreground">Score: {item.recommendation_score.toFixed(2)}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">
                    <Download className="h-3 w-3 mr-1" /> Add
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-sm text-muted-foreground">
              No recommendations available yet. Download some content to get personalized suggestions.
            </div>
          )}
        </div>

        {/* Real-time Telemetry Widget */}
        <div className="rounded-xl border border-emerald-500/15 bg-card/70 p-4 shadow-sm backdrop-blur-sm">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-400">Adaptive Control</p>
              <h3 className="text-lg font-semibold text-foreground">Real-time Telemetry</h3>
              <p className="text-sm text-muted-foreground">Live download performance and system health metrics</p>
            </div>
            <Button variant="outline" size="sm" className="h-8" onClick={() => void fetchTelemetry()}>
              <Activity className="h-4 w-4 mr-2" /> Update
            </Button>
          </div>
          {telemetry ? (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-secondary/50 p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">CPU Usage</p>
                <p className="text-lg font-semibold text-foreground">{telemetry.cpu_usage || 0}%</p>
              </div>
              <div className="rounded-lg bg-secondary/50 p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Memory</p>
                <p className="text-lg font-semibold text-foreground">{telemetry.memory_usage || 0} MB</p>
              </div>
              <div className="rounded-lg bg-secondary/50 p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Network Speed</p>
                <p className="text-lg font-semibold text-foreground">{telemetry.network_speed || 0} MB/s</p>
              </div>
              <div className="rounded-lg bg-secondary/50 p-3 border border-border/50">
                <p className="text-xs text-muted-foreground">Active Threads</p>
                <p className="text-lg font-semibold text-foreground">{telemetry.active_threads || 0}</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-sm text-muted-foreground">
              Telemetry data loading...
            </div>
          )}
        </div>
      </div>

      {/* Advanced Log Box */}
      <div className="mt-6 glow-border rounded-xl border border-emerald-500/20 bg-card/70 backdrop-blur-sm overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.1)] nexus-log-shell">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-secondary/20 nexus-log-header">
          <div className="flex items-center gap-3">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
              System Log
            </span>
            <div className="flex items-center gap-1 ml-2">
              <div className={cn("h-1.5 w-1.5 rounded-full", logsPaused ? "bg-muted-foreground/60" : "bg-emerald-500 animate-pulse")} />
              <span className={cn("text-[10px] font-medium", logsPaused ? "text-muted-foreground" : "text-emerald-400")}>
                {logsPaused ? "Paused" : "Live"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-secondary/80 border border-border/50 p-0.5">
              {["all", "PIPELINE", "INFO", "PROCESS", "SUCCESS", "WARNING", "ERROR", "SYSTEM"].map((f) => (
                <button
                  key={f}
                  onClick={() => setLogFilter(f)}
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider transition-all",
                    logFilter === f
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[10px] text-muted-foreground hover:text-foreground"
              onClick={() => setLogsPaused(!logsPaused)}
            >
              {logsPaused ? "Resume Live" : "Pause Live"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[10px] text-muted-foreground hover:text-foreground"
              onClick={() => setShowAllLogs(!showAllLogs)}
            >
              {showAllLogs ? "Show Less" : "Show More"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[10px] text-muted-foreground hover:text-foreground"
              onClick={() => {
                clearLogs()
                setLogFilter("all")
              }}
            >
              <Filter className="h-3 w-3 mr-1" />
              Clear
            </Button>
          </div>
        </div>
        <div className="max-h-48 overflow-y-auto">
          {visibleLogs.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground">No log entries match the filter</div>
          ) : (
            visibleLogs.map((entry, i) => (
              <LogEntry key={i} entry={entry} index={i} />
            ))
          )}
        </div>
        <div className="flex items-center justify-between px-4 py-2 border-t border-border/40 bg-secondary/10">
          <span className="text-[10px] text-muted-foreground font-mono">{filteredLogs.length} entries</span>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
              <Cpu className="h-3 w-3" /> CPU: {(stats?.cpu ?? 0).toFixed(1)}%
            </span>
            <span className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
              <HardDrive className="h-3 w-3" /> GPU: {(stats?.gpu_load ?? stats?.gpu?.load ?? 0).toFixed(1)}%
            </span>
            <span className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
              <Activity className="h-3 w-3" /> RAM: {(stats?.memory_used ?? 0).toFixed(1)} GB
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}




