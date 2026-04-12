"use client"

import { useState, useEffect, type ReactNode } from "react"
import {
  FolderOpen,
  Play,
  Cookie,
  Server,
  ChevronDown,
  Save,
  RotateCcw,
  Settings2,
  Download,
  Subtitles,
  Languages,
  Brain,
  Volume2,
  Cpu,
  Wifi,
  Shield,
  Zap,
  HardDrive,
  Bug,
  Trash2,
  MonitorSpeaker,
  SlidersHorizontal,
  Mic,
  AudioWaveform,
  FileVideo,
  Library,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { PageHeader } from "@/components/page-header"
import { nexusApi } from "@/lib/api"
import { useDebouncedConfigUpdate } from "@/hooks/use-debounced-config"
import { cn } from "@/lib/utils"

/* ═══════════════════════════════════════════════════════ */
/*            REUSABLE PRIMITIVES (FUTURE-PROOF)           */
/* ═══════════════════════════════════════════════════════ */

/* ───── Toggle Switch ───── */
function Toggle({
  enabled,
  onChange,
  size = "default",
}: {
  enabled: boolean
  onChange: (val: boolean) => void
  size?: "default" | "sm"
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        size === "sm" ? "h-5 w-9" : "h-6 w-11",
        enabled
          ? "bg-primary shadow-[0_0_12px_oklch(0.80_0.16_85_/_0.3)]"
          : "bg-muted-foreground/20"
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full transition-all duration-300",
          size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
          enabled
            ? cn(
              "bg-primary-foreground",
              size === "sm" ? "translate-x-[18px]" : "translate-x-[22px]"
            )
            : cn(
              "bg-foreground/60",
              "translate-x-[3px]"
            )
        )}
      />
    </button>
  )
}

/* ───── Select Dropdown ───── */
function Select({
  value,
  onChange,
  options,
  className,
  disabled = false,
}: {
  value: string
  onChange: (val: string) => void
  options: { value: string; label: string }[]
  className?: string
  disabled?: boolean
}) {
  return (
    <div className={cn("relative group", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          "w-full appearance-none h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all duration-200 hover:border-primary/30 hover:bg-secondary",
          disabled && "opacity-60 cursor-not-allowed"
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none transition-transform group-focus-within:text-primary" />
    </div>
  )
}

/* ───── Section Card ───── */
function SectionCard({
  title,
  icon: Icon,
  description,
  badge,
  children,
  delay = 0,
}: {
  title: string
  icon: LucideIcon
  description?: string
  badge?: string
  children: ReactNode
  delay?: number
}) {
  return (
    <div
      className="settings-section glow-border rounded-[1.75rem] border border-border/60 bg-card/80 backdrop-blur-3xl overflow-hidden shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="px-6 py-4 border-b border-border/60 flex flex-col gap-3 bg-gradient-to-r from-primary/10 via-transparent to-transparent">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-primary/10 text-primary shadow-sm shadow-primary/10">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
              {badge && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
                  {badge}
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
            )}
          </div>
        </div>
      </div>
      <div className="px-6 py-5 space-y-4">{children}</div>
    </div>
  )
}

/* ───── Setting Row ───── */
function SettingRow({
  label,
  description,
  children,
  indent = false,
}: {
  label: string
  description?: string
  children: ReactNode
  indent?: boolean
}) {
  return (
    <div className={cn("flex items-center justify-between gap-6", indent && "pl-8 relative before:absolute before:left-4 before:top-1/2 before:-translate-y-1/2 before:h-4 before:w-px before:bg-border")}>
      <div className="min-w-0">
        <p className={cn("text-sm text-foreground", indent ? "font-normal text-foreground/80" : "font-medium")}>{label}</p>
        {description && <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{description}</p>}
      </div>
      <div className="shrink-0 flex items-center gap-3">{children}</div>
    </div>
  )
}

/* ───── Inline Toggle Row ───── */
function InlineToggle({
  label,
  enabled,
  onChange,
  icon: Icon,
}: {
  label: string
  enabled: boolean
  onChange: (val: boolean) => void
  icon?: LucideIcon
}) {
  return (
    <label className={cn(
      "flex items-center gap-2.5 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200",
      enabled
        ? "border-primary/30 bg-primary/5"
        : "border-border/50 bg-secondary/30 hover:border-border"
    )}>
      <Toggle enabled={enabled} onChange={onChange} size="sm" />
      {Icon && <Icon className={cn("h-3.5 w-3.5", enabled ? "text-primary" : "text-muted-foreground")} />}
      <span className={cn("text-xs font-medium", enabled ? "text-foreground" : "text-muted-foreground")}>{label}</span>
    </label>
  )
}

/* ───── Divider ───── */
function Divider() {
  return <div className="h-px bg-border/50" />
}

/* ───── Status Indicator ───── */
function StatusIndicator({ status, label }: { status: "connected" | "disconnected" | "loading"; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn(
        "h-2 w-2 rounded-full",
        status === "connected" && "bg-success status-dot-pulse",
        status === "disconnected" && "bg-destructive",
        status === "loading" && "bg-warning animate-pulse"
      )} />
      <span className={cn(
        "text-xs font-medium",
        status === "connected" && "text-success",
        status === "disconnected" && "text-destructive",
        status === "loading" && "text-warning"
      )}>{label}</span>
    </div>
  )
}

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
  action,
}: {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  accent?: string
  action?: ReactNode
}) {
  return (
    <div className={cn(
      "rounded-[1.75rem] border border-border/50 bg-secondary/70 p-5 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_90px_-48px_rgba(15,23,42,0.24)]",
      accent,
    )}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/50 text-foreground",
              accent || "bg-primary/10 text-primary"
            )}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-muted-foreground">{title}</p>
              <p className="text-2xl font-semibold text-foreground">{value}</p>
            </div>
          </div>
          {description ? <p className="text-xs leading-6 text-muted-foreground">{description}</p> : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </div>
  )
}

/* ───── TextInput ───── */
function TextInput({ value, onChange, placeholder, className, mono = false }: {
  value: string
  onChange: (val: string) => void
  placeholder?: string
  className?: string
  mono?: boolean
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(
        "h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all duration-200 hover:border-primary/30",
        mono && "font-mono text-xs",
        className
      )}
    />
  )
}

/* ───── NumberInput ───── */
function NumberInput({ value, onChange, placeholder, className }: {
  value: string
  onChange: (val: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={cn(
        "h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all duration-200 hover:border-primary/30 font-mono",
        className
      )}
    />
  )
}

/* ───── FieldLabel ───── */
function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{children}</span>
}

/* ═══════════════════════════════════════════════════════ */
/*              MAIN SETTINGS PAGE                        */
/* ═══════════════════════════════════════════════════════ */

