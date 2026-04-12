"use client"

import { useState, useCallback, useEffect, useMemo } from "react"
import {
  Download,
  Link2,
  Plus,
  Play,
  Pause,
  Trash2,
  FolderOpen,
  CheckCircle2,
  Clock,
  Zap,
  FileVideo,
  FileAudio,
  File,
  X,
  AlertCircle,
  Settings2,
  ListVideo,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"
import { nexusApi, type BatchInspectItem, type BatchInspectSummary } from "@/lib/api"

// Redundant mock data removed

function getFileIcon(type: string) {
  switch (type) {
    case "video":
      return FileVideo
    case "audio":
      return FileAudio
    default:
      return File
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "downloading":
      return "text-primary"
    case "completed":
      return "text-emerald-400"
    case "paused":
      return "text-muted-foreground"
    case "cancelled":
      return "text-muted-foreground"
    case "error":
      return "text-destructive"
    case "queued":
      return "text-muted-foreground"
    default:
      return "text-foreground"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "downloading":
      return Zap
    case "completed":
      return CheckCircle2
    case "paused":
      return Pause
    case "cancelled":
      return X
    case "error":
      return AlertCircle
    case "queued":
      return Clock
    default:
      return Download
  }
}

export function DownloadPage() {
  const { tasks, logs, logsPaused, setLogsPaused, addDownload, pauseTask, resumeTask, cancelTask, selectFolder, openFile, clearLogs, isConnected } = useNexus()
  const [url, setUrl] = useState("")
  const [autoSubtitle, setAutoSubtitle] = useState(true)
  const [autoDub, setAutoDub] = useState(false)
  const [lipSync, setLipSync] = useState(false)
  const [showOptions, setShowOptions] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState("Best Quality")
  const [threadChoice, setThreadChoice] = useState("8")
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
  const [batchUrls, setBatchUrls] = useState("")
  const [batchBusy, setBatchBusy] = useState(false)
  const [batchMessage, setBatchMessage] = useState("")
  const [batchInspectBusy, setBatchInspectBusy] = useState(false)
  const [batchInspectItems, setBatchInspectItems] = useState<BatchInspectItem[]>([])
  const [batchInspectSummary, setBatchInspectSummary] = useState<BatchInspectSummary | null>(null)
  const [useCookies, setUseCookies] = useState(false)
  const [browserName, setBrowserName] = useState("chrome")

  const activeCount = tasks.filter((t: any) => t.status === "downloading").length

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
      setUseCookies(Boolean(cfg?.use_cookies ?? false))
      setBrowserName(String(cfg?.browser || "chrome"))
    }).catch(() => {
      if (!active) return
      setOutputDir("downloads")
      setDubLang("en")
      setPlaylistOn(false)
      setUseCookies(false)
      setBrowserName("chrome")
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
      use_cookies: useCookies,
      browser: browserName,
    }).catch(() => {})
  }, [dubLang, autoSubtitle, autoDub, playlistOn, dubbingTier, bgModePref, useCookies, browserName])

  useEffect(() => {
    const parsed = Number.parseInt(threadChoice, 10)
    if (Number.isFinite(parsed) && parsed > 0) {
      nexusApi.updateConfig({ max_threads: parsed }).catch(() => {})
    }
  }, [threadChoice])

  const visibleLogs = useMemo(() => {
    return showAllLogs ? logs : logs.slice(0, 150)
  }, [logs, showAllLogs])

  const triggerPulse = () => {
    setPulseActive(true)
    window.setTimeout(() => setPulseActive(false), 360)
  }

  const detectUrlType = (value: string): string => {
    const u = String(value || "")
    if (/terabox|teraboxapp|1024tera/i.test(u)) return "Terabox"
    if (/drive\.google\.com/i.test(u)) return "Google Drive"
    if (/bilibili|b23\.tv/i.test(u)) return "BiliBili"
    if (/youtube\.com|youtu\.be/i.test(u)) return "YouTube"
    if (/tiktok\.com/i.test(u)) return "TikTok"
    if (/\.(zip|rar|7z|tar)/i.test(u)) return "Archive"
    if (/\.(mp4|mkv|avi|mov)/i.test(u)) return "Video"
    if (/\.(mp3|flac|wav|aac)/i.test(u)) return "Audio"
    return "URL"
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
      let clip = ""
      try {
        clip = extractClipboardUrl(await navigator.clipboard.readText())
      } catch (err) {
        console.warn("Clipboard read failed:", err)
        setUrl("")
        setUrlStatus("Clipboard access blocked. Allow permission then retry.")
        return
      }
      if (!clip) {
        setUrl("")
        setUrlStatus("Clipboard empty — copy a valid URL first.")
        return
      }
      if (!/^https?:\/\//i.test(clip)) {
        setUrl("")
        setUrlStatus("Invalid URL — must start with http:// or https://")
        return
      }
      try {
        const parsed = new URL(clip)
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
      setUrl(clip)
      try {
        const policyRes = await nexusApi.checkSitePolicy(clip)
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
        await addDownload(clip, {
          quality,
          auto_subtitle: autoSubtitle,
          auto_dub: autoDub,
          lip_sync: autoDub ? lipSync : false,
          mode: isVideoOnly ? "Video Only" : isAudio ? "Audio Only" : "Video+Audio",
          target_lang: dubLang,
          output_path: outputDir,
          playlist: playlistOn,
          keep_audio: keepAudio,
          use_cookies: useCookies,
          browser: browserName,
        })
        setUrl("")
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Download start failed."
        setUrlStatus(msg)
      }
    } finally {
      setIsPasting(false)
    }
  }, [isPasting, selectedFormat, autoSubtitle, autoDub, lipSync, dubLang, outputDir, playlistOn, keepAudio, useCookies, browserName, addDownload])

  const handleBatchQueue = useCallback(async () => {
    if (batchBusy) return
    const urls = batchUrls
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0)
    if (urls.length === 0) {
      setBatchMessage("Paste one URL per line to start a batch.")
      return
    }
    setBatchBusy(true)
    setBatchMessage("")
    try {
      const isAudio = selectedFormat.includes("Audio")
      const isVideoOnly = selectedFormat.includes("Video Only")
      const quality =
        selectedFormat.includes("4K") ? "4K" :
          selectedFormat.includes("1080") ? "1080p" :
            selectedFormat.includes("720") ? "720p" :
              "Best"
      const res = await nexusApi.startBatchDownload({
        text: batchUrls,
        quality,
        mode: isVideoOnly ? "Video Only" : isAudio ? "Audio Only" : "Video+Audio",
        playlist: playlistOn,
        subtitles: autoSubtitle,
        auto_subtitle: autoSubtitle,
        auto_dub: autoDub,
        lip_sync: autoDub ? lipSync : false,
        target_lang: dubLang,
        output_path: outputDir,
        keep_audio: keepAudio,
        use_cookies: useCookies,
        browser: browserName,
      })
      const created = Array.isArray(res?.created) ? res.created.length : 0
      const skipped = Array.isArray(res?.skipped) ? res.skipped.length : 0
      const errors = Array.isArray(res?.errors) ? res.errors.length : 0
      if (res?.inspection?.summary) {
        setBatchInspectSummary(res.inspection.summary as BatchInspectSummary)
      }
      if (Array.isArray(res?.inspection?.items)) {
        setBatchInspectItems(res.inspection.items as BatchInspectItem[])
      }
      const duplicateCount = Number(res?.inspection?.summary?.duplicate_count || 0)
      setBatchMessage(`Queued: ${created} | Skipped: ${skipped} | Errors: ${errors} | Duplicate: ${duplicateCount}`)
    } catch (err: any) {
      setBatchMessage(String(err?.message || "Batch start failed."))
    } finally {
      setBatchBusy(false)
    }
  }, [batchBusy, batchUrls, selectedFormat, playlistOn, autoSubtitle, autoDub, lipSync, dubLang, outputDir, keepAudio, useCookies, browserName])

  const handleBatchInspect = useCallback(async () => {
    if (batchInspectBusy) return
    if (!batchUrls.trim()) {
      setBatchMessage("Batch inspect করার আগে URL paste করুন।")
      setBatchInspectItems([])
      setBatchInspectSummary(null)
      return
    }
    setBatchInspectBusy(true)
    setBatchMessage("")
    try {
      const res = await nexusApi.inspectBatchDownload({
        text: batchUrls,
        playlist: playlistOn,
      })
      setBatchInspectItems(Array.isArray(res?.items) ? res.items : [])
      setBatchInspectSummary(res?.summary || null)
      const summary = res?.summary || {}
      setBatchMessage(
        `Total: ${summary.total || 0} | Valid: ${summary.valid_count || 0} | Duplicate: ${summary.duplicate_count || 0} | Video: ${summary.video_hint_count || 0} | Image: ${summary.image_hint_count || 0}`
      )
    } catch (err: any) {
      setBatchInspectItems([])
      setBatchInspectSummary(null)
      setBatchMessage(String(err?.message || "Batch inspect failed."))
    } finally {
      setBatchInspectBusy(false)
    }
  }, [batchInspectBusy, batchUrls, playlistOn])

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

  return (
    <div className="p-8 max-w-[1400px] animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <PageHeader
          title="Neural Acquisition"
          description="High-speed media extraction & neural processing pipeline."
        />
        <div className="flex gap-2">
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase transition-all duration-300",
            isConnected ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" : "border-destructive/30 bg-destructive/10 text-destructive"
          )}>
            <div className={cn("h-1.5 w-1.5 rounded-full animate-pulse", isConnected ? "bg-emerald-500" : "bg-destructive")} />
            {isConnected ? "Linked" : "Signal Lost"}
          </div>
        </div>
      </div>

      {/* â•â•â• Glass Input Section â•â•â• */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-purple-500/30 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500" />
        <div className="relative glass-morphism rounded-2xl border border-white/5 bg-neutral-900/40 p-6 shadow-2xl overflow-hidden">
          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              <div className="relative flex-1 group">
                <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  value={url}
                  readOnly
                  placeholder="Click Initialize to paste from clipboard"
                  className={cn(
                    "pl-12 h-14 bg-black/40 border-white/5 text-base placeholder:text-muted-foreground/50 rounded-xl focus-visible:ring-primary/50 focus-visible:border-primary/50 cursor-not-allowed",
                    pulseActive && "nexus-pulse"
                  )}
                />
              </div>
              <Button
                onClick={handlePasteAndStart}
                disabled={isPasting}
                className={cn(
                  "h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-xl shadow-xl shadow-primary/10 group overflow-hidden relative nexus-click-feedback nexus-add-button",
                  pulseActive && "nexus-pulse-button"
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <Plus className="h-5 w-5 mr-2" />
                Initialize
              </Button>
            </div>
            {urlStatus && (
              <p className="text-xs text-destructive/90 font-medium -mt-2">{urlStatus}</p>
            )}
            {!!url && (
              <div className="-mt-3">
                <span className="inline-flex items-center rounded-md border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  Type: {detectUrlType(url)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <label className="nexus-toggle nexus-click-feedback flex items-center gap-3 cursor-pointer group select-none">
                  <div className={cn(
                    "h-5 w-5 rounded border border-white/10 flex items-center justify-center transition-all",
                    autoSubtitle ? "bg-primary border-primary nexus-toggle-active" : "bg-black/40"
                  )}>
                    {autoSubtitle && <CheckCircle2 className="h-3.5 w-3.5 text-black" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={autoSubtitle} onChange={e => handleAutoSubtitleToggle(e.target.checked)} />
                  <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground">Auto Subtitle</span>
                </label>

                <label className="nexus-toggle nexus-click-feedback flex items-center gap-3 cursor-pointer group select-none">
                  <div className={cn(
                    "h-5 w-5 rounded border border-white/10 flex items-center justify-center transition-all",
                    autoDub ? "bg-emerald-500 border-emerald-500 nexus-toggle-active" : "bg-black/40"
                  )}>
                    {autoDub && <CheckCircle2 className="h-3.5 w-3.5 text-black" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={autoDub} onChange={e => handleAutoDubToggle(e.target.checked)} />
                  <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground">Neural Dub</span>
                </label>

                <label className="nexus-toggle nexus-click-feedback flex items-center gap-3 cursor-pointer group select-none">
                  <div className={cn(
                    "h-5 w-5 rounded border border-white/10 flex items-center justify-center transition-all",
                    playlistOn ? "bg-primary border-primary nexus-toggle-active" : "bg-black/40"
                  )}>
                    {playlistOn && <CheckCircle2 className="h-3.5 w-3.5 text-black" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={playlistOn} onChange={e => setPlaylistOn(e.target.checked)} />
                  <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground flex items-center gap-1.5">
                    <ListVideo className="h-3.5 w-3.5" /> Playlist Mode
                  </span>
                </label>

                <label className="nexus-toggle nexus-click-feedback flex items-center gap-3 cursor-pointer group select-none">
                  <div className={cn(
                    "h-5 w-5 rounded border border-white/10 flex items-center justify-center transition-all",
                    lipSync ? "bg-cyan-500 border-cyan-500 nexus-toggle-active" : "bg-black/40"
                  )}>
                    {lipSync && <CheckCircle2 className="h-3.5 w-3.5 text-black" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={lipSync} onChange={e => handleLipSyncToggle(e.target.checked)} />
                  <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground">Lip Sync</span>
                </label>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowOptions(!showOptions)}
                className="text-xs text-muted-foreground hover:text-foreground gap-2"
              >
                <Settings2 className={cn("h-3.5 w-3.5 transition-transform duration-300", showOptions && "rotate-90")} />
                {showOptions ? "Collapse Matrix" : "Expand Matrix"}
              </Button>
            </div>

            {showOptions && (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-6 pt-6 border-t border-white/5 animate-in slide-in-from-top-4 duration-300">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Quality Protocol</label>
                  <select
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                    className="w-full h-10 rounded-lg bg-black/60 border border-white/10 text-sm text-foreground px-4 focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer nexus-select"
                  >
                    <option>Best Quality</option>
                    <option>4K MP4</option>
                    <option>1080p MP4 (Standard)</option>
                    <option>720p MP4 (Fast)</option>
                    <option>Audio Only (Master MP3)</option>
                    <option>Audio Only (Lossless WAV)</option>
                    <option>Video Only</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Thread Allocation</label>
                  <select
                    value={threadChoice}
                    onChange={(e) => setThreadChoice(e.target.value)}
                    className="w-full h-10 rounded-lg bg-black/60 border border-white/10 text-sm text-foreground px-4 focus:ring-1 focus:ring-primary outline-none nexus-select"
                  >
                    <option value="4">4 Threads</option>
                    <option value="8">8 Threads (Hyper-v)</option>
                    <option value="16">16 Threads (Nitro)</option>
                    <option value="32">32 Threads (Extreme)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Dubbing Language</label>
                  <select
                    value={dubLang}
                    onChange={(e) => setDubLang(e.target.value)}
                    className="w-full h-10 rounded-lg bg-black/60 border border-white/10 text-sm text-foreground px-4 focus:ring-1 focus:ring-primary outline-none nexus-select"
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
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Dubbing Tier</label>
                  <select
                    value={dubbingTier}
                    onChange={(e) => setDubbingTier(e.target.value)}
                    className="w-full h-10 rounded-lg bg-black/60 border border-white/10 text-sm text-foreground px-4 focus:ring-1 focus:ring-primary outline-none nexus-select"
                  >
                    <option value="balanced_pro">Balanced-Pro</option>
                    <option value="cinema_max">Cinema-Max</option>
                    <option value="fast_light">Fast-Light</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">BGM Mode</label>
                  <select
                    value={bgModePref}
                    onChange={(e) => setBgModePref(e.target.value)}
                    className="w-full h-10 rounded-lg bg-black/60 border border-white/10 text-sm text-foreground px-4 focus:ring-1 focus:ring-primary outline-none nexus-select"
                  >
                    <option value="auto">Auto</option>
                    <option value="demucs">Demucs</option>
                    <option value="center_cancel">Center Cancel</option>
                    <option value="dub_only">Dub Only</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Storage Matrix</label>
                  <div className="flex gap-2">
                    <Input
                      value={outputDir}
                      readOnly
                      className="h-10 bg-black/60 border-white/10 text-sm text-muted-foreground font-mono cursor-not-allowed"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className={cn(
                        "h-10 px-3 border-white/10 hover:bg-white/5",
                        folderPulse && "nexus-pulse-button"
                      )}
                      onClick={handleSelectFolder}
                    >
                      <FolderOpen className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ═══ Batch Processing ═══ */}
      <div className="mt-10">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400/20 to-cyan-500/20 rounded-2xl blur opacity-40 group-hover:opacity-100 transition duration-500" />
          <div className="relative rounded-2xl border border-white/5 bg-neutral-900/40 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-emerald-300">Batch Queue</h3>
                <p className="text-xs text-muted-foreground">Paste one or many links. Inspector will normalize shortlinks, detect duplicates, and estimate media type.</p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleBatchInspect}
                  disabled={batchInspectBusy}
                  variant="outline"
                  className="h-10 px-4 border-white/10 hover:bg-white/5"
                >
                  {batchInspectBusy ? "Inspecting..." : "Inspect"}
                </Button>
                <Button
                  onClick={handleBatchQueue}
                  disabled={batchBusy}
                  className="h-10 px-5 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400"
                >
                  {batchBusy ? "Queuing..." : "Queue Batch"}
                </Button>
              </div>
            </div>
            <textarea
              value={batchUrls}
              onChange={(e) => setBatchUrls(e.target.value)}
              rows={5}
              placeholder={"https://example.com/video1\nhttps://example.com/video2\nhttps://example.com/video3"}
              className="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs text-foreground font-mono focus:ring-1 focus:ring-emerald-400 outline-none"
            />
            {batchMessage && (
              <div className="mt-2 text-[11px] text-emerald-300/90">{batchMessage}</div>
            )}
            {batchInspectSummary && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
                <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-[11px]"><span className="text-muted-foreground">Total</span><div className="font-bold text-foreground">{batchInspectSummary.total || 0}</div></div>
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-[11px]"><span className="text-muted-foreground">Valid</span><div className="font-bold text-emerald-300">{batchInspectSummary.valid_count || 0}</div></div>
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-[11px]"><span className="text-muted-foreground">Duplicate</span><div className="font-bold text-amber-300">{batchInspectSummary.duplicate_count || 0}</div></div>
                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3 text-[11px]"><span className="text-muted-foreground">Video Hint</span><div className="font-bold text-cyan-300">{batchInspectSummary.video_hint_count || 0}</div></div>
                <div className="rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5 p-3 text-[11px]"><span className="text-muted-foreground">Image Hint</span><div className="font-bold text-fuchsia-300">{batchInspectSummary.image_hint_count || 0}</div></div>
              </div>
            )}
            {batchInspectItems.length > 0 && (
              <div className="mt-4 max-h-80 overflow-auto space-y-2 pr-1">
                {batchInspectItems.slice(0, 20).map((item, idx) => (
                  <div key={`${item.input_url}-${idx}`} className="rounded-xl border border-white/10 bg-black/35 p-3">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={cn("rounded px-2 py-0.5 text-[10px] font-bold uppercase", item.valid ? "bg-emerald-500/15 text-emerald-300" : "bg-destructive/15 text-destructive")}>
                        {item.valid ? "valid" : "invalid"}
                      </span>
                      <span className="rounded bg-blue-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-300">{item.platform || "unknown"}</span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-foreground/80">{item.kind_hint || "unknown"}</span>
                      {item.duplicate_active && <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-300">duplicate</span>}
                    </div>
                    <div className="text-[11px] text-foreground/90 break-all">{item.input_url}</div>
                    {item.normalized_url && item.normalized_url !== item.input_url && (
                      <div className="mt-1 text-[10px] text-cyan-300/90 break-all">Normalized: {item.normalized_url}</div>
                    )}
                    {item.error ? (
                      <div className="mt-1 text-[10px] text-destructive break-all">{item.error}</div>
                    ) : Array.isArray(item.notes) && item.notes.length > 0 ? (
                      <div className="mt-1 text-[10px] text-muted-foreground">{item.notes[0]}</div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* â•â•â• Queue Section â•â•â• */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold tracking-tight">Active Matrix</h2>
            <div className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary">
              {tasks.length} SYNCED
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="h-9 px-4 border-white/5 bg-white/5 hover:bg-primary hover:text-primary-foreground group" onClick={() => tasks.forEach((t: any) => t.status === "paused" && resumeTask(t.id))}>
              <Play className="h-3.5 w-3.5 mr-2 group-hover:scale-110 transition-transform" /> Mass Resume
            </Button>
            <Button variant="outline" size="sm" className="h-9 px-4 border-white/5 bg-white/5 hover:bg-destructive hover:text-destructive-foreground group" onClick={() => tasks.forEach((t: any) => t.status === "downloading" && pauseTask(t.id))}>
              <Pause className="h-3.5 w-3.5 mr-2 group-hover:scale-110 transition-transform" /> Mass Halt
            </Button>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 opacity-20">
            <Download className="h-16 w-16 mb-4" />
            <p className="font-bold uppercase tracking-[0.2em] text-sm">No Active Syncs</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {tasks.map((item: any) => {
              const StatusIcon = getStatusIcon(item.status)
              const FileIcon = getFileIcon(item.type)
              const isActive = item.status === "downloading"

              return (
                <div key={item.id} className={cn(
                  "relative group rounded-2xl border transition-all duration-500 overflow-hidden",
                  isActive ? "border-primary/30 bg-primary/[0.03] shadow-lg shadow-primary/5" : "border-white/5 bg-white/[0.01] hover:border-white/20"
                )}>
                  {isActive && (
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-primary/20">
                      <div className="h-full nexus-progress-mini" style={{ width: `${item.progress}%` }} />
                    </div>
                  )}

                  <div className="p-5 flex gap-4">
                    <div className={cn(
                      "h-14 w-14 rounded-xl flex items-center justify-center relative shadow-inner shrink-0",
                      isActive ? "bg-primary/20 text-primary" : "bg-neutral-800/50 text-muted-foreground"
                    )}>
                      <FileIcon className="h-7 w-7" />
                      {isActive && activeCount <= 3 && <div className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full animate-ping" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-sm truncate pr-4">{item.filename}</h3>
                        <div className="flex gap-1.5">
                          {item.autoSubtitle && <div className="text-[8px] font-black px-1 rounded bg-primary text-black">SUB</div>}
                          {item.autoDub && <div className="text-[8px] font-black px-1 rounded bg-emerald-500 text-black">DUB</div>}
                          {keepAudio && item.autoDub && <div className="text-[8px] font-black px-1 rounded bg-amber-400 text-black">AUDIO</div>}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-3">
                        <span className={cn("flex items-center gap-1.5", getStatusColor(item.status))}>
                          <StatusIcon className="h-3 w-3" />
                          {item.status}
                        </span>
                        <span className="text-foreground/80">{item.current_stage || "Queued"}</span>
                        {item.pipeline_step && (
                          <span className="rounded bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 text-[9px] text-blue-300">
                            {String(item.pipeline_step).toUpperCase()} {typeof item.pipeline_percent === "number" ? `${item.pipeline_percent.toFixed(1)}%` : ""}
                          </span>
                        )}
                        {item.bg_mode && item.autoDub && (
                          <span className="rounded bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">
                            BGM {String(item.bg_mode)}
                          </span>
                        )}
                        {item.artifact_validation?.status === "ok" && (
                          <span className="rounded bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">
                            VERIFIED
                          </span>
                        )}
                        {item.artifact_validation?.status === "warning" && (
                          <span className="rounded bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 text-[9px] text-amber-300">
                            CHECK OUTPUT
                          </span>
                        )}
                        <span>{item.size}</span>
                        {isActive && <span>{item.speed}</span>}
                      </div>

                      {item.artifact_validation?.warnings?.[0] && (
                        <div className="mb-3 rounded-lg border border-amber-500/20 bg-amber-500/5 px-2 py-1 text-[10px] text-amber-200">
                          {item.artifact_validation.warnings[0]}
                        </div>
                      )}

                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-1 rounded-full overflow-hidden nexus-progress-track">
                          <div
                            className={cn(
                              "h-full transition-all duration-500",
                              isActive ? "nexus-progress-fill" : "nexus-progress-fill-idle"
                            )}
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className={cn("text-xs font-mono font-bold w-14 text-right tabluar-nums", isActive ? "text-primary" : "text-muted-foreground")}>
                          {Number(item.progress || 0).toFixed(1)}%
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                        <span>{item.speed || "0 MB/s"}</span>
                        <span>{item.eta ? `ETA ${item.eta}` : "ETA --"}</span>
                        <span className="truncate max-w-[45%] text-right">{item.pipeline_detail || item.current_stage || ""}</span>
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
                      {Number(item.playlist_total_videos || 0) > 1 && (
                        <div className="mt-2">
                          <div className="mb-1 text-[10px] text-muted-foreground">
                            Playlist {item.playlist_completed_videos || 0}/{item.playlist_total_videos}
                          </div>
                          <div className="grid grid-cols-10 gap-1">
                            {Array.from({ length: Number(item.playlist_total_videos || 0) }).map((_, idx) => {
                              const vIndex = idx + 1
                              const completed = Number(item.playlist_completed_videos || 0)
                              const current = Number(item.playlist_video_index || 0)
                              const stateClass =
                                vIndex <= completed
                                  ? "bg-emerald-500/80"
                                  : vIndex === current
                                    ? "bg-blue-500/80"
                                    : "bg-white/10"
                              return <div key={`${item.id}-pv-${vIndex}`} className={cn("h-1.5 rounded", stateClass)} />
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1 justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {isActive ? (
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-white/5" onClick={() => pauseTask(item.id)}>
                          <Pause className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-white/5" onClick={() => resumeTask(item.id)}>
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                      {item.status === 'completed' && (
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-white/5" onClick={() => openFile(item.file)}>
                          <FolderOpen className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-destructive hover:bg-destructive/10" onClick={() => cancelTask(item.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* â•â•â• Terminal Log Section â•â•â• */}
      <div className="mt-12 group">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn("h-1.5 w-1.5 rounded-full", logsPaused ? "bg-muted-foreground/60" : "bg-primary animate-pulse")} />
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Pulse Console</h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[9px] font-bold text-muted-foreground hover:text-foreground"
              onClick={() => setLogsPaused(!logsPaused)}
            >
              {logsPaused ? "Resume Live" : "Pause Live"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[9px] font-bold text-muted-foreground hover:text-foreground"
              onClick={() => setShowAllLogs(!showAllLogs)}
            >
              {showAllLogs ? "Show Less" : "Show More"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[9px] font-bold text-muted-foreground hover:text-destructive gap-2"
              onClick={clearLogs}
            >
              <Trash2 className="h-3 w-3" /> Purge Logs
            </Button>
          </div>
        </div>

        <div className="glass-morphism rounded-2xl border border-white/5 bg-black/50 p-4 font-mono text-xs overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <div className="max-h-[180px] overflow-y-auto space-y-1.5 scrollbar-hide">
            {visibleLogs.map((entry, i) => {
              const entryType = (entry.type || entry.level || "INFO").toUpperCase()
              return (
                <div key={i} className={cn(
                  "flex gap-3 items-start animate-in slide-in-from-left-2 duration-300",
                  i === 0 ? "opacity-100" : "opacity-40"
                )}>
                  <span className="shrink-0 text-[10px] py-0.5 px-1.5 rounded bg-white/5 text-muted-foreground">
                    {entry.time}
                  </span>
                  <span className={cn(
                    "flex-1 leading-relaxed",
                    entryType === "ERROR" && "text-destructive font-bold",
                    entryType === "SUCCESS" && "text-emerald-400 font-bold",
                    entryType === "SYSTEM" && "text-purple-400",
                    entryType === "PROCESS" && "text-blue-300",
                    entryType === "INFO" && "text-foreground"
                  )}>
                    [{entry.stage || "System"}] [{entryType}] {entry.msg}
                  </span>
                </div>
              )
            })}
            <div className="h-4 flex items-center gap-1 opacity-40">
              <div className="h-1 w-2 bg-primary animate-[pulse_1s_infinite]" />
              <span className="text-[10px]">Await next command...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


