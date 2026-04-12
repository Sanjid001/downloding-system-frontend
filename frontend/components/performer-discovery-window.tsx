"use client"

import { useState, useEffect, useMemo, useRef, useCallback } from "react"
import {
  X, Search, Download, CheckCircle2, ExternalLink,
  Calendar, Eye, Clock, Filter, History, Grid, List,
  CheckSquare, Square, Star, Zap, Trophy, Shield,
  ChevronDown, ChevronRight, Copy, Layers, AlertCircle,
  Play, ScanSearch, Sparkles, BarChart3, ArrowUpDown,
  Globe, TrendingUp, Award, RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { nexusApi } from "@/lib/api"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface VideoCopy {
  id: string
  title: string
  url: string
  thumbnail: string
  duration: number
  upload_date: string
  view_count: number
  extractor: string
  uploader: string
  resolution: number
  quality_hint: string
  quality_score: number
  full_length_flag: string
  source_site: string
  site_bonus: number
  preview_video?: string
  preview_gif?: string
}

interface VideoGroup {
  group_title: string
  group_duration: number
  copies_count: number
  best: VideoCopy
  all_copies: VideoCopy[]
}

interface DiscoveryResult {
  status: string
  performer: string
  original_duration: number
  total_unique_videos: number
  total_copies_found: number
  search_time_seconds: number
  timeline: VideoGroup[]
  videos: VideoCopy[]
  diagnostics: {
    sites_searched: number
    duplicates_collapsed: number
  }
}

interface PerformerDiscoveryWindowProps {
  initialUrl?: string
  onClose: () => void
  onDownloadSelected: (items: VideoCopy[]) => void
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatDuration(sec?: number): string {
  if (!sec || sec <= 0) return "--:--"
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

function formatViews(n?: number): string {
  if (!n) return "0"
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M"
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K"
  return String(n)
}

function formatDate(s?: string): string {
  if (!s || s === "00000000" || s.length < 8) return "N/A"
  return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`
}

function formatYear(s?: string): string {
  if (!s || s === "00000000" || s.length < 4) return "Unknown"
  return s.slice(0, 4)
}

const QUALITY_COLORS: Record<string, string> = {
  "4K": "bg-purple-500 text-white",
  "1080p": "bg-amber-400 text-black",
  "720p": "bg-blue-400 text-black",
  "SD": "bg-neutral-500 text-white",
}

const FULL_LENGTH_COLORS: Record<string, string> = {
  "FULL": "bg-emerald-500 text-white",
  "LONG_CLIP": "bg-yellow-500 text-black",
  "CLIP": "bg-red-500 text-white",
  "UNKNOWN": "bg-neutral-600 text-white",
}

function QualityBadge({ hint }: { hint: string }) {
  return (
    <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-black uppercase", QUALITY_COLORS[hint] || QUALITY_COLORS["SD"])}>
      {hint}
    </span>
  )
}

function LengthBadge({ flag }: { flag: string }) {
  if (!flag || flag === "UNKNOWN") return null
  return (
    <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-black uppercase", FULL_LENGTH_COLORS[flag] || "")}>
      {flag === "FULL" ? "FULL" : flag === "LONG_CLIP" ? "LONG" : "CLIP"}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Video Card (Grid mode)
// ---------------------------------------------------------------------------
function VideoCard({
  group,
  isSelected,
  onToggle,
  onPreviewCopies,
  onDownloadBest,
  onPreviewInner,
  originalDuration,
}: {
  group: VideoGroup
  isSelected: boolean
  onToggle: () => void
  onPreviewCopies: () => void
  onDownloadBest: () => void
  onPreviewInner: (url: string) => void
  originalDuration: number
}) {
  const best = group.best
  const [imgErr, setImgErr] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (showPreview && videoRef.current) {
      videoRef.current.play().catch(() => {})
    } else if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [showPreview])

  return (
    <div
      onClick={onToggle}
      className={cn(
        "group relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-200 bg-black/40",
        isSelected
          ? "border-amber-400/60 shadow-[0_0_20px_rgba(251,191,36,0.12)] ring-1 ring-amber-400/30"
          : "border-white/5 hover:border-white/15 hover:bg-black/60"
      )}
    >
      <div 
        className="relative aspect-video overflow-hidden bg-neutral-900"
        onMouseEnter={() => best.preview_video && setShowPreview(true)}
        onMouseLeave={() => setShowPreview(false)}
      >
        {!imgErr ? (
          <>
            <img
              src={best.thumbnail || ""}
              alt={best.title}
              referrerPolicy="no-referrer"
              className={cn(
                "w-full h-full object-cover transition-all duration-500 group-hover:scale-105",
                showPreview ? "opacity-0 scale-110" : "opacity-100"
              )}
              onError={() => setImgErr(true)}
            />
            {showPreview && best.preview_video && (
              <video
                ref={videoRef}
                src={best.preview_video}
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in-95 duration-300"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-neutral-900">
            <Play className="h-8 w-8 text-neutral-700" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

        {/* Top badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <QualityBadge hint={best.quality_hint} />
          <LengthBadge flag={best.full_length_flag} />
        </div>

        {/* Selection indicator */}
        <div className="absolute top-2 right-2">
          {isSelected ? (
            <div className="h-6 w-6 rounded-full bg-amber-400 flex items-center justify-center shadow-lg">
              <CheckCircle2 className="h-4 w-4 text-black" />
            </div>
          ) : (
            <div className="h-6 w-6 rounded-full border-2 border-white/30 bg-black/30 group-hover:border-white/60 transition-colors" />
          )}
        </div>

        {/* Duration bottom right */}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-white flex items-center gap-1">
          <Clock className="h-2.5 w-2.5" />
          {formatDuration(best.duration)}
        </div>

        {/* Site badge bottom left */}
        <div className="absolute bottom-2 left-2 max-w-[60%]">
          <span className="px-1.5 py-0.5 rounded bg-blue-600/80 text-[8px] font-black uppercase text-white truncate block">
            {best.source_site || best.extractor}
          </span>
        </div>

        {/* Copies count */}
        {group.copies_count > 1 && (
          <div
            className="absolute top-8 right-2 px-1.5 py-0.5 rounded bg-violet-600/90 text-[9px] font-black text-white cursor-pointer hover:bg-violet-500 transition-colors"
            onClick={(e) => { e.stopPropagation(); onPreviewCopies() }}
            title="View all quality copies"
          >
            <Layers className="h-2.5 w-2.5 inline mr-0.5" />
            {group.copies_count} copies
          </div>
        )}

        {/* Hover overlay actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-md border-white/20 hover:bg-white/40"
            onClick={(e) => { 
                e.stopPropagation(); 
                if (best.preview_video || best.url.includes("mp4")) {
                    onPreviewInner(best.preview_video || best.url);
                } else {
                    window.open(best.url, "_blank");
                }
            }}
            title="Preview inside app"
          >
            <Play className="h-4 w-4 text-white" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-emerald-500/80 backdrop-blur-md border-emerald-400/20 hover:bg-emerald-400"
            onClick={(e) => { e.stopPropagation(); onDownloadBest() }}
            title="Download best quality"
          >
            <Download className="h-4 w-4 text-white" />
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 space-y-1.5">
        <h4 className="text-[11px] font-bold line-clamp-2 leading-tight group-hover:text-amber-300 transition-colors min-h-[28px]">
          {best.title}
        </h4>
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-0.5">
              <Eye className="h-2.5 w-2.5" />
              {formatViews(best.view_count)}
            </span>
            {best.quality_score > 0 && (
              <span className="flex items-center gap-0.5 text-amber-400/70">
                <Zap className="h-2.5 w-2.5" />
                {best.quality_score}
              </span>
            )}
          </div>
          <span className="flex items-center gap-0.5">
            <Calendar className="h-2.5 w-2.5" />
            {formatDate(best.upload_date)}
          </span>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Copies Panel - shows all quality versions of one video
// ---------------------------------------------------------------------------
function CopiesPanel({ group, onClose, onDownload }: {
  group: VideoGroup
  onClose: () => void
  onDownload: (copy: VideoCopy) => void
}) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/40">
          <div>
            <h3 className="font-bold text-sm line-clamp-1">{group.group_title}</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5">{group.copies_count} copies found across sites</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="p-4 space-y-2 max-h-[70vh] overflow-y-auto">
          {group.all_copies.map((copy, idx) => (
            <div key={idx} className={cn(
              "flex items-center gap-3 p-3 rounded-xl border bg-black/30 hover:bg-black/50 transition-colors",
              idx === 0 ? "border-amber-400/40" : "border-white/5"
            )}>
              {idx === 0 && (
                <div className="shrink-0">
                  <Trophy className="h-4 w-4 text-amber-400" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <QualityBadge hint={copy.quality_hint} />
                  <LengthBadge flag={copy.full_length_flag} />
                  <span className="text-[9px] font-black text-blue-400 uppercase">{copy.source_site}</span>
                  {copy.quality_score > 0 && (
                    <span className="text-[9px] text-amber-400/70 font-bold">Score: {copy.quality_score}</span>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 truncate">{copy.url}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                  <span><Clock className="h-2.5 w-2.5 inline mr-0.5" />{formatDuration(copy.duration)}</span>
                  {copy.resolution > 0 && <span>{copy.resolution}p</span>}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Button size="sm" variant="ghost"
                  className="h-7 px-2 text-[10px]"
                  onClick={() => window.open(copy.url, "_blank")}>
                  <ExternalLink className="h-3 w-3" />
                </Button>
                <Button size="sm"
                  className="h-7 px-2 text-[10px] bg-emerald-600 hover:bg-emerald-500 text-white"
                  onClick={() => { onDownload(copy); onClose() }}>
                  <Download className="h-3 w-3 mr-1" />
                  DL
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Year Group Header for timeline
// ---------------------------------------------------------------------------
function YearDivider({ year, count }: { year: string; count: number }) {
  return (
    <div className="flex items-center gap-3 py-2 mb-2">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
      <div className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
        <span className="text-xs font-black text-amber-400">{year}</span>
        <span className="text-[10px] text-muted-foreground ml-2">{count} videos</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-400/30 to-transparent" />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export function PerformerDiscoveryWindow({ initialUrl = "", onClose, onDownloadSelected }: PerformerDiscoveryWindowProps) {
  const unavailableMessage = "Discovery is unavailable in this build."
  const [url, setUrl] = useState(initialUrl)
  const [loading, setLoading] = useState(false)
  const [loadingStage, setLoadingStage] = useState("")
  const [data, setData] = useState<DiscoveryResult | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<"grid" | "list" | "timeline">("timeline")
  const [sortBy, setSortBy] = useState<"date_asc" | "date_desc" | "quality" | "duration">("date_asc")
  const [filterQuality, setFilterQuality] = useState<string>("all")
  const [filterLength, setFilterLength] = useState<string>("all")
  const [showCopiesFor, setShowCopiesFor] = useState<VideoGroup | null>(null)
  const [internalPreviewUrl, setInternalPreviewUrl] = useState<string | null>(null)
  const [searchFilter, setSearchFilter] = useState("")

  const handleSearch = useCallback(async () => {
    if (!url.trim()) return
    setLoading(true)
    setData(null)
    setSelectedIds(new Set())
    setLoadingStage("Feature unavailable")

    try {
      toast.error(unavailableMessage)
    } catch (err: any) {
      toast.error(err.message || unavailableMessage)
    } finally {
      setLoading(false)
      setLoadingStage("")
    }
  }, [url, unavailableMessage])

  useEffect(() => {
    if (initialUrl) handleSearch()
  }, [initialUrl])

  // Sort + filter
  const displayGroups = useMemo(() => {
    if (!data?.timeline) return []
    let groups = [...data.timeline]

    // Filter by title search
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase()
      groups = groups.filter(g => (g.group_title || "").toLowerCase().includes(q))
    }

    // Filter by quality
    if (filterQuality !== "all") {
      groups = groups.filter(g => g.best.quality_hint === filterQuality)
    }

    // Filter by length
    if (filterLength !== "all") {
      groups = groups.filter(g => g.best.full_length_flag === filterLength)
    }

    // Sort
    switch (sortBy) {
      case "date_asc":
        groups.sort((a, b) => (a.best.upload_date || "00000000").localeCompare(b.best.upload_date || "00000000"))
        break
      case "date_desc":
        groups.sort((a, b) => (b.best.upload_date || "00000000").localeCompare(a.best.upload_date || "00000000"))
        break
      case "quality":
        groups.sort((a, b) => b.best.quality_score - a.best.quality_score)
        break
      case "duration":
        groups.sort((a, b) => b.group_duration - a.group_duration)
        break
    }

    return groups
  }, [data, sortBy, filterQuality, filterLength, searchFilter])

  // Group by year for timeline
  const groupsByYear = useMemo(() => {
    const byYear: Record<string, VideoGroup[]> = {}
    displayGroups.forEach(g => {
      const year = formatYear(g.best.upload_date)
      if (!byYear[year]) byYear[year] = []
      byYear[year].push(g)
    })
    return Object.entries(byYear).sort(([a], [b]) => a.localeCompare(b))
  }, [displayGroups])

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedIds(next)
  }

  const selectAll = () => {
    if (selectedIds.size === displayGroups.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(displayGroups.map(g => g.best.id)))
    }
  }

  const handleBatchDownload = () => {
    const selected = displayGroups
      .filter(g => selectedIds.has(g.best.id))
      .map(g => g.best)
    if (!selected.length) return
    onDownloadSelected(selected)
    toast.success(`Queued ${selected.length} HQ downloads`)
  }

  const handleDownloadOne = (copy: VideoCopy) => {
    onDownloadSelected([copy])
    toast.success(`Queued: ${copy.title.slice(0, 40)}...`)
  }

  const handleHQDownload = async (group: VideoGroup) => {
    try {
      toast.error(`${unavailableMessage} ${group.group_title.slice(0, 40)}...`)
    } catch (err: any) {
      toast.error(err.message || unavailableMessage)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-7xl h-[94vh] bg-neutral-950 border border-white/8 rounded-3xl overflow-hidden shadow-2xl flex flex-col">

        {/* ---- HEADER ---- */}
        <div className="shrink-0 px-6 py-4 border-b border-white/5 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-violet-500/20 border border-amber-400/20 flex items-center justify-center">
              <ScanSearch className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">
                {data ? (
                  <span className="text-amber-300">{data.performer}</span>
                ) : "Neural Discovery V3"}
                {data && <span className="text-neutral-500 font-normal"> — Filmography</span>}
              </h2>
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                {data
                  ? `${data.total_unique_videos} unique videos · ${data.total_copies_found} total copies · ${data.search_time_seconds}s scan`
                  : "150+ Site Deep Scan · PornHoarder + sxyprn Priority"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {data && (
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground mr-4">
                <span className="flex items-center gap-1 text-emerald-400">
                  <Shield className="h-3 w-3" />
                  {data.diagnostics?.duplicates_collapsed || 0} dupes removed
                </span>
                <span className="flex items-center gap-1 text-blue-400">
                  <Globe className="h-3 w-3" />
                  150+ sites
                </span>
              </div>
            )}
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full h-8 w-8 hover:bg-white/5">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* ---- SEARCH BAR ---- */}
        <div className="shrink-0 px-6 py-3 border-b border-white/5 bg-neutral-950/80 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Paste any video URL to discover performer filmography (any site works)..."
                className="pl-9 h-10 bg-black/30 border-white/8 text-sm placeholder:text-muted-foreground/60 focus-visible:ring-amber-400/30"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={loading}
              className="h-10 px-5 bg-amber-500 hover:bg-amber-400 text-black font-black shrink-0"
            >
              {loading ? (
                <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Scanning...</>
              ) : (
                <><Sparkles className="h-4 w-4 mr-2" />Discover</>
              )}
            </Button>
          </div>

          {/* Filter Row */}
          {data && (
            <div className="flex items-center gap-2 flex-wrap">
              {/* Title search */}
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                <input
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter titles..."
                  className="h-7 pl-6 pr-3 rounded-md bg-black/40 border border-white/8 text-[11px] outline-none focus:border-amber-400/40 w-36"
                />
              </div>

              <div className="h-5 w-px bg-white/8" />

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="h-7 px-2 rounded-md bg-black/40 border border-white/8 text-[11px] font-bold outline-none cursor-pointer"
              >
                <option value="date_asc">Oldest First (Timeline)</option>
                <option value="date_desc">Newest First</option>
                <option value="quality">Best Quality</option>
                <option value="duration">Longest First</option>
              </select>

              {/* Quality filter */}
              <select
                value={filterQuality}
                onChange={(e) => setFilterQuality(e.target.value)}
                className="h-7 px-2 rounded-md bg-black/40 border border-white/8 text-[11px] font-bold outline-none cursor-pointer"
              >
                <option value="all">All Quality</option>
                <option value="4K">4K Only</option>
                <option value="1080p">1080p+</option>
                <option value="720p">720p+</option>
                <option value="SD">SD</option>
              </select>

              {/* Length filter */}
              <select
                value={filterLength}
                onChange={(e) => setFilterLength(e.target.value)}
                className="h-7 px-2 rounded-md bg-black/40 border border-white/8 text-[11px] font-bold outline-none cursor-pointer"
              >
                <option value="all">All Lengths</option>
                <option value="FULL">Full Videos Only</option>
                <option value="LONG_CLIP">Long Clips</option>
                <option value="CLIP">Clips</option>
              </select>

              <div className="h-5 w-px bg-white/8" />

              {/* View mode */}
              <div className="flex items-center gap-1 bg-black/40 border border-white/8 rounded-lg p-0.5">
                {[
                  { mode: "timeline", icon: <TrendingUp className="h-3 w-3" />, label: "Timeline" },
                  { mode: "grid", icon: <Grid className="h-3 w-3" />, label: "Grid" },
                  { mode: "list", icon: <List className="h-3 w-3" />, label: "List" },
                ].map(({ mode, icon, label }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode as any)}
                    className={cn(
                      "h-6 px-2 rounded text-[10px] font-bold flex items-center gap-1 transition-colors",
                      viewMode === mode ? "bg-amber-500 text-black" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {icon}{label}
                  </button>
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">
                  <span className="text-foreground font-bold">{displayGroups.length}</span> shown
                  {selectedIds.size > 0 && (
                    <span className="text-amber-400 font-bold ml-2">({selectedIds.size} selected)</span>
                  )}
                </span>
                <Button variant="ghost" size="sm" onClick={selectAll}
                  className="h-7 text-[10px] font-bold text-muted-foreground hover:text-foreground px-2">
                  {selectedIds.size === displayGroups.length ? "Deselect All" : "Select All"}
                </Button>
                <Button
                  disabled={selectedIds.size === 0}
                  onClick={handleBatchDownload}
                  className="h-7 px-3 text-[10px] font-black bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  <Download className="h-3 w-3 mr-1" />
                  DL Selected ({selectedIds.size})
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* ---- CONTENT AREA ---- */}
        <div className="flex-1 overflow-y-auto">

          {/* Empty state */}
          {!data && !loading && (
            <div className="h-full flex flex-col items-center justify-center opacity-25 py-20 gap-4">
              <ScanSearch className="h-20 w-20" />
              <div className="text-center">
                <p className="font-black uppercase tracking-[0.3em] text-lg">Initialize Scan</p>
                <p className="text-sm mt-2 max-w-lg text-center">
                  Paste any video URL. The neural engine extracts the performer, then scans
                  PornHoarder, sxyprn, and 150+ sites for their complete filmography.
                </p>
              </div>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="h-full flex flex-col items-center justify-center py-20 gap-6">
              <div className="relative h-24 w-24">
                <div className="absolute inset-0 rounded-full border-4 border-amber-400/10" />
                <div className="absolute inset-0 rounded-full border-4 border-t-amber-400 border-r-amber-400/30 animate-spin" />
                <div className="absolute inset-[6px] rounded-full border-2 border-violet-400/20 border-t-violet-400/60 animate-spin" style={{ animationDuration: "1.5s", animationDirection: "reverse" }} />
                <ScanSearch className="absolute inset-0 m-auto h-8 w-8 text-amber-400/60 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="font-black uppercase tracking-widest text-amber-400 text-base animate-pulse">
                  Neural Scan Active
                </p>
                <p className="text-xs mt-2 text-muted-foreground max-w-md">
                  {loadingStage}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[10px] text-muted-foreground/60 max-w-sm">
                  {["PornHoarder", "sxyprn", "PornHub", "XVideos", "xHamster", "XNXX", "150+ sites..."].map(s => (
                    <span key={s} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/5">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {data && displayGroups.length === 0 && !loading && (
            <div className="h-full flex flex-col items-center justify-center opacity-30 py-20 gap-4">
              <AlertCircle className="h-16 w-16" />
              <p className="font-bold">No videos match current filters</p>
            </div>
          )}

          {data && displayGroups.length > 0 && (
            <div className="p-6">

              {/* TIMELINE VIEW */}
              {viewMode === "timeline" && (
                <div className="space-y-6">
                  {groupsByYear.map(([year, groups]) => (
                    <div key={year}>
                      <YearDivider year={year} count={groups.length} />
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {groups.map((group) => (
                          <VideoCard
                            key={group.best.id}
                            group={group}
                            isSelected={selectedIds.has(group.best.id)}
                            onToggle={() => toggleSelect(group.best.id)}
                            onPreviewCopies={() => setShowCopiesFor(group)}
                            onPreviewInner={(url) => setInternalPreviewUrl(url)}
                            onDownloadBest={() => handleHQDownload(group)}
                            originalDuration={data.original_duration}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* GRID VIEW */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 pb-10">
                  {displayGroups.map((group) => (
                    <VideoCard
                      key={group.best.id}
                      group={group}
                      isSelected={selectedIds.has(group.best.id)}
                      onToggle={() => toggleSelect(group.best.id)}
                      onPreviewCopies={() => setShowCopiesFor(group)}
                      onPreviewInner={(url) => setInternalPreviewUrl(url)}
                      onDownloadBest={() => handleHQDownload(group)}
                      originalDuration={data.original_duration}
                    />
                  ))}
                </div>
              )}

              {/* LIST VIEW */}
              {viewMode === "list" && (
                <div className="space-y-1.5 pb-10">
                  {displayGroups.map((group, idx) => {
                    const best = group.best
                    const isSelected = selectedIds.has(best.id)
                    return (
                      <div
                        key={best.id}
                        onClick={() => toggleSelect(best.id)}
                        className={cn(
                          "group flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all",
                          isSelected
                            ? "border-amber-400/40 bg-amber-400/5"
                            : "border-white/5 bg-black/30 hover:border-white/10 hover:bg-black/50"
                        )}
                      >
                        {/* Index */}
                        <span className="text-[10px] font-mono text-muted-foreground/40 w-6 shrink-0 text-right">
                          {idx + 1}
                        </span>

                        {/* Thumbnail */}
                        <div className="relative h-12 w-20 shrink-0 rounded-lg overflow-hidden bg-neutral-900">
                          <img 
                            src={best.thumbnail || ""} 
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover" 
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }} 
                          />
                          <div className="absolute bottom-0.5 right-0.5 px-1 py-0.5 bg-black/80 text-[8px] font-bold rounded">
                            {formatDuration(best.duration)}
                          </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[12px] font-bold truncate group-hover:text-amber-300 transition-colors">
                            {best.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <QualityBadge hint={best.quality_hint} />
                            <LengthBadge flag={best.full_length_flag} />
                            <span className="text-[9px] font-black text-blue-400 uppercase">
                              {best.source_site || best.extractor}
                            </span>
                            {group.copies_count > 1 && (
                              <button
                                onClick={(e) => { e.stopPropagation(); setShowCopiesFor(group) }}
                                className="text-[9px] font-black text-violet-400 bg-violet-400/10 px-1.5 py-0.5 rounded hover:bg-violet-400/20"
                              >
                                <Layers className="h-2.5 w-2.5 inline mr-0.5" />
                                {group.copies_count} copies
                              </button>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                            <span><Eye className="h-2.5 w-2.5 inline mr-0.5" />{formatViews(best.view_count)}</span>
                            <span><Calendar className="h-2.5 w-2.5 inline mr-0.5" />{formatDate(best.upload_date)}</span>
                            {best.quality_score > 0 && (
                              <span className="text-amber-400/70"><Zap className="h-2.5 w-2.5 inline mr-0.5" />{best.quality_score}</span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0 rounded-lg"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                if (best.preview_video || best.url.includes("mp4")) {
                                    setInternalPreviewUrl(best.preview_video || best.url);
                                } else {
                                    window.open(best.url, "_blank");
                                }
                            }}>
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button size="sm"
                            className="h-7 px-2 text-[10px] bg-emerald-600 hover:bg-emerald-500 text-white"
                            onClick={(e) => { e.stopPropagation(); handleHQDownload(group) }}>
                            <Download className="h-3 w-3 mr-1" />HQ
                          </Button>
                          {isSelected ? (
                            <CheckSquare className="h-4 w-4 text-amber-400 shrink-0" />
                          ) : (
                            <Square className="h-4 w-4 text-muted-foreground/30 shrink-0" />
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ---- FOOTER ---- */}
        {data && (
          <div className="shrink-0 px-6 py-3 border-t border-white/5 bg-black/50 flex items-center justify-between">
            <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1.5 text-amber-400">
                <Sparkles className="h-3 w-3" />
                <span className="font-bold uppercase tracking-widest">Cygnova V3 Active</span>
              </span>
              <span>{data.total_copies_found} raw copies → {data.total_unique_videos} unique</span>
              <span>{data.diagnostics?.duplicates_collapsed || 0} duplicates collapsed</span>
              <span>Scanned in {data.search_time_seconds}s</span>
            </div>
            <Button
              disabled={selectedIds.size === 0}
              onClick={handleBatchDownload}
              className="h-8 px-4 text-[11px] font-black bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              <Download className="h-3.5 w-3.5 mr-1.5" />
              Download {selectedIds.size} Selected
            </Button>
          </div>
        )}
      </div>

      {/* Copies panel modal */}
      {showCopiesFor && (
        <CopiesPanel
          group={showCopiesFor}
          onClose={() => setShowCopiesFor(null)}
          onDownload={handleDownloadOne}
        />
      )}
      {/* Internal Preview Modal */}
      {internalPreviewUrl && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
              <video 
                src={internalPreviewUrl} 
                controls 
                autoPlay 
                className="w-full h-full"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setInternalPreviewUrl(null)}
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/10"
              >
                <X className="h-5 w-5" />
              </Button>
           </div>
        </div>
      )}
    </div>
  )
}