export function SettingsPage() {
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle")
  const [pathPulse, setPathPulse] = useState(false)
  const [ollamaModels, setOllamaModels] = useState<{ value: string; label: string }[]>([{ value: "llama3", label: "llama3" }])
  const [ollamaConnected, setOllamaConnected] = useState<"connected" | "disconnected" | "loading">("loading")
  const [aiBrainStatus, setAiBrainStatus] = useState<{
    ollama_available: boolean
    ollama_models: string[]
    ollama_active_model: string
    cloud_enabled: boolean
    any_available: boolean
  } | null>(null)
  const [ttsVoices, setTtsVoices] = useState<{ id: string; name: string; engine: string; language?: string }[]>([])
  const [ttsEngineOptions, setTtsEngineOptions] = useState<{ value: string; label: string }[]>([
    { value: "kokoro-tts", label: "Kokoro TTS" },
    { value: "kyutai", label: "Kyutai Pocket TTS" },
    { value: "chatterbox", label: "Chatterbox TTS" },
    { value: "piper-tts", label: "Piper Neural TTS" },
    { value: "coqui-tts", label: "Coqui TTS (XTTS)" },
    { value: "edge-tts", label: "Microsoft Edge TTS" },
    { value: "gtts", label: "Google TTS (gTTS)" },
    { value: "windows_sapi", label: "Windows SAPI TTS" },
    { value: "elevenlabs", label: "ElevenLabs (Cloud)" },
    { value: "openai-tts", label: "OpenAI TTS (Cloud)" },
  ])
  const [ttsAdvancedStatus, setTtsAdvancedStatus] = useState<{
    strict_tts_engine: boolean
    allow_tts_fallback: boolean
    voice_cloning_engines: Array<{ key: string; name: string }>
    emotion_profiles: Record<string, unknown>
    quality: Record<string, unknown>
    community_sync: Record<string, unknown>
    monitoring: Record<string, unknown>
    gpu: Record<string, unknown>
    language_count: number
  } | null>(null)
  const [whisperModels, setWhisperModels] = useState<{ value: string; label: string }[]>([])
  const [whisperLanguages, setWhisperLanguages] = useState<{ value: string; label: string }[]>([])
  const [storageStats, setStorageStats] = useState<{ temp_human?: string; log_human?: string; cache_human?: string; model_cache_human?: string; total_human?: string } | null>(null)
  const [storageBusy, setStorageBusy] = useState(false)
  const [previewText, setPreviewText] = useState("This is Cygnova TTS preview. Voice, speed, and pitch should match final dubbing output.")
  const [previewState, setPreviewState] = useState<"idle" | "loading" | "ok" | "error">("idle")
  const [previewError, setPreviewError] = useState("")
  const [previewMeta, setPreviewMeta] = useState<{ engineUsed?: string; fallbackUsed?: boolean; fallbackReason?: string } | null>(null)
  const [aiRepairEnabled, setAiRepairEnabled] = useState(false) // CYGNOVA FIX: AI auto-repair toggle
  const [logPath, setLogPath] = useState("")
  const [logTail, setLogTail] = useState("")
  const [logLoading, setLogLoading] = useState(false)
  const [logSessions, setLogSessions] = useState<Array<{ name: string; size_bytes: number }>>([])
  const [bgmPreviewCount, setBgmPreviewCount] = useState(0)
  const [bgmPreviewFiles, setBgmPreviewFiles] = useState<Array<{ name: string; path: string }>>([])
  const [bgmPreviewBusy, setBgmPreviewBusy] = useState(false)
  const [hubAssets, setHubAssets] = useState<Array<{ name: string; path: string; ext: string; size_bytes: number }>>([])
  const [hubPresets, setHubPresets] = useState<Record<string, any>>({})
  const [hubRuns, setHubRuns] = useState<Array<{
    run_id: string
    mode: string
    status: string
    created_at: string
    output_file?: string
    target_lang?: string
    tts_engine?: string
    fallback_used?: boolean
  }>>([])
  const [hubPresetName, setHubPresetName] = useState("balanced_pro")
  const [hubPresetDesc, setHubPresetDesc] = useState("")
  const [hubSelectedPreset, setHubSelectedPreset] = useState("")
  const [hubExportJson, setHubExportJson] = useState("")
  const [hubImportJson, setHubImportJson] = useState("")
  const [hubBusy, setHubBusy] = useState(false)
  const [hubMessage, setHubMessage] = useState("")
  const [repairSuggestions, setRepairSuggestions] = useState<Array<{ id: string; title: string; reason: string }>>([])
  const [repairBusy, setRepairBusy] = useState(false)
  const [repairMessage, setRepairMessage] = useState("")
  const [releaseBusy, setReleaseBusy] = useState(false)
  const [releasePath, setReleasePath] = useState("")
  const [releaseReportText, setReleaseReportText] = useState("")
  const [releaseMessage, setReleaseMessage] = useState("")
  const [diag, setDiag] = useState<any>(null)
  const [diagFallback, setDiagFallback] = useState<any>(null)
  const [voiceProfileName, setVoiceProfileName] = useState("custom_voice")
  const [voiceProfileFile, setVoiceProfileFile] = useState<File | null>(null)
  const [voiceProfiles, setVoiceProfiles] = useState<Array<{
    id: string;
    name: string;
    path?: string;
    emotion?: {
      style?: string;
      energy?: number;
      warmth?: number;
      pace?: number;
      pitch?: number;
      expressiveness?: number;
      language?: string;
    };
  }>>([])
  const [voiceStyle, setVoiceStyle] = useState("neutral")
  const [voiceEnergy, setVoiceEnergy] = useState(0.5)
  const [voiceWarmth, setVoiceWarmth] = useState(0.5)
  const [voicePace, setVoicePace] = useState(1.0)
  const [voicePitch, setVoicePitch] = useState(1.0)
  const [voiceExpressiveness, setVoiceExpressiveness] = useState(0.5)
  const [voiceProfileBusy, setVoiceProfileBusy] = useState(false)
  const [voiceProfileMessage, setVoiceProfileMessage] = useState("")
  const [cloneStep, setCloneStep] = useState(1)
  const [cloneEngine, setCloneEngine] = useState("coqui-tts")
  const [cloneProfiles, setCloneProfiles] = useState<Array<{ id: string; name: string; path: string }>>([])
  const [cloneBusy, setCloneBusy] = useState(false)
  const [cloneMessage, setCloneMessage] = useState("")
  const [resumeJobs, setResumeJobs] = useState<Array<{ job_id: string; video_path: string; resume_stage?: string; progress?: any }>>([])
  const [resumeBusy, setResumeBusy] = useState(false)
  const [resumeMessage, setResumeMessage] = useState("")
  const resumeEnabled = true
  const scheduleConfigUpdate = useDebouncedConfigUpdate(500)
  const loadReadinessSummary = async () => {
    const res = await nexusApi.getReleaseReadinessSummary()
    const md = (res as any)?.latest_markdown || {}
    const js = (res as any)?.latest_json || {}
    const td = (res as any)?.latest_task_diagnostics || {}

    if ((md as any)?.found) {
      setReleasePath(String((md as any)?.path || ""))
      setReleaseReportText(String((md as any)?.text || ""))
    } else {
      setReleasePath("")
      setReleaseReportText("")
    }

    setDiag(td)
    if ((td as any)?.status !== "ok") {
      const rt = (js as any)?.payload?.runtime || {}
      setDiagFallback({
        status: (js as any)?.status,
        source: rt?.source_path,
        dubbed: rt?.dubbed_path,
        mean_db: rt?.volume?.mean_db,
        gates: {
          duration_delta_le_0_20: rt?.gate_duration_delta_le_0_20,
          mean_volume_ge_m20: rt?.gate_mean_volume_ge_m20,
          single_audio_stream: rt?.gate_audio_single_stream,
          sample_rate_48k: rt?.gate_sample_rate_48k,
          stereo: rt?.gate_stereo,
        },
      })
    } else {
      setDiagFallback(null)
    }
  }

  const [s, setS] = useState({
    // General Download
    default_output_dir: "downloads",
    default_quality: "Best",
    max_concurrent_downloads: 3,
    max_threads: 8,
    rate_limit: 0,

    // Auto Subtitles
    auto_subtitle: true,
    premium_modern_subtitles: true,
    preferred_subtitle_langs: ["en"],
    whisper_model: "base",
    whisper_vad_enabled: true,
    whisper_vad_threshold: 0.25,
    whisper_vad_auto_retry: true,

    // Auto Dubbing
    auto_dub: false,
    dubbing_pipeline_v2_enabled: true,
    domain_detector_enabled: true,
    ai_translation_cleanup_enabled: true,
    ai_script_optimizer_enabled: true,
    language_auto_detect: true,
    dubbing_ws_widget_enabled: true,
    kokoro_singleton_enabled: true,
    keep_transcript: false,
    keep_audio: false,
    keep_original_video: true,
    keep_original_subtitle: true,
    default_dub_language: "en",
    auto_character_selection: false,

    // Emotion Detection
    emotion_detection: false,
    emotion_sensitivity: [1.0],

    // TTS Engine
    tts_engine: "kokoro-tts",
    dubbing_voice: "en-US-AriaNeural",
    strict_tts_engine: true,
    allow_tts_fallback: false,
    tts_speed: [1.0],
    tts_pitch: [1.0],
    tts_volume: 1.0,
    bgm_volume: 0.12,
    bgm_mode: "auto",
    output_lufs: -16.0,
    silence_trim_enabled: true,
    auto_normalize: true,
    custom_bgm_enabled: false,
    custom_bgm_folder: "",
    custom_bgm_mode: "auto_select",
    custom_bgm_volume: 0.12,
    bgm_fade_in_ms: 500,
    bgm_fade_out_ms: 1000,
    parallel_tts: true,
    parallel_tts_workers: 3,
    cache_whisper_model: true,
    reuse_existing_srt: true,
    tts_single_voice_mode: {
      enabled: true,
      selected_engine: "kokoro-tts",
      allow_fallback: false,
      fallback_engines: ["kyutai", "kokoro", "gtts"],
    },

    // Local AI / Ollama
    ollama_enabled: true,
    ollama_endpoint: "http://localhost:11434",
    ollama_model: "llama3",
    whisper_device: "cuda",
    whisper_quantization: "float16",
    whisper_batch_size: 16,

    // Browser Auth
    use_cookies: false,
    browser: "chrome",
    cookie_status: "disconnected",

    // Network
    proxy_enabled: false,
    proxy_url: "",
    user_agent: "default",
    retry_count: 3,
    timeout: 60,

    // Advanced
    gpu_acceleration: true,
    hardware_decoding: true,
    performance_profile: "balanced",
    power_profile: "auto",
    launch_on_startup: false,
    minimize_to_tray: false,
    sound_notif: true,
    desktop_notif: true,
    auto_update: true,
    debug_mode: false,
    experimental_features: false,
    log_level: "info",
    enable_logging: true,
    log_single_file: true,
    log_max_size_mb: 8,
    log_retention_days: 3,
    log_keep_files: 1,
    cache_size: "0 GB",
    auto_cleanup: {
      logs_enabled: true,
      logs_max_age_days: 7,
      downloads_temp_enabled: true,
      post_dub_cleanup: true,
      keep_subtitle_with_dub: true,
    },
  })

  useEffect(() => {
    nexusApi.getConfig().then(data => {
      const cfg = data || {}
      const whisperCfg = (cfg as any)?.whisper || {}
      const normalizedSingleVoice = normalizeSingleVoiceConfig((cfg as any)?.tts_single_voice_mode)
      const normalizedCleanup = normalizeAutoCleanup((cfg as any)?.auto_cleanup)
      setS(prev => ({
        ...prev,
        ...cfg,
        whisper_vad_enabled: typeof whisperCfg.vad_enabled === "boolean" ? whisperCfg.vad_enabled : prev.whisper_vad_enabled,
        whisper_vad_threshold: Number.isFinite(Number(whisperCfg.vad_threshold))
          ? Number(whisperCfg.vad_threshold)
          : prev.whisper_vad_threshold,
        whisper_vad_auto_retry: typeof whisperCfg.vad_auto_retry === "boolean" ? whisperCfg.vad_auto_retry : prev.whisper_vad_auto_retry,
        tts_engine: resolveEngineValue(String(cfg?.tts_engine || prev.tts_engine || "kokoro-tts")),
        strict_tts_engine: typeof (cfg as any)?.strict_tts_engine === "boolean" ? Boolean((cfg as any).strict_tts_engine) : prev.strict_tts_engine,
        allow_tts_fallback: typeof (cfg as any)?.allow_tts_fallback === "boolean" ? Boolean((cfg as any).allow_tts_fallback) : prev.allow_tts_fallback,
        tts_single_voice_mode: normalizedSingleVoice,
        auto_cleanup: normalizedCleanup,
      }))
      nexusApi.getCurrentLogPath().then((r: any) => {
        setLogPath(String(r?.path || ""))
      }).catch(() => {})
      nexusApi.getTtsStatus().then((status: any) => {
        const installed: string[] = Array.isArray(status?.engines) ? status.engines : []
        if (installed.length > 0) {
          setTtsEngineOptions(
            installed.map((label) => ({ value: resolveEngineValue(String(label)), label: String(label) }))
          )
        }
        if (status?.selected) {
          setS((prev) => ({
            ...prev,
            strict_tts_engine: typeof status?.selected?.strict_tts_engine === "boolean" ? Boolean(status.selected.strict_tts_engine) : prev.strict_tts_engine,
            allow_tts_fallback: typeof status?.selected?.allow_tts_fallback === "boolean" ? Boolean(status.selected.allow_tts_fallback) : prev.allow_tts_fallback,
          }))
        }
      }).catch(() => {})
      nexusApi.getTtsAdvancedStatus().then((status: any) => {
        setTtsAdvancedStatus(status || null)
      }).catch(() => {})
      // CYGNOVA FIX: load voices on mount
      const initialEngine = resolveEngineValue(String(cfg?.tts_engine || "kokoro-tts"));
      nexusApi.getVoicesList(initialEngine).then((rows) => {
        const mapped = (rows || []).map((voice: any) => ({
          id: String(voice?.id || ""),
          name: String(voice?.name || voice?.id || "unknown"),
          engine: resolveEngineLabel(initialEngine),
          language: "",
        })).filter((voice: any) => voice.id);
        setTtsVoices(mapped);
      }).catch(() => {});
    })
  }, [])


  useEffect(() => {
    let active = true
    const refresh = async () => {
      try {
        const res = await nexusApi.getLatestTaskDiagnostics()
        if (!active) return
        setDiag(res)
        if (res?.status !== "ok") {
          const latest = await nexusApi.getLatestReleaseReadinessJson()
          if (!active) return
          const rt = (latest as any)?.payload?.runtime || {}
          setDiagFallback({
            status: (latest as any)?.status,
            source: rt?.source_path,
            dubbed: rt?.dubbed_path,
            mean_db: rt?.volume?.mean_db,
            gates: {
              duration_delta_le_0_20: rt?.gate_duration_delta_le_0_20,
              mean_volume_ge_m20: rt?.gate_mean_volume_ge_m20,
              single_audio_stream: rt?.gate_audio_single_stream,
              sample_rate_48k: rt?.gate_sample_rate_48k,
              stereo: rt?.gate_stereo,
            },
          })
        } else {
          setDiagFallback(null)
        }
      } catch {
        // noop
      }
    }
    refresh()
    const id = window.setInterval(refresh, 10000)
    return () => {
      active = false
      window.clearInterval(id)
    }
  }, [])


  useEffect(() => {
    let active = true
    nexusApi.getAiRepairSuggestions()
      .then((res: any) => {
        if (!active) return
        const rows = Array.isArray(res?.suggestions) ? res.suggestions : []
        setRepairSuggestions(rows.map((x: any) => ({
          id: String(x?.id || ""),
          title: String(x?.title || x?.id || "Suggestion"),
          reason: String(x?.reason || ""),
        })).filter((x: any) => x.id))
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    nexusApi.listVoiceProfiles(String(s.tts_engine || ""))
      .then((res: any) => {
        if (!active) return
        const rows = Array.isArray(res?.profiles) ? res.profiles : []
        setVoiceProfiles(rows.map((x: any) => ({
          id: String(x?.id || x?.path || ""),
          name: String(x?.name || x?.file || "voice"),
          path: String(x?.path || ""),
        })).filter((x: any) => x.id))
      })
      .catch(() => setVoiceProfiles([]))
    return () => { active = false }
  }, [s.tts_engine])

  useEffect(() => {
    refreshResumeJobs()
  }, [])

  useEffect(() => {
    refreshCloneProfiles(cloneEngine)
  }, [cloneEngine])

  useEffect(() => {
    let active = true
    const loadWhisper = async () => {
      try {
        const [modelsRes, langsRes] = await Promise.all([
          nexusApi.getWhisperModels(),
          nexusApi.getDubbingLanguages(),
        ])
        if (!active) return
        const models = Array.isArray(modelsRes?.installed_models) ? modelsRes.installed_models : []
        setWhisperModels(models.map((m: string) => ({ value: String(m), label: String(m) })))
        const langs = Array.isArray(langsRes?.languages) ? langsRes.languages : []
        setWhisperLanguages(
          langs.map((l: any) => ({
            value: String(l.code || ""),
            label: String(l.name || l.code || ""),
          })).filter((l: any) => l.value)
        )
      } catch {
        if (!active) return
        setWhisperModels([])
        setWhisperLanguages([])
      }
    }

    const loadStorage = async () => {
      try {
        const stats = await nexusApi.getStorageStats()
        if (!active) return
        setStorageStats({
          temp_human: stats?.temp_human,
          log_human: stats?.log_human,
          cache_human: stats?.cache_human,
          model_cache_human: stats?.model_cache_human,
          total_human: stats?.total_human,
        })
        if (stats?.total_human) {
          setS((p) => ({ ...p, cache_size: stats.total_human }))
        }
      } catch {
        if (!active) return
        setStorageStats(null)
      }
    }

    loadWhisper()
    loadStorage()
    const id = window.setInterval(loadStorage, 15000)
    return () => {
      active = false
      window.clearInterval(id)
    }
  }, [])

  const refreshOllamaStatus = () => {
    setOllamaConnected("loading")
    return nexusApi.getOllamaStatus()
      .then((status) => {
        const list = Array.isArray(status?.models) ? status.models : []
        const normalized: Array<{ value: string; label: string }> = list
          .map((m: any) => String(typeof m === "string" ? m : m?.name || m?.model || "").trim())
          .filter(Boolean)
          .map((name: string) => ({ value: name, label: name }))
        if (normalized.length > 0) {
          setOllamaModels(normalized)
          setOllamaConnected("connected")
          setS((prev) => {
            if (!normalized.some((x: { value: string }) => x.value === prev.ollama_model)) {
              nexusApi.updateConfig({ ollama_model: normalized[0].value }).catch(() => { })
              return { ...prev, ollama_model: normalized[0].value }
            }
            return prev
          })
        } else {
          setOllamaConnected("disconnected")
        }
      })
      .catch(() => {
        setOllamaConnected("disconnected")
      })
  }

  useEffect(() => {
    let active = true
    refreshOllamaStatus().finally(() => {
      if (!active) return
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    nexusApi.getAiBrainStatus()
      .then((data: any) => {
        if (!active) return
        setAiBrainStatus({
          ollama_available: Boolean(data?.ollama_available),
          ollama_models: Array.isArray(data?.ollama_models) ? data.ollama_models : [],
          ollama_active_model: String(data?.ollama_active_model || ""),
          cloud_enabled: Boolean(data?.cloud_enabled),
          any_available: Boolean(data?.any_available),
        })
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    fetch('/api/ai/repair/status')
      .then((r) => r.json())
      .then((d) => { if (active) setAiRepairEnabled(Boolean(d?.enabled)) })
      .catch(() => {})
    return () => { active = false }
  }, [])

  useEffect(() => {
    nexusApi.getVoicesList(s.tts_engine)
      .then((rows) => {
        const mapped = (rows || []).map((v: any) => ({
          id: String(v?.id || ""),
          name: String(v?.name || v?.id || "unknown"),
          engine: resolveEngineLabel(String(s.tts_engine)),
          language: "",
        })).filter((v: any) => v.id)
        setTtsVoices(mapped)
      })
      .catch(() => setTtsVoices([]))
  }, [s.tts_engine])

  useEffect(() => {
    let active = true
    nexusApi.getTtsAdvancedStatus()
      .then((status: any) => {
        if (!active) return
        setTtsAdvancedStatus(status || null)
      })
      .catch(() => {
        if (!active) return
        setTtsAdvancedStatus(null)
      })
    return () => { active = false }
  }, [s.tts_engine, s.strict_tts_engine, s.allow_tts_fallback])

  useEffect(() => {
    if (!s.custom_bgm_enabled || !String(s.custom_bgm_folder || "").trim()) {
      setBgmPreviewCount(0)
      setBgmPreviewFiles([])
      return
    }
    refreshBgmPreview()
  }, [s.custom_bgm_enabled, s.custom_bgm_folder])

  useEffect(() => {
    let active = true
    const run = async () => {
      try {
        const [assetsRes, presetsRes, runsRes] = await Promise.all([
          nexusApi.getHubAssets(),
          nexusApi.getHubPresets(),
          nexusApi.getHubRuns(20),
        ])
        if (!active) return
        const assets = Array.isArray((assetsRes as any)?.items) ? (assetsRes as any).items : []
        setHubAssets(
          assets.slice(0, 20).map((x: any) => ({
            name: String(x?.name || ""),
            path: String(x?.path || ""),
            ext: String(x?.ext || ""),
            size_bytes: Number(x?.size_bytes || 0),
          }))
        )
        const presets = (presetsRes as any)?.presets
        if (presets && typeof presets === "object") {
          setHubPresets(presets)
          const names = Object.keys(presets)
          if (names.length > 0 && !hubSelectedPreset) {
            setHubSelectedPreset(names[0])
          }
        }
        const runs = Array.isArray((runsRes as any)?.runs) ? (runsRes as any).runs : []
        setHubRuns(runs.map((x: any) => ({
          run_id: String(x?.run_id || ""),
          mode: String(x?.mode || ""),
          status: String(x?.status || ""),
          created_at: String(x?.created_at || ""),
          output_file: String(x?.output_file || ""),
          target_lang: String(x?.target_lang || ""),
          tts_engine: String(x?.tts_engine || ""),
          fallback_used: Boolean(x?.fallback_used),
        })))
      } catch {
        if (!active) return
      }
    }
    run()
    return () => { active = false }
  }, [])

  const u = (key: string, value: any) => {
    setS((p) => {
      const newState = { ...p, [key]: value }
      // CYGNOVA FIX: debounce all settings writes to reduce request churn and aborted noise.
      if (key === "dubbing_voice") {
        scheduleConfigUpdate({ [key]: value, tts_voice: value })
      } else {
        scheduleConfigUpdate({ [key]: value })
      }
      return newState
    })
  }

  const updateWhisperVAD = (partial: { vad_enabled?: boolean; vad_threshold?: number; vad_auto_retry?: boolean }) => {
    setS((p) => {
      const next = {
        ...p,
        whisper_vad_enabled: partial.vad_enabled ?? p.whisper_vad_enabled,
        whisper_vad_threshold: partial.vad_threshold ?? p.whisper_vad_threshold,
        whisper_vad_auto_retry: partial.vad_auto_retry ?? p.whisper_vad_auto_retry,
      }
      scheduleConfigUpdate({
        whisper: {
          vad_enabled: next.whisper_vad_enabled,
          vad_threshold: next.whisper_vad_threshold,
          vad_auto_retry: next.whisper_vad_auto_retry,
        },
      })
      return next
    })
  }

  const updateSingleVoice = (partial: Record<string, any>) => {
    setS((p: any) => {
      const current = normalizeSingleVoiceConfig(p?.tts_single_voice_mode)
      const next = { ...current, ...partial }
      if (Array.isArray(next.fallback_engines)) {
        next.fallback_engines = next.fallback_engines
          .map((x: any) => resolveEngineValue(String(x || "").replace(/_/g, "-")))
          .filter(Boolean)
      }
      const selected = resolveEngineValue(String(next.selected_engine || "edge-tts").replace(/_/g, "-"))
      next.selected_engine = selected
      if (Array.isArray(next.fallback_engines)) {
        next.fallback_engines = next.fallback_engines.filter((x: string) => x !== selected)
      }
      scheduleConfigUpdate({ tts_single_voice_mode: next })
      return { ...p, tts_single_voice_mode: next }
    })
  }

  const handleAutoSubtitleSetting = (enabled: boolean) => {
    if (enabled) {
      setS((p) => ({ ...p, auto_subtitle: true, auto_dub: false }))
      nexusApi.updateConfig({ auto_subtitle: true, auto_dub: false })
      return
    }
    u("auto_subtitle", false)
  }

  const handleAutoDubSetting = (enabled: boolean) => {
    if (enabled) {
      setS((p) => ({ ...p, auto_dub: true, auto_subtitle: false }))
      nexusApi.updateConfig({ auto_dub: true, auto_subtitle: false })
      return
    }
    u("auto_dub", false)
  }

  const triggerPathPulse = () => {
    setPathPulse(true)
    window.setTimeout(() => setPathPulse(false), 360)
  }

  const handleSelectDefaultPath = async () => {
    try {
      if (navigator.vibrate) {
        navigator.vibrate(10)
      }
      triggerPathPulse()
      const result = await nexusApi.selectFolder(s.default_output_dir)
      if (result?.status === "ok" && result.path) {
        u("default_output_dir", result.path)
      }
    } catch (err) {
      console.warn("Default path selection failed:", err)
    }
  }

  const refreshBgmPreview = async () => {
    setBgmPreviewBusy(true)
    try {
      const preview = await nexusApi.previewBgmFolder()
      const files = Array.isArray(preview?.files) ? preview.files : []
      setBgmPreviewCount(Number(preview?.count || files.length || 0))
      setBgmPreviewFiles(files.slice(0, 8).map((f: any) => ({
        name: String(f?.name || ""),
        path: String(f?.path || ""),
      })))
    } catch {
      setBgmPreviewCount(0)
      setBgmPreviewFiles([])
    } finally {
      setBgmPreviewBusy(false)
    }
  }

  const handleSelectBgmFolder = async () => {
    try {
      const selected = await nexusApi.selectFolder(String(s.custom_bgm_folder || s.default_output_dir || ""))
      if (selected?.status === "ok" && selected?.path) {
        const path = String(selected.path)
        await nexusApi.setBgmFolder(path)
        u("custom_bgm_folder", path)
        refreshBgmPreview()
      }
    } catch (err) {
      console.warn("BGM folder selection failed:", err)
    }
  }

  const handleClearCache = async () => {
    if (storageBusy) return
    setStorageBusy(true)
    try {
      const result = await nexusApi.cleanupStorage({ remove_logs_older_than_days: 7 })
      const after = result?.after || {}
      setStorageStats({
        temp_human: after.temp_human,
        log_human: after.log_human,
        cache_human: after.cache_human,
        model_cache_human: after.model_cache_human,
        total_human: after.total_human,
      })
      if (after.total_human) {
        u("cache_size", after.total_human)
      }
    } catch (err) {
      console.warn("Storage cleanup failed:", err)
    } finally {
      setStorageBusy(false)
    }
  }

  const handleReset = async () => {
    if (confirm("Are you sure you want to reset all settings to defaults?")) {
      const defaults = await nexusApi.resetConfig()
      setS(prev => ({ ...prev, ...defaults }))
    }
  }

  const handleSave = () => {
    setSaveState("saving")
    nexusApi.updateConfig(s)
      .then(() => setSaveState("saved"))
      .finally(() => {
        setTimeout(() => setSaveState("idle"), 1500)
      })
  }

  const handleLoadCookies = async () => {
    try {
      u("cookie_status", "loading")
      const response = await nexusApi.loadCookies(String(s.browser || "chrome"))
      if (response?.status === "ok") {
        setS((prev) => ({ ...prev, use_cookies: true, cookie_status: "connected" }))
        await nexusApi.updateConfig({ use_cookies: true, cookie_status: "connected", browser: s.browser })
      } else {
        u("cookie_status", "disconnected")
      }
    } catch {
      u("cookie_status", "error")
    }
  }

  const handleViewLogs = async () => {
    setLogLoading(true)
    try {
      const [pathRes, tailRes] = await Promise.all([
        nexusApi.getCurrentLogPath(),
        nexusApi.getCurrentLogTail(50),
      ])
      setLogPath(String(pathRes?.path || ""))
      setLogTail(String(tailRes?.text || ""))
      const sessions = await nexusApi.getLogSessions(10)
      const items = Array.isArray(sessions?.items) ? sessions.items : []
      setLogSessions(items.map((x: any) => ({ name: String(x?.name || ""), size_bytes: Number(x?.size_bytes || 0) })))
    } catch (err) {
      console.warn("Log view failed:", err)
      setLogTail("Failed to load logs.")
    } finally {
      setLogLoading(false)
    }
  }

  const handlePreviewTts = async () => {
    setPreviewError("")
    setPreviewMeta(null)
    setPreviewState("loading")
    try {
      const jsonPreview = await nexusApi.ttsPreview(
        String(s.tts_engine || "edge_tts"),
        String(s.dubbing_voice || ""),
        previewText,
        {
          strict_tts_engine: Boolean(s.strict_tts_engine),
          allow_tts_fallback: Boolean(s.allow_tts_fallback),
        }
      )
      if (jsonPreview?.status === "ok" && jsonPreview.audio_base64) {
        setPreviewMeta({
          engineUsed: String((jsonPreview as any).engine_used || ""),
          fallbackUsed: Boolean((jsonPreview as any).fallback_used),
          fallbackReason: String((jsonPreview as any).fallback_reason || ""),
        })
        const audio = new Audio(`data:${jsonPreview.mime || "audio/mpeg"};base64,${jsonPreview.audio_base64}`)
        await audio.play()
      } else {
        const blob = await nexusApi.previewTts({
          text: previewText,
          tts_engine: s.tts_engine,
          voice: s.dubbing_voice,
          target_lang: s.default_dub_language,
          speed: Number(s.tts_speed?.[0] ?? 1),
          pitch: Number(s.tts_pitch?.[0] ?? 1),
          emotion_detection: Boolean(s.emotion_detection),
          emotion_sensitivity: Number(s.emotion_sensitivity?.[0] ?? 1),
          strict_tts_engine: Boolean(s.strict_tts_engine),
          allow_tts_fallback: Boolean(s.allow_tts_fallback),
        })
        const audioUrl = URL.createObjectURL(blob)
        const audio = new Audio(audioUrl)
        audio.onended = () => URL.revokeObjectURL(audioUrl)
        await audio.play()
      }
      setPreviewState("ok")
    } catch (err: any) {
      setPreviewState("error")
      setPreviewError(String(err?.message || "Preview failed"))
    }
  }

  const refreshHub = async () => {
    const [assetsRes, presetsRes, runsRes] = await Promise.all([
      nexusApi.getHubAssets(),
      nexusApi.getHubPresets(),
      nexusApi.getHubRuns(20),
    ])
    const assets = Array.isArray((assetsRes as any)?.items) ? (assetsRes as any).items : []
    setHubAssets(
      assets.slice(0, 20).map((x: any) => ({
        name: String(x?.name || ""),
        path: String(x?.path || ""),
        ext: String(x?.ext || ""),
        size_bytes: Number(x?.size_bytes || 0),
      }))
    )
    const presets = (presetsRes as any)?.presets
    if (presets && typeof presets === "object") {
      setHubPresets(presets)
      const names = Object.keys(presets)
      if (names.length > 0 && (!hubSelectedPreset || !presets[hubSelectedPreset])) {
        setHubSelectedPreset(names[0])
      }
    }
    const runs = Array.isArray((runsRes as any)?.runs) ? (runsRes as any).runs : []
    setHubRuns(runs.map((x: any) => ({
      run_id: String(x?.run_id || ""),
      mode: String(x?.mode || ""),
      status: String(x?.status || ""),
      created_at: String(x?.created_at || ""),
      output_file: String(x?.output_file || ""),
      target_lang: String(x?.target_lang || ""),
      tts_engine: String(x?.tts_engine || ""),
      fallback_used: Boolean(x?.fallback_used),
    })))
  }

  const handleSaveHubPreset = async () => {
    const name = String(hubPresetName || "").trim()
    if (!name) {
      setHubMessage("Preset name required")
      return
    }
    setHubBusy(true)
    try {
      await nexusApi.saveHubPreset({
        name,
        description: String(hubPresetDesc || "").trim(),
        config: s as any,
      })
      await refreshHub()
      setHubSelectedPreset(name)
      setHubMessage(`Preset saved: ${name}`)
    } catch (err: any) {
      setHubMessage(String(err?.message || "Preset save failed"))
    } finally {
      setHubBusy(false)
    }
  }

  const handleApplyHubPreset = async () => {
    const name = String(hubSelectedPreset || "").trim()
    if (!name) return
    setHubBusy(true)
    try {
      await nexusApi.applyHubPreset(name)
      const cfg = await nexusApi.getConfig()
      setS((prev) => ({ ...prev, ...(cfg || {}) }))
      setHubMessage(`Preset applied: ${name}`)
    } catch (err: any) {
      setHubMessage(String(err?.message || "Preset apply failed"))
    } finally {
      setHubBusy(false)
    }
  }

  const handleExportHubProject = async () => {
    setHubBusy(true)
    try {
      const exported = await nexusApi.exportHubProject()
      setHubExportJson(JSON.stringify(exported, null, 2))
      setHubMessage("Project exported")
    } catch (err: any) {
      setHubMessage(String(err?.message || "Project export failed"))
    } finally {
      setHubBusy(false)
    }
  }

  const handleImportHubProject = async () => {
    const raw = String(hubImportJson || "").trim()
    if (!raw) {
      setHubMessage("Paste project JSON first")
      return
    }
    setHubBusy(true)
    try {
      const parsed = JSON.parse(raw)
      await nexusApi.importHubProject({
        name: String(parsed?.name || "imported_project"),
        config: (parsed?.config && typeof parsed.config === "object") ? parsed.config : undefined,
        presets: (parsed?.presets && typeof parsed.presets === "object") ? parsed.presets : undefined,
        runs: Array.isArray(parsed?.runs) ? parsed.runs : undefined,
      })
      const cfg = await nexusApi.getConfig()
      setS((prev) => ({ ...prev, ...(cfg || {}) }))
      await refreshHub()
      setHubMessage("Project imported")
    } catch (err: any) {
      setHubMessage(String(err?.message || "Project import failed"))
    } finally {
      setHubBusy(false)
    }
  }

  const refreshRepairSuggestions = async () => {
    setRepairBusy(true)
    try {
      const res = await nexusApi.getAiRepairSuggestions()
      const rows = Array.isArray((res as any)?.suggestions) ? (res as any).suggestions : []
      setRepairSuggestions(rows.map((x: any) => ({
        id: String(x?.id || ""),
        title: String(x?.title || x?.id || "Suggestion"),
        reason: String(x?.reason || ""),
      })).filter((x: any) => x.id))
      setRepairMessage(`Suggestions: ${rows.length}`)
    } catch (err: any) {
      setRepairMessage(String(err?.message || "Failed to refresh suggestions"))
    } finally {
      setRepairBusy(false)
    }
  }

  const applyRepairSuggestion = async (id: string) => {
    if (!id) return
    setRepairBusy(true)
    try {
      await nexusApi.applyAiRepairSuggestion(id)
      const cfg = await nexusApi.getConfig()
      setS((prev) => ({ ...prev, ...(cfg || {}) }))
      setRepairMessage(`Applied: ${id}`)
      await refreshRepairSuggestions()
    } catch (err: any) {
      setRepairMessage(String(err?.message || "Repair apply failed"))
    } finally {
      setRepairBusy(false)
    }
  }

  const applyAllRepairSuggestions = async () => {
    setRepairBusy(true)
    try {
      const res = await nexusApi.applyAllAiRepairs()
      const cfg = await nexusApi.getConfig()
      setS((prev) => ({ ...prev, ...(cfg || {}) }))
      setRepairMessage(`Applied ${Number((res as any)?.count || 0)} suggestions`)
      await refreshRepairSuggestions()
    } catch (err: any) {
      setRepairMessage(String(err?.message || "Apply-all failed"))
    } finally {
      setRepairBusy(false)
    }
  }

  const refreshVoiceProfiles = async () => {
    setVoiceProfileBusy(true)
    try {
      const res = await nexusApi.listVoiceProfiles(String(s.tts_engine || ""))
      const rows = Array.isArray((res as any)?.profiles) ? (res as any).profiles : []
      setVoiceProfiles(rows.map((x: any) => ({
        id: String(x?.id || x?.path || ""),
        name: String(x?.name || x?.file || "voice"),
        path: String(x?.path || ""),
        emotion: (x?.emotion && typeof x.emotion === "object") ? x.emotion : {},
      })).filter((x: any) => x.id))
      setVoiceProfileMessage(`Profiles: ${rows.length}`)
    } catch (err: any) {
      setVoiceProfileMessage(String(err?.message || "Failed to refresh profiles"))
    } finally {
      setVoiceProfileBusy(false)
    }
  }

  const refreshCloneProfiles = async (engine: string) => {
    setCloneBusy(true)
    try {
      const res = await nexusApi.listVoiceProfiles(String(engine || ""))
      const rows = Array.isArray((res as any)?.profiles) ? (res as any).profiles : []
      setCloneProfiles(rows.map((x: any) => ({
        id: String(x?.id || x?.path || ""),
        name: String(x?.name || x?.file || "voice"),
        path: String(x?.path || ""),
      })).filter((x: any) => x.id))
    } catch (err: any) {
      setCloneMessage(String(err?.message || "Clone profile list failed"))
    } finally {
      setCloneBusy(false)
    }
  }

  const refreshResumeJobs = async () => {
    setResumeBusy(true)
    try {
      const res = await nexusApi.listDubbingCheckpoints()
      const rows = Array.isArray((res as any)?.checkpoints) ? (res as any).checkpoints : []
      setResumeJobs(rows.map((x: any) => ({
        job_id: String(x?.job_id || ""),
        video_path: String(x?.video_path || ""),
        resume_stage: String(x?.resume_stage || ""),
        progress: x?.progress,
      })).filter((x: any) => x.job_id))
      setResumeMessage(rows.length ? `Resumable jobs: ${rows.length}` : "No resumable jobs")
    } catch (err: any) {
      setResumeMessage(String(err?.message || "Resume list failed"))
    } finally {
      setResumeBusy(false)
    }
  }

  const handleClearHubRuns = async () => {
    setHubBusy(true)
    try {
      await nexusApi.clearHubRuns()
      await refreshHub()
      setHubMessage("Run history cleared")
    } catch (err: any) {
      setHubMessage(String(err?.message || "Run history clear failed"))
    } finally {
      setHubBusy(false)
    }
  }

  const handleVoiceProfileUpload = async () => {
    if (!voiceProfileFile) {
      setVoiceProfileMessage("Select a sample audio file first")
      return
    }
    setVoiceProfileBusy(true)
    try {
      await nexusApi.uploadVoiceProfile({
        engine: String(s.tts_engine || ""),
        profile_name: String(voiceProfileName || "custom_voice"),
        language: String(s.default_dub_language || "en"),
        style: String(voiceStyle || "neutral"),
        energy: Number(voiceEnergy),
        warmth: Number(voiceWarmth),
        pace: Number(voicePace),
        pitch: Number(voicePitch),
        expressiveness: Number(voiceExpressiveness),
        file: voiceProfileFile,
      })
      setVoiceProfileMessage("Voice profile uploaded")
      setVoiceProfileFile(null)
      await refreshVoiceProfiles()
    } catch (err: any) {
      setVoiceProfileMessage(String(err?.message || "Upload failed"))
    } finally {
      setVoiceProfileBusy(false)
    }
  }

  const handleVoiceProfileSelect = async (profilePath: string) => {
    if (!profilePath) return
    setVoiceProfileBusy(true)
    try {
      await nexusApi.selectVoiceProfile(String(s.tts_engine || ""), profilePath)
      u("dubbing_voice", profilePath)
      setVoiceProfileMessage("Voice profile selected")
    } catch (err: any) {
      setVoiceProfileMessage(String(err?.message || "Select failed"))
    } finally {
      setVoiceProfileBusy(false)
    }
  }

  const handleCloneUpload = async () => {
    if (!voiceProfileFile) {
      setCloneMessage("Select a sample audio file first")
      return
    }
    setCloneBusy(true)
    try {
      await nexusApi.uploadVoiceProfile({
        engine: String(cloneEngine || ""),
        profile_name: String(voiceProfileName || "custom_voice"),
        language: String(s.default_dub_language || "en"),
        style: String(voiceStyle || "neutral"),
        energy: Number(voiceEnergy),
        warmth: Number(voiceWarmth),
        pace: Number(voicePace),
        pitch: Number(voicePitch),
        expressiveness: Number(voiceExpressiveness),
        file: voiceProfileFile,
      })
      setCloneMessage("Voice clone uploaded")
      setVoiceProfileFile(null)
      await refreshCloneProfiles(cloneEngine)
      setCloneStep(4)
    } catch (err: any) {
      setCloneMessage(String(err?.message || "Clone upload failed"))
    } finally {
      setCloneBusy(false)
    }
  }

  const handleCloneActivate = async (profilePath: string) => {
    if (!profilePath) return
    setCloneBusy(true)
    try {
      await nexusApi.selectVoiceProfile(String(cloneEngine || ""), profilePath)
      u("tts_engine", String(cloneEngine || "coqui-tts"))
      u("dubbing_voice", profilePath)
      setCloneMessage("Voice clone activated")
    } catch (err: any) {
      setCloneMessage(String(err?.message || "Clone activation failed"))
    } finally {
      setCloneBusy(false)
    }
  }

  const handleResumeJob = async (jobId: string) => {
    if (!jobId) return
    if (!resumeEnabled) {
      setResumeMessage("Resume is unavailable in this build")
      return
    }
    setResumeBusy(true)
    try {
      await nexusApi.resumeDubbingCheckpoint(jobId)
      setResumeMessage(`Resume started for ${jobId}`)
      await refreshResumeJobs()
    } catch (err: any) {
      setResumeMessage(String(err?.message || "Resume failed"))
    } finally {
      setResumeBusy(false)
    }
  }

  const handleDiscardJob = async (jobId: string) => {
    if (!jobId) return
    setResumeBusy(true)
    try {
      await nexusApi.deleteDubbingCheckpoint(jobId)
      setResumeMessage(`Checkpoint removed: ${jobId}`)
      await refreshResumeJobs()
    } catch (err: any) {
      setResumeMessage(String(err?.message || "Checkpoint removal failed"))
    } finally {
      setResumeBusy(false)
    }
  }

  const handleVoiceProfileDelete = async (profilePath: string) => {
    if (!profilePath) return
    setVoiceProfileBusy(true)
    try {
      await nexusApi.deleteVoiceProfile(String(s.tts_engine || ""), profilePath)
      setVoiceProfileMessage("Voice profile deleted")
      await refreshVoiceProfiles()
    } catch (err: any) {
      setVoiceProfileMessage(String(err?.message || "Delete failed"))
    } finally {
      setVoiceProfileBusy(false)
    }
  }

  const refreshReleaseReadiness = async () => {
    try {
      await loadReadinessSummary()
      setReleaseMessage("Loaded latest report")
    } catch (err: any) {
      setReleaseMessage(String(err?.message || "Failed to load report"))
    }
  }

  const runReleaseReadiness = async () => {
    setReleaseBusy(true)
    setReleaseMessage("Running verification...")
    try {
      const res = await nexusApi.runReleaseReadiness()
      await loadReadinessSummary()
      setReleaseMessage((res as any)?.status === "ok" ? "Verification complete" : "Verification returned errors")
    } catch (err: any) {
      setReleaseMessage(String(err?.message || "Verification failed"))
    } finally {
      setReleaseBusy(false)
    }
  }

  const refreshDiagnostics = async () => {
    try {
      await loadReadinessSummary()
    } catch {
      // noop
    }
  }

  // CYGNOVA FIX: working AI repair toggle handler
  const handleAiRepairToggle = async (enabled: boolean) => {
    setAiRepairEnabled(enabled)
    try {
      await fetch('/api/ai/repair/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled }),
      })
    } catch (e) {
      console.error('AI Repair toggle failed:', e)
    }
  }

  const resolveEngineLabel = (engineValue: string) => {
    const normalized = String(engineValue || "").toLowerCase().replace(/\s+/g, "").replace(/-/g, "")
    const map: Record<string, string> = {
      "kokorotts": "Kokoro TTS",
      "kyutai": "Kyutai Pocket TTS",
      "kyutaipockettts": "Kyutai Pocket TTS",
      "chatterbox": "Chatterbox TTS",
      "chatterboxtts": "Chatterbox TTS",
      "pipertts": "Piper Neural TTS",
      "coquitts": "Coqui TTS (XTTS)",
      "xttsv2": "Coqui TTS (XTTS)",
      "edgetts": "Microsoft Edge TTS",
      "openaitts": "OpenAI TTS (Cloud)",
      "elevenlabs": "ElevenLabs (Cloud)",
      "gtts": "Google TTS (gTTS)",
      "windowssapi": "Windows SAPI TTS",
    }
    return map[normalized] || engineValue
  }

  const resolveEngineValue = (engineValue: string) => {
    const normalized = String(engineValue || "").toLowerCase().replace(/\s+/g, "").replace(/-/g, "")
    const map: Record<string, string> = {
      "kokorotts": "kokoro-tts",
      "kyutai": "kyutai",
      "kyutaipockettts": "kyutai",
      "chatterbox": "chatterbox",
      "chatterboxtts": "chatterbox",
      "pipertts": "piper-tts",
      "coquitts": "coqui-tts",
      "xttsv2": "coqui-tts",
      "edgetts": "edge-tts",
      "microsoftedgetts": "edge-tts",
      "openaitts": "openai-tts",
      "elevenlabs": "elevenlabs",
      "gtts": "gtts",
      "windowssapi": "windows_sapi",
    }
    return map[normalized] || engineValue
  }

  function normalizeSingleVoiceConfig(cfg: any) {
    const base = cfg && typeof cfg === "object" ? cfg : {}
    const fallback = Array.isArray(base.fallback_engines) ? base.fallback_engines : ["kyutai", "kokoro", "gtts"]
    const normalized = {
      enabled: Boolean(base.enabled ?? true),
      selected_engine: resolveEngineValue(String(base.selected_engine || "kokoro-tts").replace(/_/g, "-")),
      allow_fallback: Boolean(base.allow_fallback ?? false),
      fallback_engines: fallback.map((x: any) => resolveEngineValue(String(x || "").replace(/_/g, "-"))).filter(Boolean),
    }
    if (Array.isArray(normalized.fallback_engines)) {
      normalized.fallback_engines = normalized.fallback_engines.filter((x: string) => x !== normalized.selected_engine)
    }
    return normalized
  }

  function normalizeAutoCleanup(cfg: any) {
    if (typeof cfg === "boolean") {
      return {
        logs_enabled: cfg,
        logs_max_age_days: 7,
        downloads_temp_enabled: cfg,
        post_dub_cleanup: true,
        keep_subtitle_with_dub: true,
      }
    }
    const base = cfg && typeof cfg === "object" ? cfg : {}
    return {
      logs_enabled: Boolean(base.logs_enabled ?? true),
      logs_max_age_days: Number(base.logs_max_age_days ?? 7),
      downloads_temp_enabled: Boolean(base.downloads_temp_enabled ?? true),
      post_dub_cleanup: Boolean(base.post_dub_cleanup ?? true),
      keep_subtitle_with_dub: Boolean(base.keep_subtitle_with_dub ?? true),
    }
  }

  const activeEngineLabel = resolveEngineLabel(String(s.tts_engine))
  const singleVoiceCfg = normalizeSingleVoiceConfig((s as any).tts_single_voice_mode)
  const autoCleanupCfg = normalizeAutoCleanup((s as any).auto_cleanup)
  const singleVoiceOptions = ttsEngineOptions.length > 0 ? ttsEngineOptions : [
    { value: "edge-tts", label: "Microsoft Edge TTS" },
    { value: "kyutai", label: "Kyutai Pocket TTS" },
    { value: "kokoro-tts", label: "Kokoro TTS" },
    { value: "coqui-tts", label: "Coqui TTS (XTTS)" },
    { value: "gtts", label: "Google TTS (gTTS)" },
    { value: "windows_sapi", label: "Windows SAPI TTS" },
  ]
  const voicesForEngine = ttsVoices.filter((v) => v.engine === activeEngineLabel)
  const voiceOptions = voicesForEngine.length
    ? voicesForEngine.map((v) => ({ value: v.id, label: v.name }))
    : [{ value: String(s.dubbing_voice), label: String(s.dubbing_voice) }]
  const cloneReadyCount = Array.isArray(ttsAdvancedStatus?.voice_cloning_engines) ? ttsAdvancedStatus.voice_cloning_engines.length : 0
  const emotionProfileCount = ttsAdvancedStatus?.emotion_profiles ? Object.keys(ttsAdvancedStatus.emotion_profiles).length : 0
  const languageOptions = whisperLanguages.length > 0 ? whisperLanguages : [
    { value: "en", label: "English" },
    { value: "bn", label: "Bengali" },
    { value: "hi", label: "Hindi" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
  ]
  const monitoringHealth = String((ttsAdvancedStatus?.monitoring as any)?.current_health || "unknown")
  const learnedQualityRecords = Number((ttsAdvancedStatus?.quality as any)?.records_processed || 0)
  const communityPeers = Number((ttsAdvancedStatus?.community_sync as any)?.peers_registered || 0)
  const gpuLabel = String((ttsAdvancedStatus?.gpu as any)?.name || (ttsAdvancedStatus?.gpu as any)?.type || "CPU")

  useEffect(() => {
    if (s.auto_character_selection) return
    if (voicesForEngine.length === 0) return
    const exists = voicesForEngine.some((v) => v.id === s.dubbing_voice)
    if (!exists) {
      u("dubbing_voice", voicesForEngine[0].id)
    }
  }, [s.tts_engine, s.auto_character_selection, s.dubbing_voice, ttsVoices])

  let sectionDelay = 0
  const nextDelay = () => { sectionDelay += 60; return sectionDelay }

  return (
    <div className="p-6 lg:p-8 max-w-[960px]">
      <PageHeader title="System Settings" description="Configure downloads, dubbing, performance, checkpoint jobs, and runtime features in one polished dashboard." />

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <SummaryCard
          title="Active Engine"
          value={activeEngineLabel}
          description="Current TTS engine configured for dubbing and preview."
          icon={Cpu}
          action={
            <StatusIndicator
              status={ollamaConnected}
              label={ollamaConnected === "connected" ? "Runtime online" : ollamaConnected === "loading" ? "Checking..." : "Offline"}
            />
          }
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <SummaryCard
            title="Available Voices"
            value={voicesForEngine.length}
            description="Voices loaded for the currently selected engine."
            icon={Volume2}
            action={
              <Button variant="outline" size="sm" onClick={refreshVoiceProfiles} disabled={resumeBusy}>
                Refresh
              </Button>
            }
          />
          <SummaryCard
            title="Checkpoint Jobs"
            value={resumeJobs.length}
            description={resumeEnabled ? "Resumable job checkpoints detected." : "Checkpoints can still be managed."}
            icon={RotateCcw}
            action={
              <Button variant="outline" size="sm" onClick={refreshResumeJobs} disabled={resumeBusy}>
                {resumeBusy ? "Refreshing..." : "Refresh"}
              </Button>
            }
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-4">
        <SummaryCard
          title="Clone Engines"
          value={cloneReadyCount}
          description="Installed engines that can use custom voice samples."
          icon={Mic}
        />
        <SummaryCard
          title="Emotion Profiles"
          value={emotionProfileCount}
          description="Available emotional speech profiles for dubbing."
          icon={Brain}
        />
        <SummaryCard
          title="Language Grid"
          value={ttsAdvancedStatus?.language_count || whisperLanguages.length}
          description={`GPU path: ${gpuLabel}`}
          icon={Languages}
        />
        <SummaryCard
          title="Community Sync"
          value={communityPeers}
          description={`Quality records ${learnedQualityRecords} · Health ${monitoringHealth}`}
          icon={Library}
        />
      </div>

      <div className="space-y-4">

        {/* ═══ General Download ═══ */}
        <SectionCard
          title="General Download"
          icon={Download}
          description="Default quality, paths, and download limits"
          delay={nextDelay()}
        >
          <SettingRow label="Default Quality" description="Preferred video quality for all downloads">
            <Select
              value={s.default_quality}
              onChange={(v) => u("default_quality", v)}
              className="w-40"
              options={[
                { value: "Best", label: "Best" },
                { value: "2160p", label: "4K (2160p)" },
                { value: "1080p", label: "1080p" },
                { value: "720p", label: "720p" },
                { value: "480p", label: "480p" },
                { value: "audio", label: "Audio Only" },
                { value: "video", label: "Video Only" },
              ]}
            />
          </SettingRow>
          <SettingRow label="Default Path" description={s.default_output_dir}>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "text-primary hover:text-primary hover:bg-primary/10 text-xs font-semibold gap-1.5",
                pathPulse && "nexus-pulse-button"
              )}
              onClick={handleSelectDefaultPath}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Change
            </Button>
          </SettingRow>
          <Divider />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Concurrent Downloads</FieldLabel>
              <Select
                value={String(s.max_concurrent_downloads)}
                onChange={(v) => u("max_concurrent_downloads", parseInt(v))}
                options={[
                  { value: "1", label: "1" },
                  { value: "3", label: "3 (Default)" },
                  { value: "5", label: "5" },
                  { value: "10", label: "10" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Threads per Download</FieldLabel>
              <Select
                value={String(s.max_threads)}
                onChange={(v) => u("max_threads", parseInt(v))}
                options={[
                  { value: "4", label: "4 Threads" },
                  { value: "8", label: "8 Threads" },
                  { value: "16", label: "16 Threads" },
                  { value: "32", label: "32 Threads" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Speed Limit (MB/s)</FieldLabel>
              <NumberInput value={String(s.rate_limit)} onChange={(v) => u("rate_limit", parseInt(v))} placeholder="0 = unlimited" className="w-full" />
            </div>
          </div>
        </SectionCard>

        {/* ═══ Auto Subtitles ═══ */}
        <SectionCard
          title="Auto Subtitles"
          icon={Subtitles}
          description="Automatic subtitle generation with Whisper AI"
          delay={nextDelay()}
        >
          <SettingRow label="Enable Auto Subtitle Generation" description="Auto-generate subtitles for every download">
            <Toggle enabled={s.auto_subtitle} onChange={handleAutoSubtitleSetting} />
          </SettingRow>
          <SettingRow label="Premium Modern Subtitles (ASS)" description="Rich styled format with animations and effects" indent>
            <Toggle enabled={s.premium_modern_subtitles} onChange={(v) => u("premium_modern_subtitles", v)} />
          </SettingRow>
          <Divider />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Target Language</FieldLabel>
              <Select
                value={s.preferred_subtitle_langs[0] || "en"}
                onChange={(v) => u("preferred_subtitle_langs", [v])}
                options={[
                  { value: "auto", label: "Auto Detect" },
                  ...(whisperLanguages.length > 0
                    ? whisperLanguages
                    : [
                        { value: "en", label: "English" },
                        { value: "bn", label: "Bengali" },
                        { value: "hi", label: "Hindi" },
                        { value: "es", label: "Spanish" },
                        { value: "fr", label: "French" },
                        { value: "ja", label: "Japanese" },
                        { value: "ko", label: "Korean" },
                        { value: "zh", label: "Chinese" },
                        { value: "ar", label: "Arabic" },
                        { value: "de", label: "German" },
                      ]),
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Whisper Model</FieldLabel>
              <Select
                value={s.whisper_model}
                onChange={(v) => u("whisper_model", v)}
                options={
                  whisperModels.length > 0
                    ? whisperModels.map((m) => ({
                        value: m.value,
                        label: m.label,
                      }))
                    : [
                        { value: "turbo", label: "Turbo" },
                        { value: "large-v3", label: "Large v3 (Best)" },
                        { value: "base", label: "Base" },
                      ]
                }
              />
            </div>
          </div>
        </SectionCard>

        {/* ═══ Auto Dubbing ═══ */}
        <SectionCard
          title="Auto Dubbing"
          icon={Languages}
          description="AI-powered automatic voice dubbing"
          delay={nextDelay()}
        >
          <SettingRow label="Enable Auto Dubbing" description="Automatically dub audio into target language">
            <Toggle enabled={s.auto_dub} onChange={handleAutoDubSetting} />
          </SettingRow>
          <div className="flex flex-wrap items-center gap-2">
            <InlineToggle label="Auto Character Selection" enabled={s.auto_character_selection} onChange={(v) => u("auto_character_selection", v)} icon={Mic} />
            <InlineToggle label="Keep Transcript" enabled={s.keep_transcript} onChange={(v) => u("keep_transcript", v)} icon={Subtitles} />
            <InlineToggle label="Keep Audio (Original Only)" enabled={s.keep_audio} onChange={(v) => u("keep_audio", v)} icon={Volume2} />
            <InlineToggle label="Keep Original Video" enabled={Boolean((s as any).keep_original_video)} onChange={(v) => u("keep_original_video", v)} icon={FileVideo} />
            <InlineToggle label="Keep Original Subtitle" enabled={Boolean((s as any).keep_original_subtitle)} onChange={(v) => u("keep_original_subtitle", v)} icon={Subtitles} />
          </div>
          <Divider />
          <div className="flex flex-wrap items-center gap-2">
            <InlineToggle label="Pipeline V2" enabled={Boolean((s as any).dubbing_pipeline_v2_enabled)} onChange={(v) => u("dubbing_pipeline_v2_enabled", v)} icon={Zap} />
            <InlineToggle label="Domain Detector" enabled={Boolean((s as any).domain_detector_enabled)} onChange={(v) => u("domain_detector_enabled", v)} icon={Brain} />
            <InlineToggle label="AI Cleanup" enabled={Boolean((s as any).ai_translation_cleanup_enabled)} onChange={(v) => u("ai_translation_cleanup_enabled", v)} icon={Languages} />
            <InlineToggle label="AI Script Optimize" enabled={Boolean((s as any).ai_script_optimizer_enabled)} onChange={(v) => u("ai_script_optimizer_enabled", v)} icon={SlidersHorizontal} />
            <InlineToggle label="Language Auto-Detect" enabled={Boolean((s as any).language_auto_detect)} onChange={(v) => u("language_auto_detect", v)} icon={Languages} />
            <InlineToggle label="WS Live Widget" enabled={Boolean((s as any).dubbing_ws_widget_enabled)} onChange={(v) => u("dubbing_ws_widget_enabled", v)} icon={MonitorSpeaker} />
            <InlineToggle label="Kokoro Singleton" enabled={Boolean((s as any).kokoro_singleton_enabled)} onChange={(v) => u("kokoro_singleton_enabled", v)} icon={AudioWaveform} />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px]">
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).domain_detector_enabled) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>domain</span>
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).ai_translation_cleanup_enabled) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>ai_cleanup</span>
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).ai_script_optimizer_enabled) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>ai_script</span>
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).language_auto_detect) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>lang_auto</span>
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).dubbing_ws_widget_enabled) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>ws_stream</span>
          </div>
          <div className="space-y-1.5 max-w-[200px]">
            <FieldLabel>Dub to Language</FieldLabel>
            <Select
              value={s.default_dub_language}
              onChange={(v) => u("default_dub_language", v)}
              options={languageOptions}
            />
          </div>
        </SectionCard>

        {/* ═══ Emotion Detection ═══ */}
        <SectionCard
          title="Emotion Detection"
          icon={Brain}
          description="Detect speaker emotions for enhanced dubbing"
          badge="AI"
          delay={nextDelay()}
        >
          <SettingRow label="Enable Emotion Detection" description="Analyze speech patterns for emotional context">
            <Toggle enabled={s.emotion_detection} onChange={(v) => u("emotion_detection", v)} />
          </SettingRow>
          <div className="flex items-center gap-4">
            <FieldLabel>Sensitivity</FieldLabel>
            <div className="flex-1 max-w-[240px]">
              <Slider
                value={s.emotion_sensitivity}
                onValueChange={(v) => u("emotion_sensitivity", v)}
                min={0.1}
                max={1}
                step={0.1}
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50 [&_[role=slider]]:shadow-[0_0_8px_oklch(0.80_0.16_85_/_0.3)]"
              />
            </div>
            <span className="text-sm font-mono text-primary font-semibold w-8 text-right">{s.emotion_sensitivity[0].toFixed(1)}</span>
          </div>
        </SectionCard>

        {/* ═══ TTS Engine ═══ */}
        <SectionCard
          title="TTS Engine"
          icon={AudioWaveform}
          description="Text-to-speech engine, voice, and audio tuning"
          delay={nextDelay()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <FieldLabel>Engine</FieldLabel>
              <div className="flex items-center gap-2">
                <Select
                  value={s.tts_engine}
                  onChange={(v) => {
                    const previousEngine = String(s.tts_engine || "")
                    nexusApi.getVoicesList(v).then((rows) => {
                      const mapped = (rows || []).map((voice: any) => ({
                        id: String(voice?.id || ""),
                        name: String(voice?.name || voice?.id || "unknown"),
                        engine: resolveEngineLabel(v),
                        language: "",
                      })).filter((voice: any) => voice.id)
                      if (mapped.length === 0) {
                        setPreviewState("error")
                        setPreviewError(`Selected engine '${resolveEngineLabel(v)}' has no available voices on this system.`)
                        if (previousEngine) {
                          u("tts_engine", previousEngine)
                        }
                        return
                      }
                      u("tts_engine", v)
                      if (Boolean(singleVoiceCfg.enabled)) {
                        updateSingleVoice({ selected_engine: v })
                      }
                      setTtsVoices(mapped)
                      u("dubbing_voice", mapped[0].id)
                    }).catch(() => setTtsVoices([]))
                  }}
                  className="flex-1"
                  options={ttsEngineOptions}
                />
                <button
                  className="h-9 w-9 flex items-center justify-center rounded-lg bg-secondary/80 border border-border hover:bg-secondary hover:border-primary/30 transition-all duration-200"
                  onClick={() => nexusApi.getVoicesList(s.tts_engine).then((rows) => {
                    setTtsVoices((rows || []).map((v: any) => ({
                      id: String(v?.id || ""),
                      name: String(v?.name || v?.id || "unknown"),
                      engine: resolveEngineLabel(String(s.tts_engine)),
                      language: "",
                    })).filter((v: any) => v.id))
                  })}
                >
                  <Settings2 className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Voice</FieldLabel>
              <Select
                value={s.dubbing_voice}
                onChange={(v) => u("dubbing_voice", v)}
                disabled={s.auto_character_selection}
                options={voiceOptions}
              />
              {s.auto_character_selection && (
                <p className="text-[10px] text-muted-foreground mt-1">Voice auto-selected from source speaker profile.</p>
              )}
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Speed</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={s.tts_speed}
                  onValueChange={(v) => u("tts_speed", v)}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-8 text-right">{s.tts_speed[0].toFixed(1)}x</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Pitch</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={s.tts_pitch}
                  onValueChange={(v) => u("tts_pitch", v)}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-8 text-right">{s.tts_pitch[0].toFixed(1)}x</span>
              </div>
            </div>
          </div>
          <Divider />
          <SettingRow label="Strict Engine Lock" description="Keep dubbing and preview on the selected engine. Failed preview should fail instead of silently switching voices.">
            <Toggle
              enabled={Boolean((s as any).strict_tts_engine)}
              onChange={(v) => {
                u("strict_tts_engine", v)
                if (v && Boolean((s as any).allow_tts_fallback)) {
                  u("allow_tts_fallback", false)
                }
              }}
            />
          </SettingRow>
          <SettingRow label="Emergency Fallback" description="Allow backup engine only when you explicitly want completion over voice consistency.">
            <Toggle
              enabled={Boolean((s as any).allow_tts_fallback)}
              onChange={(v) => {
                u("allow_tts_fallback", v)
                if (v) {
                  u("strict_tts_engine", true)
                }
              }}
            />
          </SettingRow>
          <div className="flex flex-wrap items-center gap-2 text-[10px]">
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).strict_tts_engine) ? "border-emerald-500/30 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-muted-foreground")}>strict_lock</span>
            <span className={cn("rounded px-2 py-0.5 border", Boolean((s as any).allow_tts_fallback) ? "border-amber-500/30 text-amber-300 bg-amber-500/10" : "border-white/10 text-muted-foreground")}>fallback</span>
            <span className="rounded px-2 py-0.5 border border-white/10 text-muted-foreground">clone_ready:{cloneReadyCount}</span>
            <span className="rounded px-2 py-0.5 border border-white/10 text-muted-foreground">emotion_profiles:{emotionProfileCount}</span>
            <span className="rounded px-2 py-0.5 border border-white/10 text-muted-foreground">languages:{ttsAdvancedStatus?.language_count || whisperLanguages.length}</span>
          </div>
          <Divider />
          <SettingRow label="Voice Activity Detection (VAD)" description="Filter silence/noise while keeping quiet speech">
            <Toggle enabled={s.whisper_vad_enabled} onChange={(v) => updateWhisperVAD({ vad_enabled: v })} />
          </SettingRow>
          <div className="flex items-center gap-4">
            <FieldLabel>VAD Sensitivity</FieldLabel>
            <div className="flex-1 max-w-[260px]">
              <Slider
                value={[Number(s.whisper_vad_threshold) || 0.25]}
                onValueChange={(v) => updateWhisperVAD({ vad_threshold: Number(v[0] ?? 0.25) })}
                min={0.1}
                max={0.9}
                step={0.05}
                disabled={!s.whisper_vad_enabled}
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50 [&_[role=slider]]:shadow-[0_0_8px_oklch(0.80_0.16_85_/_0.3)]"
              />
            </div>
            <span className="text-sm font-mono text-primary font-semibold w-10 text-right">
              {(Number(s.whisper_vad_threshold) || 0.25).toFixed(2)}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground/70">
            Lower = more sensitive (detects quiet speech). Higher = removes more noise.
          </p>
          <Divider />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <FieldLabel>Single Voice Mode</FieldLabel>
                <p className="text-[11px] text-muted-foreground">Force one engine for the entire video to prevent voice switching.</p>
              </div>
              <Toggle
                enabled={Boolean(singleVoiceCfg.enabled)}
                onChange={(v) => updateSingleVoice({ enabled: v })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <FieldLabel>Primary Engine</FieldLabel>
                <Select
                  value={resolveEngineValue(String(singleVoiceCfg.selected_engine || "edge-tts"))}
                  onChange={(v) => updateSingleVoice({ selected_engine: v })}
                  disabled={!singleVoiceCfg.enabled}
                  options={singleVoiceOptions}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel>Allow Fallback</FieldLabel>
                <div className="flex items-center gap-3">
                  <Toggle
                    enabled={Boolean(singleVoiceCfg.allow_fallback)}
                    onChange={(v) => updateSingleVoice({ allow_fallback: v })}
                    size="sm"
                  />
                  <span className="text-xs text-muted-foreground">Use backups only if primary fails</span>
                </div>
              </div>
            </div>
            {singleVoiceCfg.enabled && (
              <div className="space-y-2">
                <FieldLabel>Fallback Engines</FieldLabel>
                <div className="flex flex-wrap gap-2">
                  {singleVoiceOptions
                    .filter((opt) => resolveEngineValue(opt.value) !== resolveEngineValue(singleVoiceCfg.selected_engine))
                    .map((opt) => {
                      const key = resolveEngineValue(opt.value)
                      const enabled = Array.isArray(singleVoiceCfg.fallback_engines) && singleVoiceCfg.fallback_engines.includes(key)
                      return (
                        <InlineToggle
                          key={opt.value}
                          label={opt.label}
                          enabled={enabled}
                          onChange={(v) => {
                            const current = new Set(Array.isArray(singleVoiceCfg.fallback_engines) ? singleVoiceCfg.fallback_engines : [])
                            if (v) current.add(key)
                            else current.delete(key)
                            updateSingleVoice({ fallback_engines: Array.from(current) })
                          }}
                        />
                      )
                    })}
                </div>
                <p className="text-[11px] text-muted-foreground">Fallback order follows the sequence above after the primary engine.</p>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <AudioWaveform className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-[11px] text-muted-foreground">
                {voicesForEngine.length > 0 ? `Engine ready (${voicesForEngine.length} voices)` : "Engine ready"}
              </span>
            </div>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-5 gap-1.5 shadow-[0_0_16px_oklch(0.80_0.16_85_/_0.2)]"
              onClick={handlePreviewTts}
              disabled={previewState === "loading"}
            >
              <Play className="h-3.5 w-3.5" />
              {previewState === "loading" ? "Playing..." : "Preview"}
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] border",
              voicesForEngine.length > 0
                ? "border-emerald-400/40 text-emerald-300 bg-emerald-500/10"
                : "border-amber-400/40 text-amber-300 bg-amber-500/10",
            )}>
              <span className={cn("h-1.5 w-1.5 rounded-full", voicesForEngine.length > 0 ? "bg-emerald-400" : "bg-amber-400")} />
              {voicesForEngine.length > 0 ? "Voices Loaded" : "Voice Sync Pending"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] border border-primary/30 text-primary bg-primary/10">
              Isolated Runtime
            </span>
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] border border-border text-muted-foreground bg-secondary/40">
              Selected: {resolveEngineLabel(String(s.tts_engine))}
            </span>
          </div>
          <div className="space-y-1.5">
            <FieldLabel>Preview Text</FieldLabel>
            <TextInput value={previewText} onChange={setPreviewText} className="w-full" />
            {["chatterbox", "kyutai"].includes(String(s.tts_engine || "").toLowerCase()) && (
              <p className="text-[11px] text-amber-300/90">
                First preview can take 30-60s while isolated runtime warms up.
              </p>
            )}
            {String(s.tts_engine || "").toLowerCase().includes("chatterbox") && (
              <p className="text-[11px] text-amber-300/90">
                Chatterbox is very slow. Expect 5-10 minutes per segment. Consider Edge or Kyutai for faster output.
              </p>
            )}
            {previewState === "ok" && <p className="text-[11px] text-emerald-400">Preview played using production TTS pipeline.</p>}
            {previewState === "ok" && previewMeta?.fallbackUsed && (
              <p className="text-[11px] text-amber-300/90">
                Selected engine was unavailable for preview, temporary fallback voice was used.
              </p>
            )}
            {previewState === "error" && <p className="text-[11px] text-destructive">Preview failed: {previewError}</p>}
          </div>
        </SectionCard>

        <SectionCard
          title="Voice Cloning Wizard"
          icon={Mic}
          description="Create a custom voice in four guided steps (XTTS recommended)"
          delay={nextDelay()}
        >
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className={cn("px-2 py-0.5 rounded-full border", cloneStep === 1 ? "border-primary/40 text-primary" : "border-border")}>1. Engine</span>
            <span className={cn("px-2 py-0.5 rounded-full border", cloneStep === 2 ? "border-primary/40 text-primary" : "border-border")}>2. Sample</span>
            <span className={cn("px-2 py-0.5 rounded-full border", cloneStep === 3 ? "border-primary/40 text-primary" : "border-border")}>3. Style</span>
            <span className={cn("px-2 py-0.5 rounded-full border", cloneStep >= 4 ? "border-primary/40 text-primary" : "border-border")}>4. Activate</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Cloning Engine</FieldLabel>
              <Select
                value={cloneEngine}
                onChange={(v) => { setCloneEngine(v); setCloneStep(2) }}
                options={[
                  { value: "coqui-tts", label: "Coqui TTS (XTTS) — Recommended" },
                  { value: "kokoro-tts", label: "Kokoro TTS (Fast)" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Profile Name</FieldLabel>
              <TextInput value={voiceProfileName} onChange={setVoiceProfileName} className="w-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Voice Sample File</FieldLabel>
              <input
                type="file"
                accept=".wav,.mp3,.flac,.m4a,.ogg"
                onChange={(e) => setVoiceProfileFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-secondary/70 file:px-2 file:py-1 file:text-xs file:text-foreground"
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Style</FieldLabel>
              <Select
                value={voiceStyle}
                onChange={(v) => { setVoiceStyle(v); setCloneStep(3) }}
                options={[
                  { value: "neutral", label: "Neutral" },
                  { value: "narrative", label: "Narrative" },
                  { value: "cinematic", label: "Cinematic" },
                  { value: "calm", label: "Calm" },
                  { value: "energetic", label: "Energetic" },
                ]}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Energy</FieldLabel>
              <Slider value={[voiceEnergy]} onValueChange={(v) => setVoiceEnergy(Number(v[0] ?? 0.5))} min={0} max={1} step={0.05} />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Warmth</FieldLabel>
              <Slider value={[voiceWarmth]} onValueChange={(v) => setVoiceWarmth(Number(v[0] ?? 0.5))} min={0} max={1} step={0.05} />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Pace</FieldLabel>
              <Slider value={[voicePace]} onValueChange={(v) => setVoicePace(Number(v[0] ?? 1))} min={0.7} max={1.4} step={0.05} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="h-8 text-xs"
              onClick={handleCloneUpload}
              disabled={cloneBusy || !voiceProfileFile}
            >
              {cloneBusy ? "Uploading..." : "Upload Voice Clone"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={() => refreshCloneProfiles(cloneEngine)}
              disabled={cloneBusy}
            >
              Refresh Profiles
            </Button>
          </div>
          {cloneProfiles.length > 0 && (
            <div className="space-y-2">
              {cloneProfiles.slice(0, 6).map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-2 text-[11px]">
                  <span className="truncate">{p.name}</span>
                  <Button size="sm" className="h-7 text-[10px]" onClick={() => handleCloneActivate(p.path || p.id)} disabled={cloneBusy}>
                    Activate
                  </Button>
                </div>
              ))}
            </div>
          )}
          {cloneMessage ? <div className="text-[11px] text-primary">{cloneMessage}</div> : null}
        </SectionCard>

        <SectionCard
          title="Voice Profile Lab"
          icon={Mic}
          description="Upload, select, and manage engine-specific custom voice profiles"
          delay={nextDelay()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Profile Name</FieldLabel>
              <TextInput value={voiceProfileName} onChange={setVoiceProfileName} className="w-full" />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Voice Sample File</FieldLabel>
              <input
                type="file"
                accept=".wav,.mp3,.flac,.m4a,.ogg,.safetensors"
                onChange={(e) => setVoiceProfileFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-secondary/70 file:px-2 file:py-1 file:text-xs file:text-foreground"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Style</FieldLabel>
              <Select
                value={voiceStyle}
                onChange={(v) => setVoiceStyle(v)}
                options={[
                  { value: "neutral", label: "Neutral" },
                  { value: "narrative", label: "Narrative" },
                  { value: "cinematic", label: "Cinematic" },
                  { value: "calm", label: "Calm" },
                  { value: "energetic", label: "Energetic" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Energy</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[voiceEnergy]}
                  onValueChange={(v) => setVoiceEnergy(Number(v[0] ?? 0.5))}
                  min={0}
                  max={1}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">{Math.round(voiceEnergy * 100)}%</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Warmth</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[voiceWarmth]}
                  onValueChange={(v) => setVoiceWarmth(Number(v[0] ?? 0.5))}
                  min={0}
                  max={1}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">{Math.round(voiceWarmth * 100)}%</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Pace</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[voicePace]}
                  onValueChange={(v) => setVoicePace(Number(v[0] ?? 1.0))}
                  min={0.5}
                  max={2}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">{voicePace.toFixed(2)}x</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Pitch</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[voicePitch]}
                  onValueChange={(v) => setVoicePitch(Number(v[0] ?? 1.0))}
                  min={0.5}
                  max={2}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">{voicePitch.toFixed(2)}x</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Expressiveness</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[voiceExpressiveness]}
                  onValueChange={(v) => setVoiceExpressiveness(Number(v[0] ?? 0.5))}
                  min={0}
                  max={1}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">{Math.round(voiceExpressiveness * 100)}%</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" className="h-8 text-xs" onClick={handleVoiceProfileUpload} disabled={voiceProfileBusy}>
              {voiceProfileBusy ? "Working..." : "Upload Profile"}
            </Button>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={refreshVoiceProfiles} disabled={voiceProfileBusy}>
              Refresh Profiles
            </Button>
          </div>
          {voiceProfiles.length > 0 ? (
            <div className="space-y-2 max-h-44 overflow-auto rounded-md border border-border/60 bg-secondary/30 p-2">
              {voiceProfiles.slice(0, 20).map((vp) => (
                <div key={vp.id} className="flex items-center justify-between gap-2 rounded border border-border/40 px-2 py-1.5 text-[11px]">
                  <div className="min-w-0">
                    <div className="truncate pr-2">{vp.name}</div>
                    {vp.emotion && Object.keys(vp.emotion).length > 0 && (
                      <div className="text-[10px] text-muted-foreground truncate">
                        {String(vp.emotion.style || "neutral")} · E{Number(vp.emotion.energy ?? 0.5).toFixed(2)} · W{Number(vp.emotion.warmth ?? 0.5).toFixed(2)} · P{Number(vp.emotion.pace ?? 1.0).toFixed(2)} · X{Number(vp.emotion.expressiveness ?? 0.5).toFixed(2)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" className="h-7 text-[10px] px-2" onClick={() => handleVoiceProfileSelect(vp.path || vp.id)} disabled={voiceProfileBusy}>Use</Button>
                    <Button variant="outline" size="sm" className="h-7 text-[10px] px-2 border-destructive/40 text-destructive hover:bg-destructive/10" onClick={() => handleVoiceProfileDelete(vp.path || vp.id)} disabled={voiceProfileBusy}>Delete</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground rounded-lg border border-border/60 bg-secondary/30 p-3">
              No custom profiles for this engine yet.
            </div>
          )}
          {voiceProfileMessage ? <div className="text-[11px] text-primary">{voiceProfileMessage}</div> : null}
        </SectionCard>

        {/* ═══ Local AI / Ollama ═══ */}
        {/* Background Music */}
        <SectionCard
          title="Background Music"
          icon={FileVideo}
          description="Custom BGM library for dubbing outputs"
          delay={nextDelay()}
        >
          <SettingRow label="BGM Mode" description="Auto keeps ambience, Voice Only removes original audio">
            <Select
              value={String((s as any).bgm_mode || "auto")}
              onChange={(v) => u("bgm_mode", v)}
              className="w-48"
              options={[
                { value: "auto", label: "Auto (Smart)" },
                { value: "demucs", label: "Demucs (Best BGM)" },
                { value: "center_cancel", label: "Center Cancel" },
                { value: "preserve", label: "Preserve Ambience" },
                { value: "none", label: "Voice Only (No Original)" },
              ]}
            />
          </SettingRow>
          <SettingRow label="Use Custom BGM" description="OFF uses source ambience, ON uses tracks from selected folder">
            <Toggle enabled={Boolean((s as any).custom_bgm_enabled)} onChange={(v) => u("custom_bgm_enabled", v)} />
          </SettingRow>
          {Boolean((s as any).custom_bgm_enabled) && (
            <>
              <SettingRow label="BGM Folder" description={String((s as any).custom_bgm_folder || "No folder selected")}>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs border-border text-foreground hover:bg-secondary gap-1"
                  onClick={handleSelectBgmFolder}
                >
                  <FolderOpen className="h-3 w-3" />
                  Browse
                </Button>
              </SettingRow>
              <SettingRow label="Mode">
                <Select
                  value={String((s as any).custom_bgm_mode || "auto_select")}
                  onChange={(v) => u("custom_bgm_mode", v)}
                  className="w-44"
                  options={[
                    { value: "auto_select", label: "Auto Select" },
                    { value: "random", label: "Random" },
                    { value: "combine", label: "Combine All" },
                  ]}
                />
              </SettingRow>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <FieldLabel>Custom BGM Volume</FieldLabel>
                  <div className="flex items-center gap-2">
                    <Slider
                      value={[Number((s as any).custom_bgm_volume ?? 0.12)]}
                      onValueChange={(v) => u("custom_bgm_volume", Number(v[0] ?? 0.12))}
                      min={0}
                      max={1}
                      step={0.01}
                      className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                    />
                    <span className="text-xs font-mono text-muted-foreground w-10 text-right">
                      {Math.round(Number((s as any).custom_bgm_volume ?? 0.12) * 100)}%
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <FieldLabel>Fade In (ms)</FieldLabel>
                  <NumberInput
                    value={String((s as any).bgm_fade_in_ms ?? 500)}
                    onChange={(v) => u("bgm_fade_in_ms", Math.max(0, parseInt(v || "0") || 0))}
                  />
                </div>
                <div className="space-y-1.5">
                  <FieldLabel>Fade Out (ms)</FieldLabel>
                  <NumberInput
                    value={String((s as any).bgm_fade_out_ms ?? 1000)}
                    onChange={(v) => u("bgm_fade_out_ms", Math.max(0, parseInt(v || "0") || 0))}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>
                  Files found: <span className="text-foreground/90 font-semibold">{bgmPreviewCount}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-[10px]"
                  onClick={refreshBgmPreview}
                  disabled={bgmPreviewBusy}
                >
                  {bgmPreviewBusy ? "Scanning..." : "Refresh List"}
                </Button>
              </div>
              {bgmPreviewFiles.length > 0 && (
                <div className="rounded-md border border-border/60 bg-secondary/30 p-2 text-[11px] text-foreground/85">
                  {bgmPreviewFiles.map((f) => f.name).join(" | ")}
                </div>
              )}
            </>
          )}
        </SectionCard>

        {/* Audio Controls */}
        <SectionCard
          title="Audio Controls"
          icon={Volume2}
          description="Voice/BGM gain and loudness behavior"
          delay={nextDelay()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>TTS Voice Volume</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[Number((s as any).tts_volume ?? 1.0)]}
                  onValueChange={(v) => u("tts_volume", Number(v[0] ?? 1.0))}
                  min={0}
                  max={2}
                  step={0.05}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">
                  {Math.round(Number((s as any).tts_volume ?? 1.0) * 100)}%
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>BGM Volume</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[Number((s as any).bgm_volume ?? 0.12)]}
                  onValueChange={(v) => u("bgm_volume", Number(v[0] ?? 0.12))}
                  min={0}
                  max={1}
                  step={0.01}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-10 text-right">
                  {Math.round(Number((s as any).bgm_volume ?? 0.12) * 100)}%
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Output Loudness</FieldLabel>
              <div className="flex items-center gap-2">
                <Slider
                  value={[Number((s as any).output_lufs ?? -16)]}
                  onValueChange={(v) => u("output_lufs", Number(v[0] ?? -16))}
                  min={-23}
                  max={-12}
                  step={1}
                  className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
                />
                <span className="text-xs font-mono text-muted-foreground w-14 text-right">
                  {Number((s as any).output_lufs ?? -16).toFixed(0)} LUFS
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <InlineToggle
              label="Silence Trim"
              enabled={Boolean((s as any).silence_trim_enabled)}
              onChange={(v) => u("silence_trim_enabled", v)}
              icon={Mic}
            />
            <InlineToggle
              label="Auto Normalize"
              enabled={Boolean((s as any).auto_normalize)}
              onChange={(v) => u("auto_normalize", v)}
              icon={Volume2}
            />
          </div>
        </SectionCard>

        {/* Dubbing Performance */}
        <SectionCard
          title="Dubbing Performance"
          icon={Zap}
          description="Parallel TTS and transcription cache controls"
          delay={nextDelay()}
        >
          <div className="flex flex-wrap gap-3">
            <InlineToggle
              label="Parallel TTS"
              enabled={Boolean((s as any).parallel_tts)}
              onChange={(v) => u("parallel_tts", v)}
              icon={Zap}
            />
            <InlineToggle
              label="Cache Whisper"
              enabled={Boolean((s as any).cache_whisper_model)}
              onChange={(v) => u("cache_whisper_model", v)}
              icon={Brain}
            />
            <InlineToggle
              label="Reuse Existing SRT"
              enabled={Boolean((s as any).reuse_existing_srt)}
              onChange={(v) => u("reuse_existing_srt", v)}
              icon={Subtitles}
            />
          </div>
          <div className="space-y-1.5 max-w-[320px]">
            <FieldLabel>Parallel Workers</FieldLabel>
            <div className="flex items-center gap-2">
              <Slider
                value={[Number((s as any).parallel_tts_workers ?? 3)]}
                onValueChange={(v) => u("parallel_tts_workers", Math.max(1, Math.min(6, Number(v[0] ?? 3))))}
                min={1}
                max={6}
                step={1}
                className="flex-1 [&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/50"
              />
              <span className="text-xs font-mono text-muted-foreground w-6 text-right">
                {Number((s as any).parallel_tts_workers ?? 3)}
              </span>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Media Hub"
          icon={Library}
          description="Asset inventory, run presets, and project export/import"
          delay={nextDelay()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Preset Name</FieldLabel>
              <TextInput value={hubPresetName} onChange={setHubPresetName} className="w-full" />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Description</FieldLabel>
              <TextInput value={hubPresetDesc} onChange={setHubPresetDesc} className="w-full" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleSaveHubPreset}
              disabled={hubBusy}
            >
              Save Preset
            </Button>
            <Select
              value={hubSelectedPreset}
              onChange={setHubSelectedPreset}
              className="w-64"
              options={Object.keys(hubPresets).length > 0
                ? Object.keys(hubPresets).map((k) => ({ value: k, label: k }))
                : [{ value: "", label: "No presets yet" }]}
              disabled={Object.keys(hubPresets).length === 0 || hubBusy}
            />
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleApplyHubPreset}
              disabled={!hubSelectedPreset || hubBusy}
            >
              Apply Preset
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={refreshHub}
              disabled={hubBusy}
            >
              Refresh Hub
            </Button>
          </div>
          <Divider />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExportHubProject}
              disabled={hubBusy}
            >
              Export Project JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleImportHubProject}
              disabled={hubBusy}
            >
              Import Project JSON
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Export Payload</FieldLabel>
              <textarea
                value={hubExportJson}
                readOnly
                className="w-full min-h-[140px] rounded-lg bg-secondary/70 border border-border px-3 py-2 text-[11px] font-mono text-foreground"
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Import Payload</FieldLabel>
              <textarea
                value={hubImportJson}
                onChange={(e) => setHubImportJson(e.target.value)}
                className="w-full min-h-[140px] rounded-lg bg-secondary/70 border border-border px-3 py-2 text-[11px] font-mono text-foreground"
                placeholder='{"name":"my_project","config":{...},"presets":{...}}'
              />
            </div>
          </div>
          <div className="text-[11px] text-muted-foreground">
            Assets tracked: <span className="font-mono text-foreground/80">{hubAssets.length}</span>
            <span className="ml-3">
              Runs tracked: <span className="font-mono text-foreground/80">{hubRuns.length}</span>
            </span>
            {hubMessage ? <span className="ml-3 text-primary">{hubMessage}</span> : null}
          </div>
          {hubAssets.length > 0 ? (
            <div className="max-h-44 overflow-auto rounded-md border border-border/60 bg-secondary/30 p-2">
              {hubAssets.slice(0, 12).map((a) => (
                <div key={a.path} className="flex items-center justify-between text-[11px] py-1 border-b border-border/30 last:border-b-0">
                  <span className="truncate pr-2">{a.name}</span>
                  <span className="font-mono text-muted-foreground">{Math.round((a.size_bytes || 0) / 1024)} KB</span>
                </div>
              ))}
            </div>
          ) : null}
          <div className="flex items-center justify-between">
            <FieldLabel>Recent Runs</FieldLabel>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleClearHubRuns}
              disabled={hubBusy || hubRuns.length === 0}
            >
              Clear Runs
            </Button>
          </div>
          {hubRuns.length > 0 ? (
            <div className="max-h-44 overflow-auto rounded-md border border-border/60 bg-secondary/30 p-2">
              {hubRuns.slice(0, 12).map((r) => (
                <div key={r.run_id} className="flex items-center justify-between text-[11px] py-1 border-b border-border/30 last:border-b-0 gap-2">
                  <span className="truncate pr-2">
                    {r.mode}/{r.status} · {r.tts_engine || "tts"} · {r.target_lang || "n/a"}
                    {r.fallback_used ? " · fallback" : ""}
                  </span>
                  <span className="font-mono text-muted-foreground shrink-0">{r.created_at.replace("T", " ").replace("Z", "")}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-[11px] text-muted-foreground">No run history yet.</div>
          )}
        </SectionCard>

        <SectionCard
          title="Resume Jobs"
          icon={RotateCcw}
          description="Recover interrupted dubbing runs from checkpoints"
          delay={nextDelay()}
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              Resumable jobs: <span className="font-mono text-foreground">{resumeJobs.length}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={refreshResumeJobs}
              disabled={resumeBusy}
            >
              {resumeBusy ? "Refreshing..." : "Refresh"}
            </Button>
          </div>
          {resumeJobs.length > 0 ? (
            <div className="space-y-2">
              {resumeEnabled ? null : (
                <div className="text-[11px] text-muted-foreground mb-2">
                  Resume is unavailable in this build; you can still inspect and discard existing checkpoints.
                </div>
              )}
              {resumeJobs.slice(0, 6).map((job) => (
                <div key={job.job_id} className="rounded-lg border border-border/60 bg-secondary/30 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{job.job_id}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5 truncate">
                        {job.video_path || "Unknown source"}
                      </div>
                      {job.resume_stage ? (
                        <div className="text-[10px] text-primary mt-1">
                          Resume stage: {job.resume_stage}
                        </div>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        className="h-8 text-xs"
                        onClick={() => handleResumeJob(job.job_id)}
                        disabled={!resumeEnabled || resumeBusy}
                        title={resumeEnabled ? undefined : "Resume unavailable in this build"}
                      >
                        Resume
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs border-destructive/40 text-destructive hover:bg-destructive/10"
                        onClick={() => handleDiscardJob(job.job_id)}
                        disabled={resumeBusy}
                      >
                        Discard
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground rounded-lg border border-border/60 bg-secondary/30 p-3">
              No resumable jobs found. If a crash happens mid‑dub, it will appear here.
            </div>
          )}
          {resumeMessage ? <div className="text-[11px] text-primary">{resumeMessage}</div> : null}
        </SectionCard>

        <SectionCard
          title="AI Self-Heal"
          icon={Brain}
          description="Auto-fix suggestions from system telemetry"
          delay={nextDelay()}
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              Suggestions available: <span className="font-mono text-foreground">{repairSuggestions.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs"
                onClick={refreshRepairSuggestions}
                disabled={repairBusy}
              >
                {repairBusy ? "Refreshing..." : "Refresh Suggestions"}
              </Button>
              <Button
                size="sm"
                className="h-8 text-xs"
                onClick={applyAllRepairSuggestions}
                disabled={repairBusy || repairSuggestions.length === 0}
              >
                Apply All
              </Button>
            </div>
          </div>
          {repairSuggestions.length > 0 ? (
            <div className="space-y-2">
              {repairSuggestions.slice(0, 6).map((item) => (
                <div key={item.id} className="rounded-lg border border-border/60 bg-secondary/30 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{item.title}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{item.reason}</div>
                    </div>
                    <Button
                      size="sm"
                      className="h-8 text-xs"
                      onClick={() => applyRepairSuggestion(item.id)}
                      disabled={repairBusy}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground rounded-lg border border-border/60 bg-secondary/30 p-3">
              No active repair suggestions.
            </div>
          )}
          {repairMessage ? (
            <div className="text-[11px] text-primary">{repairMessage}</div>
          ) : null}
        </SectionCard>

        <SectionCard
          title="Release Verification"
          icon={Shield}
          description="Run production readiness checks and view latest report"
          delay={nextDelay()}
        >
          <div className="flex items-center gap-2">
            <Button size="sm" className="h-8 text-xs" onClick={runReleaseReadiness} disabled={releaseBusy}>
              {releaseBusy ? "Running..." : "Run Verification"}
            </Button>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={refreshReleaseReadiness} disabled={releaseBusy}>
              Load Latest
            </Button>
          </div>
          <div className="text-[11px] text-muted-foreground">
            {releasePath ? `Report: ${releasePath}` : "No report loaded"}
          </div>
          {releaseMessage ? <div className="text-[11px] text-primary">{releaseMessage}</div> : null}
          {releaseReportText ? (
            <pre className="max-h-56 overflow-auto rounded-md border border-border/60 bg-secondary/30 p-3 text-[11px] whitespace-pre-wrap">
              {releaseReportText}
            </pre>
          ) : null}
        </SectionCard>

        <SectionCard
          title="Dubbing Diagnostics"
          icon={MonitorSpeaker}
          description="Latest dubbing task quality gates"
          delay={nextDelay()}
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              Task: <span className="font-mono text-foreground">{String(diag?.task_id || "n/a")}</span>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={refreshDiagnostics}>
              Refresh
            </Button>
          </div>
          {diag?.status === "ok" ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
              <span className={cn("rounded px-2 py-1 border", diag?.gates?.duration_delta_le_0_20 ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Delta≤0.20s</span>
              <span className={cn("rounded px-2 py-1 border", diag?.gates?.mean_volume_ge_m20 ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Vol≥-20dB</span>
              <span className={cn("rounded px-2 py-1 border", diag?.gates?.single_audio_stream ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>1 Audio</span>
              <span className={cn("rounded px-2 py-1 border", diag?.gates?.sample_rate_48k ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>48kHz</span>
              <span className={cn("rounded px-2 py-1 border", diag?.gates?.stereo ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Stereo</span>
            </div>
          ) : (
            <div className="text-xs text-muted-foreground">No live task diagnostics. Showing latest release snapshot if available.</div>
          )}
          {diag?.status !== "ok" && diagFallback ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
              <span className={cn("rounded px-2 py-1 border", diagFallback?.gates?.duration_delta_le_0_20 ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Delta≤0.20s</span>
              <span className={cn("rounded px-2 py-1 border", diagFallback?.gates?.mean_volume_ge_m20 ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Vol≥-20dB</span>
              <span className={cn("rounded px-2 py-1 border", diagFallback?.gates?.single_audio_stream ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>1 Audio</span>
              <span className={cn("rounded px-2 py-1 border", diagFallback?.gates?.sample_rate_48k ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>48kHz</span>
              <span className={cn("rounded px-2 py-1 border", diagFallback?.gates?.stereo ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-red-500/40 text-red-300 bg-red-500/10")}>Stereo</span>
            </div>
          ) : null}
          {diag?.status === "ok" ? (
            <div className="text-[11px] text-muted-foreground">
              Engine: <span className="text-foreground">{String(diag?.tts_engine_selected || "n/a")}</span>
              {" -> "}
              <span className="text-foreground">{String(diag?.tts_engine_effective || "n/a")}</span> |
              Fallback: <span className="text-foreground">{diag?.fallback_used ? "yes" : "no"}</span>
              {diag?.fallback_used ? (
                <>
                  {" "}(
                  <span className="text-foreground">{String(diag?.fallback_reason || "engine failover")}</span>
                  )
                </>
              ) : null}
              {" | "}
              Mean: <span className="text-foreground">{String(diag?.audio_loudness?.mean_db ?? "n/a")} dB</span>
            </div>
          ) : null}
          {diag?.status !== "ok" && diagFallback ? (
            <div className="text-[11px] text-muted-foreground">
              Latest report mean: <span className="text-foreground">{String(diagFallback?.mean_db ?? "n/a")} dB</span>
            </div>
          ) : null}
        </SectionCard>

        <SectionCard
          title="Local AI / Ollama"
          icon={Cpu}
          description="Local AI model configuration and Whisper settings"
          badge="Local"
          delay={nextDelay()}
        >
          {/* CYGNOVA FIX: AI Auto-Repair Toggle */}
          <SettingRow
            label="AI Auto-Repair"
            description="Ollama (local) + Cloud fallback. Automatically detects and applies safe fixes."
          >
            <Toggle enabled={aiRepairEnabled} onChange={handleAiRepairToggle} />
          </SettingRow>
          <SettingRow label="Enable Local Ollama" description="Connect to local Ollama instance for AI processing">
            <Toggle enabled={s.ollama_enabled} onChange={(v) => u("ollama_enabled", v)} />
          </SettingRow>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Endpoint</FieldLabel>
              <TextInput value={s.ollama_endpoint} onChange={(v) => u("ollama_endpoint", v)} mono className="w-full" />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Default Model</FieldLabel>
              <Select
                value={s.ollama_model}
                onChange={(v) => u("ollama_model", v)}
                options={ollamaModels}
              />
            </div>
          </div>
          <Divider />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>Compute Device</FieldLabel>
              <Select
                value={s.whisper_device}
                onChange={(v) => u("whisper_device", v)}
                options={[
                  { value: "cuda", label: "CUDA (GPU)" },
                  { value: "cpu", label: "CPU" },
                  { value: "mps", label: "MPS (Apple)" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Quantization</FieldLabel>
              <Select
                value={s.whisper_quantization}
                onChange={(v) => u("whisper_quantization", v)}
                options={[
                  { value: "float32", label: "float32" },
                  { value: "float16", label: "float16" },
                  { value: "int8", label: "int8" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Batch Size</FieldLabel>
              <Select
                value={String(s.whisper_batch_size)}
                onChange={(v) => u("whisper_batch_size", parseInt(v))}
                options={[
                  { value: "8", label: "8" },
                  { value: "16", label: "16" },
                  { value: "32", label: "32" },
                  { value: "64", label: "64" },
                ]}
              />
            </div>
          </div>
          <div className="flex items-center gap-4 pt-1 px-1">
            <StatusIndicator
              status={ollamaConnected}
              label={ollamaConnected === "connected" ? "Ollama Connected" : ollamaConnected === "loading" ? "Checking Ollama..." : "Ollama Offline"}
            />
            <div className="flex items-center gap-1.5">
              <Server className="h-3 w-3 text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground">
                {'Model: ' + s.ollama_model}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-[10px]"
              onClick={refreshOllamaStatus}
            >
              Refresh
            </Button>
          </div>
          {aiBrainStatus && (
            <div className="mt-3 p-3 rounded-lg bg-white/5 border border-white/10 text-xs">
              <div className="font-medium mb-2 text-sm">AI Brain Status</div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${aiBrainStatus.ollama_available ? "bg-green-400" : "bg-red-400"}`} />
                <span>Ollama: {aiBrainStatus.ollama_available ? aiBrainStatus.ollama_active_model : "Not available"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${aiBrainStatus.cloud_enabled ? "bg-green-400" : "bg-gray-400"}`} />
                <span>Cloud AI: {aiBrainStatus.cloud_enabled ? "Enabled" : "Disabled"}</span>
              </div>
              {aiBrainStatus.ollama_models.length > 0 && (
                <div className="mt-1 text-muted-foreground">
                  Models: {aiBrainStatus.ollama_models.slice(0, 3).join(", ")}
                </div>
              )}
            </div>
          )}
        </SectionCard>

        {/* ═══ Browser Authentication ═══ */}
        <SectionCard
          title="Browser Authentication"
          icon={Shield}
          description="Cookie import for authenticated downloads"
          delay={nextDelay()}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <InlineToggle label="Use Cookies" enabled={s.use_cookies} onChange={(v) => u("use_cookies", v)} icon={Cookie} />
            <div className="space-y-1.5 flex-1 max-w-[200px]">
              <FieldLabel>Browser</FieldLabel>
              <Select
                value={s.browser}
                onChange={(v) => u("browser", v)}
                options={[
                  { value: "chrome", label: "Chrome" },
                  { value: "firefox", label: "Firefox" },
                  { value: "edge", label: "Edge" },
                  { value: "brave", label: "Brave" },
                  { value: "opera", label: "Opera" },
                ]}
              />
            </div>
            <div className="flex items-end h-full">
              <Button
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-4 gap-1.5"
                onClick={handleLoadCookies}
              >
                <Cookie className="h-3.5 w-3.5" />
                Load Cookies
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator
              status={s.cookie_status === "connected" ? "connected" : s.cookie_status === "loading" ? "loading" : "disconnected"}
              label={'Status: ' + s.cookie_status}
            />
          </div>
        </SectionCard>

        {/* ═══ Network ═══ */}
        <SectionCard
          title="Network"
          icon={Wifi}
          description="Proxy, user agent, and connection settings"
          delay={nextDelay()}
        >
          <SettingRow label="Use Proxy" description="Route downloads through a proxy server">
            <Toggle enabled={s.proxy_enabled} onChange={(v) => u("proxy_enabled", v)} />
          </SettingRow>
          {s.proxy_enabled && (
            <SettingRow label="Proxy URL" indent>
              <TextInput value={s.proxy_url} onChange={(v) => u("proxy_url", v)} placeholder="socks5://127.0.0.1:1080" mono className="w-64" />
            </SettingRow>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <FieldLabel>User Agent</FieldLabel>
              <Select
                value={s.user_agent}
                onChange={(v) => u("user_agent", v)}
                options={[
                  { value: "default", label: "Default" },
                  { value: "chrome", label: "Chrome" },
                  { value: "firefox", label: "Firefox" },
                  { value: "custom", label: "Custom" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Retry Attempts</FieldLabel>
              <Select
                value={String(s.retry_count)}
                onChange={(v) => u("retry_count", parseInt(v))}
                options={[
                  { value: "1", label: "1" },
                  { value: "3", label: "3" },
                  { value: "5", label: "5" },
                  { value: "10", label: "10" },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel>Timeout (sec)</FieldLabel>
              <NumberInput value={String(s.timeout)} onChange={(v) => u("timeout", parseInt(v))} className="w-full" />
            </div>
          </div>
        </SectionCard>

        {/* ═══ Advanced ═══ */}
        <SectionCard
          title="Advanced"
          icon={SlidersHorizontal}
          description="Performance, system, and developer options"
          delay={nextDelay()}
        >
          {/* Performance */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Performance</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pl-5">
              <SettingRow
                label="Performance Profile"
                description="Eco reduces power use, Turbo prioritizes speed."
              >
                <Select
                  value={String((s as any).performance_profile || "balanced")}
                  onChange={(v) => u("performance_profile", v)}
                  options={[
                    { value: "eco", label: "Eco" },
                    { value: "balanced", label: "Balanced" },
                    { value: "turbo", label: "Turbo" },
                    { value: "auto", label: "Auto AI" },
                  ]}
                  className="w-40"
                />
              </SettingRow>
              <SettingRow label="GPU Acceleration" description="CUDA-based AI processing">
                <Toggle enabled={s.gpu_acceleration} onChange={(v) => u("gpu_acceleration", v)} />
              </SettingRow>
              <SettingRow label="Hardware Decoding" description="Hardware video decoder">
                <Toggle enabled={s.hardware_decoding} onChange={(v) => u("hardware_decoding", v)} />
              </SettingRow>
            </div>
            <div className="pl-5 text-xs text-muted-foreground">
              Profile changes are applied through Core Sync runtime optimization and persisted in config.
            </div>
          </div>

          <Divider />

          {/* System */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MonitorSpeaker className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">System</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pl-5">
              <SettingRow label="Launch on Startup">
                <Toggle enabled={s.launch_on_startup} onChange={(v) => u("launch_on_startup", v)} />
              </SettingRow>
              <SettingRow label="Minimize to Tray">
                <Toggle enabled={s.minimize_to_tray} onChange={(v) => u("minimize_to_tray", v)} />
              </SettingRow>
              <SettingRow label="Sound Notifications">
                <Toggle enabled={s.sound_notif} onChange={(v) => u("sound_notif", v)} />
              </SettingRow>
              <SettingRow label="Desktop Notifications">
                <Toggle enabled={s.desktop_notif} onChange={(v) => u("desktop_notif", v)} />
              </SettingRow>
              <SettingRow label="Auto Update" description="Check for updates automatically">
                <Toggle enabled={s.auto_update} onChange={(v) => u("auto_update", v)} />
              </SettingRow>
            </div>
          </div>

          <Divider />

          {/* Developer */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Bug className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Developer</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pl-5">
              <SettingRow label="Debug Mode" description="Verbose logging">
                <Toggle enabled={s.debug_mode} onChange={(v) => u("debug_mode", v)} />
              </SettingRow>
              <SettingRow label="Experimental Features" description="Beta features (unstable)">
                <Toggle enabled={s.experimental_features} onChange={(v) => u("experimental_features", v)} />
              </SettingRow>
              <SettingRow label="Log Level">
                <Select
                  value={s.log_level}
                  onChange={(v) => u("log_level", v)}
                  className="w-28"
                  options={[
                    { value: "error", label: "Error" },
                    { value: "warn", label: "Warn" },
                    { value: "info", label: "Info" },
                    { value: "debug", label: "Debug" },
                    { value: "trace", label: "Trace" },
                  ]}
                />
              </SettingRow>
              <SettingRow label="System Logging" description="Save detailed logs for debugging">
                <Toggle enabled={Boolean(s.enable_logging)} onChange={(v) => u("enable_logging", v)} />
              </SettingRow>
              <SettingRow label="Single Log File" description="Use one managed log file instead of many session files">
                <Toggle enabled={Boolean((s as any).log_single_file)} onChange={(v) => u("log_single_file", v)} />
              </SettingRow>
              <SettingRow label="Log Max Size (MB)" description="Auto-truncate when file grows too large">
                <NumberInput
                  value={String((s as any).log_max_size_mb ?? 8)}
                  onChange={(v) => u("log_max_size_mb", Math.max(2, Math.min(512, parseInt(v || "8") || 8)))}
                  className="w-24"
                />
              </SettingRow>
              <SettingRow label="Log Retention (days)" description="Delete old logs automatically">
                <NumberInput
                  value={String((s as any).log_retention_days ?? 3)}
                  onChange={(v) => u("log_retention_days", Math.max(1, Math.min(365, parseInt(v || "3") || 3)))}
                  className="w-24"
                />
              </SettingRow>
              <SettingRow label="Keep Log Files" description="Maximum number of historical logs to keep">
                <NumberInput
                  value={String((s as any).log_keep_files ?? 1)}
                  onChange={(v) => u("log_keep_files", Math.max(1, Math.min(20, parseInt(v || "1") || 1)))}
                  className="w-24"
                />
              </SettingRow>
              <SettingRow label="Current Log File" description={logPath || "No active log file"}>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs border-border text-foreground hover:bg-secondary gap-1"
                  onClick={handleViewLogs}
                  disabled={logLoading}
                >
                  {logLoading ? "Loading..." : "View Logs"}
                </Button>
              </SettingRow>
            </div>
            {logTail ? (
              <div className="pl-5">
                <pre className="max-h-48 overflow-auto rounded-md border border-border/60 bg-secondary/30 p-3 text-[11px] text-foreground/90 whitespace-pre-wrap">
                  {logTail}
                </pre>
                {logSessions.length > 0 ? (
                  <div className="mt-2 text-[11px] text-muted-foreground">
                    Recent Sessions: {logSessions.slice(0, 5).map((s) => `${s.name} (${Math.round(s.size_bytes / 1024)}KB)`).join(" | ")}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <Divider />

          {/* Storage */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <HardDrive className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Storage</span>
            </div>
            <div className="pl-5 space-y-3">
              <SettingRow label="Cache Size" description="Current temp cache usage">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-primary font-semibold">{s.cache_size}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs border-border text-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 gap-1"
                    onClick={handleClearCache}
                    disabled={storageBusy}
                  >
                    <Trash2 className="h-3 w-3" />
                    {storageBusy ? "Clearing..." : "Clear"}
                  </Button>
                </div>
              </SettingRow>
              {storageStats && (
                <div className="grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                  <div>Temp: <span className="font-mono text-foreground/80">{storageStats.temp_human || "0 B"}</span></div>
                  <div>Logs: <span className="font-mono text-foreground/80">{storageStats.log_human || "0 B"}</span></div>
                  <div>Cache: <span className="font-mono text-foreground/80">{storageStats.cache_human || "0 B"}</span></div>
                  <div>Models: <span className="font-mono text-foreground/80">{storageStats.model_cache_human || "0 B"}</span></div>
                </div>
              )}
              <SettingRow label="Auto Cleanup" description="Remove temp files and logs automatically">
                <Toggle
                  enabled={Boolean(autoCleanupCfg.logs_enabled || autoCleanupCfg.downloads_temp_enabled)}
                  onChange={(v) => u("auto_cleanup", { ...autoCleanupCfg, logs_enabled: v, downloads_temp_enabled: v })}
                />
              </SettingRow>
              <SettingRow label="Cleanup Temp Files">
                <Toggle
                  enabled={Boolean(autoCleanupCfg.downloads_temp_enabled)}
                  onChange={(v) => u("auto_cleanup", { ...autoCleanupCfg, downloads_temp_enabled: v })}
                />
              </SettingRow>
              <SettingRow label="Cleanup Logs">
                <Toggle
                  enabled={Boolean(autoCleanupCfg.logs_enabled)}
                  onChange={(v) => u("auto_cleanup", { ...autoCleanupCfg, logs_enabled: v })}
                />
              </SettingRow>
              <SettingRow label="Log Retention Days" description="Delete logs older than this">
                <NumberInput
                  value={String(autoCleanupCfg.logs_max_age_days)}
                  onChange={(v) => u("auto_cleanup", { ...autoCleanupCfg, logs_max_age_days: Math.max(1, parseInt(v || "7") || 7) })}
                  className="w-24"
                />
              </SettingRow>
            </div>
          </div>
        </SectionCard>

        {/* ═══ Action Buttons ═══ */}
        <div className="flex items-center justify-between pt-3 pb-8">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
            <span className="text-[11px] text-muted-foreground font-mono">v3.0.0</span>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-secondary font-medium gap-2"
              onClick={handleReset}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to Defaults
            </Button>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 gap-2 shadow-[0_0_20px_oklch(0.80_0.16_85_/_0.2)]"
              onClick={handleSave}
            >
              <Save className="h-3.5 w-3.5" />
              {saveState === "saving" ? "Saving..." : saveState === "saved" ? "Saved" : "Save Settings"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
