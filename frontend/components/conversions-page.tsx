"use client"

import { useState, useEffect } from "react"
import {
  Upload,
  Subtitles,
  Languages,
  Play,
  Trash2,
  FileVideo,
  FileAudio,
  ChevronDown,
  RotateCw,
  Check,
  X,
  Volume2,
  Mic,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"
import { useDebouncedConfigUpdate } from "@/hooks/use-debounced-config"
import { nexusApi } from "@/lib/api"

const languages = [
  "English", "Bengali (Bangla)", "Hindi", "Spanish", "French", "German", "Japanese",
  "Korean", "Chinese", "Arabic", "Portuguese", "Russian", "Italian", "Turkish",
]

export function ConversionsPage() {
  const { tasks: activeTasks, openFile, openFolder, cancelTask, refreshState, selectFile } = useNexus()
  const [sourceFile, setSourceFile] = useState("")
  const [sourceLang, setSourceLang] = useState("Auto Detect")
  const [targetLang, setTargetLang] = useState("Bengali (Bangla)")
  const [activeTab, setActiveTab] = useState("subtitle")
  const [isProcessing, setIsProcessing] = useState(false)
  const [voice, setVoice] = useState("en-US-AriaNeural")
  const [fileStatus, setFileStatus] = useState("")
  const [pulseAction, setPulseAction] = useState(false)
  const [pulseBrowse, setPulseBrowse] = useState(false)
  const [translateAfter, setTranslateAfter] = useState(true)
  const [preserveBackground, setPreserveBackground] = useState(true)
  const [lipSyncMatch, setLipSyncMatch] = useState(false)
  const [dubbingTier, setDubbingTier] = useState("balanced_pro")
  const scheduleConfigUpdate = useDebouncedConfigUpdate(300)

  // Filter tasks belonging to conversions
  const convTasks = activeTasks.filter(t => t.id.startsWith("local_"))

  useEffect(() => {
    let active = true
    nexusApi.getConfig().then((cfg) => {
      if (!active) return
      setSourceLang(String(cfg?.local_source_lang || "Auto Detect"))
      setTranslateAfter(Boolean(cfg?.local_translate ?? true))
      setPreserveBackground(Boolean(cfg?.local_preserve_background ?? true))
      setLipSyncMatch(Boolean(cfg?.local_lipsync ?? false))
      setDubbingTier(String(cfg?.dubbing_tier || "balanced_pro"))
      if (cfg?.default_dub_language) {
        setTargetLang(String(cfg.default_dub_language))
      }
    }).catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    scheduleConfigUpdate({
      local_source_lang: sourceLang,
      local_translate: translateAfter,
      local_preserve_background: preserveBackground,
      local_lipsync: lipSyncMatch,
      dubbing_tier: dubbingTier,
      bg_preservation_mode: preserveBackground ? "auto" : "dub_only",
    })
  }, [sourceLang, translateAfter, preserveBackground, lipSyncMatch, dubbingTier, scheduleConfigUpdate])

  const handleStartProcess = async () => {
    if (!sourceFile) return
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
    setPulseAction(true)
    window.setTimeout(() => setPulseAction(false), 360)
    setIsProcessing(true)
    try {
      const request = nexusApi.localProcess({
        file_path: sourceFile,
        target_lang: targetLang,
        source_lang: sourceLang,
        translate: translateAfter,
        preserve_background: preserveBackground,
        lip_sync: lipSyncMatch,
        mode: activeTab === "subtitle" ? "subtitle" : "dub",
        voice: voice
      })
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Local process timed out")), 60000))
      await Promise.race([request, timeout])
    } catch (err) {
      console.warn("Local process failed:", err)
      setFileStatus("Processing failed or timed out. Check backend logs.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleBrowse = async () => {
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
    setPulseBrowse(true)
    window.setTimeout(() => setPulseBrowse(false), 360)
    setFileStatus("")
    const startDir = sourceFile ? sourceFile.replace(/[/\\][^/\\]+$/, "") : ""
    const result = await selectFile(startDir)
    if (result?.status === "ok" && result.path) {
      setSourceFile(result.path)
      return
    }
    if (result?.status === "error") {
      setFileStatus("File picker unavailable in this environment.")
    }
  }

  const handleRemoveTask = (id: string) => {
    cancelTask(id)
  }

  return (
    <div className="p-6 max-w-[1400px]">
      <PageHeader
        title="Conversions"
        description="Create subtitles and dubbing for your media files with AI"
      />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary border border-border h-10">
          <TabsTrigger
            value="subtitle"
            className={cn(
              "nexus-toggle data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground",
              activeTab === "subtitle" && "nexus-toggle-active"
            )}
          >
            <Subtitles className="h-4 w-4 mr-2" />
            Subtitle Generation
          </TabsTrigger>
          <TabsTrigger
            value="dubbing"
            className={cn(
              "nexus-toggle data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground",
              activeTab === "dubbing" && "nexus-toggle-active"
            )}
          >
            <Mic className="h-4 w-4 mr-2" />
            AI Dubbing
          </TabsTrigger>
        </TabsList>

        {/* Subtitle Tab */}
        <TabsContent value="subtitle" className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
              Add Media for Subtitle Generation
            </label>

            {/* File Selection */}
            <div className="flex gap-3">
              <div className="relative flex-1">
                <FileVideo className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={sourceFile}
                  readOnly
                  placeholder="Select media file or drag & drop here..."
                  className="pl-9 h-11 bg-secondary border-border text-foreground placeholder:text-muted-foreground cursor-not-allowed"
                />
              </div>
              <Button
                variant="outline"
                className={cn(
                  "h-11 border-border text-foreground hover:bg-secondary nexus-click-feedback",
                  pulseBrowse && "nexus-pulse-button"
                )}
                onClick={handleBrowse}
              >
                <Upload className="h-4 w-4 mr-2" />
                Browse
              </Button>
            </div>
            {fileStatus && (
              <p className="mt-2 text-xs text-destructive/90 font-medium">{fileStatus}</p>
            )}

            {/* Language Config */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Source Language</label>
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  <option value="auto">Auto Detect</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Target Language</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Output Format</label>
                <select className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3">
                  <option>SRT (.srt)</option>
                  <option>ASS (.ass)</option>
                  <option>VTT (.vtt)</option>
                  <option>Embedded in Video</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={handleStartProcess}
                disabled={!sourceFile || isProcessing}
                className={cn(
                  "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                  pulseAction && "nexus-pulse-button"
                )}
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Play className="h-4 w-4 mr-2" />
                )}
                Start {activeTab === "subtitle" ? "Subtitle Generation" : "AI Dubbing"}
              </Button>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={translateAfter} onChange={(e) => setTranslateAfter(e.target.checked)} className="h-3.5 w-3.5 rounded accent-primary" />
                <span className="text-xs text-muted-foreground">Translate after extraction</span>
              </label>
            </div>
          </div>

          {/* Subtitle Editor Preview */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Subtitle Preview / Editor
              </span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-[10px] text-muted-foreground hover:text-foreground"
                  onClick={refreshState}
                >
                  Sync
                </Button>
                <Button variant="ghost" size="sm" className="h-7 text-[10px] text-muted-foreground hover:text-foreground" onClick={() => openFolder()}>
                  Export
                </Button>
              </div>
            </div>
            <div className="p-4 space-y-2">
              {convTasks.length === 0 ? (
                <div className="rounded-lg bg-secondary/50 p-3 text-xs text-muted-foreground">
                  Start subtitle generation to populate real transcript segments here.
                </div>
              ) : (
                convTasks.slice(0, 5).map((task, i) => (
                  <div
                    key={task.id}
                    className="flex gap-3 rounded-lg bg-secondary/50 p-3 border border-transparent hover:border-primary/20 transition-colors group"
                  >
                    <span className="text-[10px] font-mono text-primary shrink-0 pt-0.5 w-8 text-center">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-mono text-muted-foreground block">{task.status.toUpperCase()}</span>
                      <p className="text-sm text-foreground mt-0.5">{task.filename}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {task.file && (
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground" onClick={() => openFile(task.file!)}>
                          <Volume2 className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Timeline */}
            <div className="px-4 pb-4">
              <div className="rounded-lg bg-secondary p-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-2">
                  <span>00:00:00</span>
                  <span>00:02:30</span>
                  <span>00:05:00</span>
                  <span>00:07:30</span>
                  <span>00:10:00</span>
                </div>
                <div className="relative h-8 bg-card rounded overflow-hidden">
                  <div className="absolute inset-y-0 left-[2%] w-[8%] bg-primary/30 rounded border border-primary/40" />
                  <div className="absolute inset-y-0 left-[12%] w-[7%] bg-primary/30 rounded border border-primary/40" />
                  <div className="absolute inset-y-0 left-[21%] w-[9%] bg-primary/30 rounded border border-primary/40" />
                  <div className="absolute inset-y-0 left-[32%] w-[7%] bg-primary/30 rounded border border-primary/40" />
                  {/* Playhead */}
                  <div className="absolute inset-y-0 left-[15%] w-px bg-primary" />
                  <div className="absolute top-0 left-[15%] -translate-x-1/2 w-2 h-2 bg-primary rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Dubbing Tab */}
        <TabsContent value="dubbing" className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
              AI Dubbing Configuration
            </label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <FileVideo className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={sourceFile}
                  readOnly
                  placeholder="Select media file for AI dubbing..."
                  className="pl-9 h-11 bg-secondary border-border text-foreground placeholder:text-muted-foreground cursor-not-allowed"
                />
              </div>
              <Button
                variant="outline"
                className={cn(
                  "h-11 border-border text-foreground hover:bg-secondary nexus-click-feedback",
                  pulseBrowse && "nexus-pulse-button"
                )}
                onClick={handleBrowse}
              >
                <Upload className="h-4 w-4 mr-2" />
                Browse
              </Button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Source Language</label>
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  <option value="auto">Auto Detect</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Target Language</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Voice Model</label>
                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  <option value="en-US-AriaNeural">Aria (EN)</option>
                  <option value="bn-BD-PriyaNeural">Priya (BN)</option>
                  <option value="hi-IN-SwaraNeural">Swara (HI)</option>
                  <option value="ja-JP-NanamiNeural">Nanami (JA)</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Dubbing Tier</label>
                <select
                  value={dubbingTier}
                  onChange={(e) => setDubbingTier(e.target.value)}
                  className="w-full h-9 rounded-lg bg-secondary border border-border text-sm text-foreground px-3"
                >
                  <option value="cinema_max">Cinema-Max</option>
                  <option value="balanced_pro">Balanced-Pro</option>
                  <option value="fast_light">Fast-Light</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={handleStartProcess}
                disabled={!sourceFile || isProcessing}
                className={cn(
                  "bg-emerald-500 text-white hover:bg-emerald-600 font-semibold",
                  pulseAction && "nexus-pulse-button"
                )}
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Mic className="h-4 w-4 mr-2" />
                )}
                Initiate Neural Dubbing
              </Button>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={preserveBackground} onChange={(e) => setPreserveBackground(e.target.checked)} className="h-3.5 w-3.5 rounded accent-primary" />
                <span className="text-xs text-muted-foreground">Preserve background audio</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={lipSyncMatch} onChange={(e) => setLipSyncMatch(e.target.checked)} className="h-3.5 w-3.5 rounded accent-primary" />
                <span className="text-xs text-muted-foreground">Lip-sync matching</span>
              </label>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Task Queue */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">
            Processing Queue
            <span className="ml-2 text-xs text-muted-foreground font-normal">
              ({convTasks.filter((t) => t.status === "downloading").length} active)
            </span>
          </h2>
        </div>

        <div className="space-y-2">
          {convTasks.length === 0 && (
            <div className="text-center py-10 border border-dashed border-border rounded-xl">
              <p className="text-sm text-muted-foreground">No active conversion tasks</p>
            </div>
          )}
          {convTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/20"
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary",
                )}>
                  {task.autoSubtitle ? (
                    <Subtitles className="h-5 w-5 text-primary" />
                  ) : (
                    <Mic className="h-5 w-5 text-emerald-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-foreground truncate">
                      {task.filename}
                    </h3>
                    <span className={cn(
                      "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium",
                      task.autoSubtitle ? "bg-primary/15 text-primary" : "bg-emerald-500/15 text-emerald-400"
                    )}>
                      {task.autoSubtitle ? "SUBTITLE" : "DUBBING"}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Languages className="h-3 w-3" />
                      Neural Processing
                    </span>
                    {task.pipeline_step && (
                      <span className="rounded bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 text-[10px] text-blue-300">
                        {String(task.pipeline_step).toUpperCase()} {typeof task.pipeline_percent === "number" ? `${task.pipeline_percent.toFixed(1)}%` : ""}
                      </span>
                    )}
                    {task.bg_mode && task.autoDub && (
                      <span className="rounded bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
                        BGM {String(task.bg_mode)}
                      </span>
                    )}
                    <span className={cn(
                      "capitalize",
                      task.status === "completed" && "text-emerald-400",
                      task.status === "downloading" && "text-primary",
                      task.status === "error" && "text-destructive",
                    )}>
                      {task.status}
                    </span>
                  </div>
                  {task.status !== "queued" && (
                    <div className="mt-2 flex items-center gap-3">
                      <Progress
                        value={task.progress}
                        className={cn(
                          "h-2 flex-1 bg-secondary",
                          task.status === "completed" ? "[&>div]:bg-emerald-500" : "[&>div]:bg-primary"
                        )}
                      />
                      <span className={cn(
                        "text-xs font-mono tabular-nums",
                        task.status === "completed" ? "text-emerald-400" : "text-primary"
                      )}>
                        {task.progress}%
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {task.status === "completed" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => task.file && openFile(task.file)}
                      className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary"
                    >
                      <Check className="h-3.5 w-3.5 mr-1" /> Open
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => handleRemoveTask(task.id)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
