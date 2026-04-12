"use client"

import { useState, useEffect, useRef } from "react"
import {
  ChevronDown,
  Upload,
  Play,
  Server,
  Check,
  AlertCircle,
  Loader2,
  RefreshCw,
  Plus,
  Trash2,
  Copy,
  Volume2,
  Cpu,
  HardDrive,
  MemoryStick,
  Gauge,
  Wifi,
  WifiOff,
  Settings2,
  Mic,
  Languages,
  Power,
  ExternalLink,
  Activity,
  ChevronRight,
  Shield,
  History, // Added from new list
  FileVideo, // Added from new list
  FileAudio, // Added from new list
  File, // Added from new list
  FolderOpen, // Added from new list
  Search, // Added from new list
  Download, // Added from new list
  Calendar, // Added from new list
  Filter, // Added from new list
  CheckCircle2, // Added from new list
  X, // Added from new list
  RotateCw, // Added from new list
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input" // Added from new list
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { nexusApi } from "@/lib/api"
import { useDebouncedConfigUpdate } from "@/hooks/use-debounced-config"
import { useNexus } from "@/hooks/use-nexus"
import { ProcessLearningLab } from "@/components/ai-tools/process-learning-lab"

/* â”€â”€â”€â”€â”€ Reusable Select â”€â”€â”€â”€â”€ */
function Select({
  value,
  onChange,
  options,
  className,
}: {
  value: string
  onChange: (val: string) => void
  options: { value: string; label: string }[]
  className?: string
}) {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none h-11 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground pl-4 pr-10 focus:outline-none focus:border-primary/50 transition-all font-medium"
      >
        {options.map((opt, idx) => (
          <option key={`${opt.value}-${idx}`} value={opt.value} className="bg-neutral-900">
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
    </div>
  )
}

/* â”€â”€â”€â”€â”€ Toggle Switch â”€â”€â”€â”€â”€ */
function Toggle({
  enabled,
  onChange,
  size = "default",
}: {
  enabled: boolean
  onChange: (val: boolean) => void
  size?: "default" | "sm"
}) {
  const h = size === "sm" ? "h-4 w-7" : "h-6 w-11"
  const dot = size === "sm" ? "h-3 w-3" : "h-5 w-5"
  const translate = size === "sm" ? "translate-x-3" : "translate-x-5"
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full transition-all duration-300 focus-visible:outline-none",
        h,
        enabled ? "bg-primary shadow-[0_0_12px_oklch(0.80_0.16_85_/_0.3)]" : "bg-white/10"
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full bg-white shadow-sm transition-all duration-300",
          dot,
          enabled ? translate : "translate-x-0.5"
        )}
      />
    </button>
  )
}

/* â”€â”€â”€â”€â”€ Section Card â”€â”€â”€â”€â”€ */
function SectionCard({
  title,
  icon,
  children,
  action,
  statusDot,
  collapsible = false,
  defaultOpen = true,
}: {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  action?: React.ReactNode
  statusDot?: React.ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10">
      <div
        role={collapsible ? "button" : undefined}
        tabIndex={collapsible ? 0 : undefined}
        onClick={collapsible ? () => setOpen(!open) : undefined}
        className={cn(
          "flex w-full items-center justify-between px-6 py-5 border-b border-white/5",
          collapsible && "cursor-pointer select-none",
          !open && "border-b-0"
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-foreground">{title}</h3>
            {statusDot}
          </div>
        </div>
        <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
          {action}
          {collapsible && (
            <ChevronRight
              className={cn(
                "h-5 w-5 text-muted-foreground transition-all duration-300",
                open && "rotate-90 text-primary"
              )}
            />
          )}
        </div>
      </div>
      {open && <div className="p-8 space-y-8 animate-in slide-in-from-top-2 duration-500">{children}</div>}
    </div>
  )
}

/* â”€â”€â”€â”€â”€ Status Indicator â”€â”€â”€â”€â”€ */
function StatusBadge({
  status,
  label,
}: {
  status: "connected" | "ready" | "error" | "loading" | "offline"
  label: string
}) {
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className={cn(
        "h-1.5 w-1.5 rounded-full",
        (status === "connected" || status === "ready") ? "bg-emerald-400 animate-pulse shadow-[0_0_8px_oklch(0.8_0.2_150)]" :
          status === "error" ? "bg-destructive shadow-[0_0_8px_oklch(0.6_0.2_20)]" :
            "bg-muted-foreground/30"
      )} />
      <span className={cn(
        "text-[11px] font-semibold tracking-wide",
        (status === "connected" || status === "ready") ? "text-emerald-400" :
          status === "error" ? "text-destructive" :
            "text-muted-foreground"
      )}>
        {label}
      </span>
    </div>
  )
}

/* â”€â”€â”€â”€â”€ Stat Card â”€â”€â”€â”€â”€ */
function StatMini({ icon, label, value, subtext }: { icon: React.ReactNode; label: string; value: string; subtext?: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/5 px-5 py-4 transition-all hover:bg-white/[0.05] hover:border-primary/20 group">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">{label}</p>
        <p className="text-xl font-bold text-foreground font-mono tabular-nums leading-tight">{value}</p>
        {subtext && <p className="text-[11px] text-muted-foreground/70 font-medium tracking-wide mt-0.5">{subtext}</p>}
      </div>
    </div>
  )
}

function ToggleCard({ label, sub, enabled, toggle }: { label: string; sub: string; enabled: boolean; toggle: () => void }) {
  return (
    <div
      onClick={toggle}
      className={cn(
        "cursor-pointer p-4 rounded-xl border transition-all flex flex-col justify-between h-24 select-none",
        enabled ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_oklch(0.80_0.16_85_/_0.05)]" : "bg-white/[0.02] border-white/5 hover:border-white/20"
      )}
    >
      <div className="flex justify-between items-start">
        <span className={cn("text-[11px] font-semibold tracking-wide", enabled ? "text-primary" : "text-muted-foreground")}>{label}</span>
        <div className={cn("h-1.5 w-1.5 rounded-full", enabled ? "bg-primary animate-pulse shadow-[0_0_8px_oklch(0.8_0.16_85)]" : "bg-white/10")} />
      </div>
      <div>
        <p className="text-[10px] text-muted-foreground font-medium tracking-wide">{sub}</p>
        <div className={cn("h-0.5 w-6 mt-2 transition-all duration-500", enabled ? "bg-primary w-12" : "bg-white/10")} />
      </div>
    </div>
  )
}

export function AIToolsPage() {
  const { stats } = useNexus()
  const sampleInputRef = useRef<HTMLInputElement | null>(null)
  const [s, setS] = useState({
    // Ollama
    ollamaModel: "llama3:latest",
    ollamaStatus: "offline" as "connected" | "ready" | "error" | "loading" | "offline",
    ollamaModelsCount: 0,
    ollamaEndpoint: "http://localhost:11434",
    ollamaAutoStart: true,
    ollamaGPULayers: "auto",
    ollamaCtxLength: "4096",
    ollamaKeepAlive: "15m",
    ollamaModels: [] as any[],

    // Local TTS
    ttsStatus: "loading" as "connected" | "ready" | "error" | "loading" | "offline",
    ttsEngines: ["Microsoft Edge TTS"],
    ttsEngine: "kokoro-tts",
    ttsEngineVoice: "af_sarah",
    profileName: "",
    profileLang: "en",
    sampleFile: "",
    sampleBlob: null as File | null,
    customVoice: "",
    ttsSpeed: [1.0],
    ttsPitch: [1.0],
    voiceProfiles: [] as any[],

    // Whisper STT
    whisperStatus: "offline" as "connected" | "ready" | "error" | "loading" | "offline",
    whisperModel: "base",
    whisperModels: [] as { value: string; label: string }[],
    whisperDevice: "cuda",
    whisperQuantization: "float16",
    whisperBatchSize: "16",
    whisperVadFilter: true,
    whisperWordTimestamps: true,
    whisperDiarization: false,
    whisperMaxSegmentLen: "30",

    // Cloud AI + Cloud TTS
    cloudAIEnabled: false,
    cloudTTSEnabled: false,
    cloudAIProvider: "auto",
    cloudTTSProvider: "auto",
    cloudAIProviderPreference: "auto",
    cloudTTSProviderPreference: "auto",
    cloudAIApiKey: "",
    cloudTTSApiKey: "",
    cloudAIMaskedKey: "",
    cloudTTSMaskedKey: "",
    cloudAIKeyRef: "",
    cloudTTSKeyRef: "",
    cloudVoiceId: "",
    localAIFallbackEnabled: true,
    cloudAIStatusLabel: "Not Tested",
    cloudTTSStatusLabel: "Not Tested",
    cloudAIFallbackReason: "",
    cloudTTSFallbackReason: "",
    quotaAIRequestsRemaining: 0,
    quotaAICharsRemaining: 0,
    quotaTTSRequestsRemaining: 0,
    quotaTtsSecondsRemaining: 0,
    limitAIRequestsPerDay: 1000,
    limitAICharsPerDay: 2000000,
    limitTTSRequestsPerDay: 1000,
    limitTtsSecondsPerDay: 36000,
    analyticsProviders: [] as Array<{ provider: string; events: number; success_rate: number; avg_latency_ms: number; fallbacks: number; estimated_cost_usd: number }>,
    analyticsTasks: [] as Array<{ task_id: string; events: number; success_rate: number; avg_latency_ms: number; fallbacks: number; last_provider: string }>,

    // System Settings
    gpuAcceleration: true,
    vramLimit: "auto",
    cacheModels: true,
    autoDownloadModels: false,
  })

  const [checking, setChecking] = useState<Record<string, boolean>>({})
  const scheduleConfigUpdate = useDebouncedConfigUpdate(250)

  useEffect(() => {
    // Initial Sync
    const syncAll = async () => {
      try {
        const [voices, ollama, tts, whisper, whisperModels, config, providerConfig, providerStatus, providerQuota, providerAnalytics] = await Promise.allSettled([
          nexusApi.getVoices(),
          nexusApi.getOllamaStatus(),
          nexusApi.getTtsStatus(),
          nexusApi.getWhisperStatus(),
          nexusApi.getWhisperModels(),
          nexusApi.getConfig(),
          nexusApi.getProvidersConfig(),
          nexusApi.getProvidersStatus(),
          nexusApi.getProvidersQuota(),
          nexusApi.getProvidersAnalytics(200),
        ])

        const providerCfg = providerConfig.status === "fulfilled" ? providerConfig.value : {}
        const providerStat = providerStatus.status === "fulfilled" ? providerStatus.value : {}
        const providerQ = providerQuota.status === "fulfilled" ? providerQuota.value : {}
        const providerA = providerAnalytics.status === "fulfilled" ? providerAnalytics.value : {}
        const aiLimits = ((providerCfg?.ai?.limits || providerCfg?.cloud_ai_limits) || {}) as Record<string, number>
        const ttsLimits = ((providerCfg?.tts?.limits || providerCfg?.cloud_tts_limits) || {}) as Record<string, number>
        const aiRemaining = ((providerQ?.ai?.remaining || providerStat?.ai?.quota?.remaining) || {}) as Record<string, number>
        const ttsRemaining = ((providerQ?.tts?.remaining || providerStat?.tts?.quota?.remaining) || {}) as Record<string, number>
        const aiMasked = (providerCfg?.keys_masked?.ai_api_key || providerCfg?.keys_masked?.openai_api_key || "") as string
        const ttsMasked = (providerCfg?.keys_masked?.tts_api_key || providerCfg?.keys_masked?.elevenlabs_api_key || "") as string

        setS(prev => ({
          ...prev,
          voiceProfiles: voices.status === 'fulfilled' ? voices.value.profiles || [] : [],
          ollamaStatus: ollama.status === 'fulfilled' ? (ollama.value.status === "connected" ? "connected" : "offline") : "error",
          ollamaModels: ollama.status === 'fulfilled' ? ollama.value.models || [] : [],
          ollamaModelsCount: ollama.status === 'fulfilled' ? ollama.value.models?.length || 0 : 0,
          ttsStatus: tts.status === 'fulfilled' ? (tts.value.status === "Ready" ? "ready" : "offline") : "error",
          ttsEngines: tts.status === 'fulfilled' ? tts.value.engines || ["Microsoft Edge TTS"] : ["Microsoft Edge TTS"],
          whisperStatus: whisper.status === 'fulfilled' ? (whisper.value.status === "Available" ? "ready" : "offline") : "error",
          whisperModels: whisperModels.status === 'fulfilled'
            ? (Array.isArray(whisperModels.value?.installed_models) ? whisperModels.value.installed_models : []).map((m: any) => ({
              value: String(m),
              label: String(m),
            }))
            : prev.whisperModels,
          ollamaModel: config.status === 'fulfilled' ? config.value.ollama_model || prev.ollamaModel : prev.ollamaModel,
          ollamaEndpoint: config.status === 'fulfilled' ? config.value.ollama_endpoint || prev.ollamaEndpoint : prev.ollamaEndpoint,
          whisperModel: config.status === 'fulfilled' ? config.value.whisper_model || prev.whisperModel : prev.whisperModel,
          ttsEngine: config.status === 'fulfilled' ? String(config.value.tts_engine || prev.ttsEngine) : prev.ttsEngine,
          ttsEngineVoice: config.status === 'fulfilled' ? String(config.value.dubbing_voice || prev.ttsEngineVoice) : prev.ttsEngineVoice,
          cloudAIEnabled: providerConfig.status === "fulfilled" ? Boolean(providerCfg?.cloud_ai_enabled) : prev.cloudAIEnabled,
          cloudTTSEnabled: providerConfig.status === "fulfilled" ? Boolean(providerCfg?.cloud_tts_enabled ?? providerCfg?.cloud_ai_enabled) : prev.cloudTTSEnabled,
          cloudAIProvider: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_ai_provider || providerCfg?.cloud_provider || "auto") : prev.cloudAIProvider,
          cloudTTSProvider: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_tts_provider || providerCfg?.cloud_provider || "auto") : prev.cloudTTSProvider,
          cloudAIProviderPreference: providerConfig.status === "fulfilled"
            ? String(providerCfg?.ai_provider_preference || providerCfg?.ai?.provider_preference || "auto")
            : prev.cloudAIProviderPreference,
          cloudTTSProviderPreference: providerConfig.status === "fulfilled"
            ? String(providerCfg?.tts_provider_preference || providerCfg?.tts?.provider_preference || "auto")
            : prev.cloudTTSProviderPreference,
          cloudAIApiKey: aiMasked || prev.cloudAIApiKey,
          cloudTTSApiKey: ttsMasked || prev.cloudTTSApiKey,
          cloudAIMaskedKey: aiMasked || prev.cloudAIMaskedKey,
          cloudTTSMaskedKey: ttsMasked || prev.cloudTTSMaskedKey,
          cloudAIKeyRef: providerConfig.status === "fulfilled" ? String(providerCfg?.ai_key_ref || providerCfg?.cloud_key_ref || "") : prev.cloudAIKeyRef,
          cloudTTSKeyRef: providerConfig.status === "fulfilled" ? String(providerCfg?.tts_key_ref || providerCfg?.cloud_key_ref || "") : prev.cloudTTSKeyRef,
          cloudVoiceId: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_voice_id || "") : prev.cloudVoiceId,
          localAIFallbackEnabled: providerConfig.status === "fulfilled"
            ? Boolean(providerCfg?.local_ai_fallback_enabled ?? true)
            : prev.localAIFallbackEnabled,
          cloudAIStatusLabel: providerStatus.status === "fulfilled"
            ? `Active: ${String(providerStat?.ai?.active_provider || providerStat?.active_provider_ai || "local")}`
            : prev.cloudAIStatusLabel,
          cloudTTSStatusLabel: providerStatus.status === "fulfilled"
            ? `Active: ${String(providerStat?.tts?.active_provider || providerStat?.active_provider_tts || "local")}`
            : prev.cloudTTSStatusLabel,
          cloudAIFallbackReason: providerStatus.status === "fulfilled"
            ? String(providerStat?.ai?.fallback_reason || providerStat?.fallback_reason_ai || "")
            : prev.cloudAIFallbackReason,
          cloudTTSFallbackReason: providerStatus.status === "fulfilled"
            ? String(providerStat?.tts?.fallback_reason || providerStat?.fallback_reason_tts || "")
            : prev.cloudTTSFallbackReason,
          quotaAIRequestsRemaining: Number(aiRemaining?.requests ?? prev.quotaAIRequestsRemaining),
          quotaAICharsRemaining: Number(aiRemaining?.chars ?? prev.quotaAICharsRemaining),
          quotaTTSRequestsRemaining: Number(ttsRemaining?.requests ?? prev.quotaTTSRequestsRemaining),
          quotaTtsSecondsRemaining: Number(ttsRemaining?.tts_seconds ?? prev.quotaTtsSecondsRemaining),
          limitAIRequestsPerDay: Number(aiLimits?.requests_per_day ?? prev.limitAIRequestsPerDay),
          limitAICharsPerDay: Number(aiLimits?.chars_per_day ?? prev.limitAICharsPerDay),
          limitTTSRequestsPerDay: Number(ttsLimits?.requests_per_day ?? prev.limitTTSRequestsPerDay),
          limitTtsSecondsPerDay: Number(ttsLimits?.tts_seconds_per_day ?? prev.limitTtsSecondsPerDay),
          analyticsProviders: Array.isArray(providerA?.providers) ? providerA.providers : prev.analyticsProviders,
          analyticsTasks: Array.isArray(providerA?.tasks) ? providerA.tasks : prev.analyticsTasks,
        }))
      } catch (err) {
        console.warn("AI Sync failed", err)
      }
    }
    syncAll()
  }, [])

  const CONFIG_MAP: Record<string, string> = {
    ollamaModel: "ollama_model",
    ollamaEndpoint: "ollama_endpoint",
    ttsEngine: "tts_engine",
    ttsEngineVoice: "dubbing_voice",
    ttsSpeed: "tts_speed",
    ttsPitch: "tts_pitch",
    whisperModel: "whisper_model",
    whisperDevice: "whisper_device",
    whisperQuantization: "whisper_quantization",
    whisperBatchSize: "whisper_batch_size",
    whisperVadFilter: "whisper_vad_filter",
    whisperWordTimestamps: "whisper_word_timestamps",
    whisperDiarization: "whisper_diarization",
    whisperMaxSegmentLen: "whisper_max_segment_len",
    gpuAcceleration: "gpu_acceleration",
  }

  const u = (key: string, value: any) => {
    setS(p => ({ ...p, [key]: value }))
    const mapped = CONFIG_MAP[key]
    if (mapped) {
      if (key === "ttsSpeed" || key === "ttsPitch") {
        scheduleConfigUpdate({ [mapped]: value })
      } else {
        nexusApi.updateConfig({ [mapped]: value }).catch(() => {})
      }
    }
  }

  const performCheck = async (type: "ollama" | "tts" | "whisper") => {
    setChecking(prev => ({ ...prev, [type]: true }))
    try {
      if (type === "ollama") {
        const data = await nexusApi.getOllamaStatus()
        u("ollamaStatus", data.status === "connected" ? "connected" : "offline")
        u("ollamaModels", data.models || [])
        u("ollamaModelsCount", data.models?.length || 0)
      } else if (type === "tts") {
        const data = await nexusApi.getTtsStatus()
        u("ttsStatus", data.status === "Ready" ? "ready" : "offline")
        u("ttsEngines", data.engines || ["Microsoft Edge TTS"])
      } else if (type === "whisper") {
        const data = await nexusApi.getWhisperStatus()
        u("whisperStatus", data.status === "Available" ? "ready" : "offline")
        const models = await nexusApi.getWhisperModels()
        const installed = Array.isArray(models?.installed_models) ? models.installed_models : []
        u("whisperModels", installed.map((m: any) => ({ value: String(m), label: String(m) })))
      }
    } catch (e) {
      u(`${type}Status`, "error")
    }
    setChecking(prev => ({ ...prev, [type]: false }))
  }

  const handleInitiateCloning = async () => {
    try {
      if (!s.sampleBlob) {
        throw new Error("Please upload a voice sample first.")
      }
      const upload = await nexusApi.uploadVoiceProfile({
        engine: s.ttsEngine,
        profile_name: s.profileName || "custom_voice",
        language: s.profileLang,
        file: s.sampleBlob,
      })
      if (Array.isArray(upload?.profiles) && upload.profiles.length > 0) {
        u("voiceProfiles", upload.profiles)
      }
      if (upload?.voice_id) {
        u("ttsEngineVoice", String(upload.voice_id))
      }
      await nexusApi.updateConfig({
        profile_name: s.profileName,
        profile_lang: s.profileLang,
        tts_engine: s.ttsEngine,
        dubbing_voice: s.ttsEngineVoice,
      })
      await performCheck("tts")
    } catch (err) {
      console.warn("Voice cloning init failed:", err)
    }
  }

  useEffect(() => {
    const engine = String(s.ttsEngine || "")
    if (!engine) return
    nexusApi.getVoices(engine).then((res: any) => {
      const rows = Array.isArray(res?.profiles) ? res.profiles : (Array.isArray(res?.voices) ? res.voices : [])
      const mapped = rows
        .map((v: any) => ({ id: String(v?.id || ""), name: String(v?.name || v?.id || "voice") }))
        .filter((v: any) => v.id)
      if (mapped.length > 0) {
        u("voiceProfiles", mapped)
        if (!mapped.some((m: any) => m.id === s.ttsEngineVoice)) {
          u("ttsEngineVoice", mapped[0].id)
        }
      }
    }).catch(() => {})
  }, [s.ttsEngine])

  const handlePreviewVoice = async () => {
    try {
      const res = await nexusApi.ttsPreview(String(s.ttsEngine || ""), String(s.ttsEngineVoice || ""), "This is CYGNOVA neural preview.")
      if (res?.status === "ok" && res.audio_base64) {
        const audio = new Audio(`data:${res.mime || "audio/wav"};base64,${res.audio_base64}`)
        await audio.play()
      }
    } catch (err) {
      console.warn("TTS preview failed", err)
    }
  }

  const refreshProviderTelemetry = async () => {
    const [cfg, stat, quota, analytics] = await Promise.allSettled([
      nexusApi.getProvidersConfig(),
      nexusApi.getProvidersStatus(),
      nexusApi.getProvidersQuota(),
      nexusApi.getProvidersAnalytics(200),
    ])

    const cfgValue = cfg.status === "fulfilled" ? cfg.value : {}
    const statValue = stat.status === "fulfilled" ? stat.value : {}
    const quotaValue = quota.status === "fulfilled" ? quota.value : {}
    const analyticsValue = analytics.status === "fulfilled" ? analytics.value : {}
    const aiLimits = ((cfgValue?.ai?.limits || cfgValue?.cloud_ai_limits) || {}) as Record<string, number>
    const ttsLimits = ((cfgValue?.tts?.limits || cfgValue?.cloud_tts_limits) || {}) as Record<string, number>
    const aiRemaining = ((quotaValue?.ai?.remaining || statValue?.ai?.quota?.remaining) || {}) as Record<string, number>
    const ttsRemaining = ((quotaValue?.tts?.remaining || statValue?.tts?.quota?.remaining) || {}) as Record<string, number>
    const aiMasked = (cfgValue?.keys_masked?.ai_api_key || cfgValue?.keys_masked?.openai_api_key || "") as string
    const ttsMasked = (cfgValue?.keys_masked?.tts_api_key || cfgValue?.keys_masked?.elevenlabs_api_key || "") as string

    setS(prev => ({
      ...prev,
      cloudAIEnabled: cfg.status === "fulfilled" ? Boolean(cfgValue?.cloud_ai_enabled) : prev.cloudAIEnabled,
      cloudTTSEnabled: cfg.status === "fulfilled" ? Boolean(cfgValue?.cloud_tts_enabled ?? cfgValue?.cloud_ai_enabled) : prev.cloudTTSEnabled,
      cloudAIProvider: cfg.status === "fulfilled" ? String(cfgValue?.cloud_ai_provider || cfgValue?.cloud_provider || prev.cloudAIProvider) : prev.cloudAIProvider,
      cloudTTSProvider: cfg.status === "fulfilled" ? String(cfgValue?.cloud_tts_provider || cfgValue?.cloud_provider || prev.cloudTTSProvider) : prev.cloudTTSProvider,
      cloudAIProviderPreference: cfg.status === "fulfilled"
        ? String(cfgValue?.ai_provider_preference || cfgValue?.ai?.provider_preference || prev.cloudAIProviderPreference)
        : prev.cloudAIProviderPreference,
      cloudTTSProviderPreference: cfg.status === "fulfilled"
        ? String(cfgValue?.tts_provider_preference || cfgValue?.tts?.provider_preference || prev.cloudTTSProviderPreference)
        : prev.cloudTTSProviderPreference,
      cloudAIApiKey: aiMasked || prev.cloudAIApiKey,
      cloudTTSApiKey: ttsMasked || prev.cloudTTSApiKey,
      cloudAIMaskedKey: aiMasked || prev.cloudAIMaskedKey,
      cloudTTSMaskedKey: ttsMasked || prev.cloudTTSMaskedKey,
      cloudAIKeyRef: cfg.status === "fulfilled" ? String(cfgValue?.ai_key_ref || cfgValue?.cloud_key_ref || "") : prev.cloudAIKeyRef,
      cloudTTSKeyRef: cfg.status === "fulfilled" ? String(cfgValue?.tts_key_ref || cfgValue?.cloud_key_ref || "") : prev.cloudTTSKeyRef,
      cloudVoiceId: cfg.status === "fulfilled" ? String(cfgValue?.cloud_voice_id || prev.cloudVoiceId) : prev.cloudVoiceId,
      localAIFallbackEnabled: cfg.status === "fulfilled"
        ? Boolean(cfgValue?.local_ai_fallback_enabled ?? prev.localAIFallbackEnabled)
        : prev.localAIFallbackEnabled,
      cloudAIStatusLabel: stat.status === "fulfilled"
        ? `Active: ${String(statValue?.ai?.active_provider || statValue?.active_provider_ai || "local")}`
        : prev.cloudAIStatusLabel,
      cloudTTSStatusLabel: stat.status === "fulfilled"
        ? `Active: ${String(statValue?.tts?.active_provider || statValue?.active_provider_tts || "local")}`
        : prev.cloudTTSStatusLabel,
      cloudAIFallbackReason: stat.status === "fulfilled"
        ? String(statValue?.ai?.fallback_reason || statValue?.fallback_reason_ai || "")
        : prev.cloudAIFallbackReason,
      cloudTTSFallbackReason: stat.status === "fulfilled"
        ? String(statValue?.tts?.fallback_reason || statValue?.fallback_reason_tts || "")
        : prev.cloudTTSFallbackReason,
      quotaAIRequestsRemaining: Number(aiRemaining?.requests ?? prev.quotaAIRequestsRemaining),
      quotaAICharsRemaining: Number(aiRemaining?.chars ?? prev.quotaAICharsRemaining),
      quotaTTSRequestsRemaining: Number(ttsRemaining?.requests ?? prev.quotaTTSRequestsRemaining),
      quotaTtsSecondsRemaining: Number(ttsRemaining?.tts_seconds ?? prev.quotaTtsSecondsRemaining),
      limitAIRequestsPerDay: Number(aiLimits?.requests_per_day ?? prev.limitAIRequestsPerDay),
      limitAICharsPerDay: Number(aiLimits?.chars_per_day ?? prev.limitAICharsPerDay),
      limitTTSRequestsPerDay: Number(ttsLimits?.requests_per_day ?? prev.limitTTSRequestsPerDay),
      limitTtsSecondsPerDay: Number(ttsLimits?.tts_seconds_per_day ?? prev.limitTtsSecondsPerDay),
      analyticsProviders: Array.isArray(analyticsValue?.providers) ? analyticsValue.providers : prev.analyticsProviders,
      analyticsTasks: Array.isArray(analyticsValue?.tasks) ? analyticsValue.tasks : prev.analyticsTasks,
    }))
  }

  const handleValidateCloudLink = async () => {
    try {
      const payload: Record<string, unknown> = {
        cloud_ai_enabled: s.cloudAIEnabled,
        cloud_tts_enabled: s.cloudTTSEnabled,
        cloud_ai_provider: s.cloudAIProvider,
        cloud_tts_provider: s.cloudTTSProvider,
        cloud_voice_id: s.cloudVoiceId,
        local_ai_fallback_enabled: s.localAIFallbackEnabled,
        ai_provider_preference: s.cloudAIProviderPreference,
        tts_provider_preference: s.cloudTTSProviderPreference,
        cloud_ai_limits: {
          requests_per_day: Number(s.limitAIRequestsPerDay || 1000),
          chars_per_day: Number(s.limitAICharsPerDay || 2000000),
        },
        cloud_tts_limits: {
          requests_per_day: Number(s.limitTTSRequestsPerDay || 1000),
          tts_seconds_per_day: Number(s.limitTtsSecondsPerDay || 36000),
        },
      }
      const aiKey = String(s.cloudAIApiKey || "").trim()
      const ttsKey = String(s.cloudTTSApiKey || "").trim()
      if (aiKey && !aiKey.includes("*")) {
        payload.ai_api_key = aiKey
      }
      if (ttsKey && !ttsKey.includes("*")) {
        payload.tts_api_key = ttsKey
      }

      await nexusApi.updateProvidersConfig(payload)
      const aiProviderToTest = s.cloudAIProviderPreference === "auto" ? s.cloudAIProvider : s.cloudAIProviderPreference
      const ttsProviderToTest = s.cloudTTSProviderPreference === "auto" ? s.cloudTTSProvider : s.cloudTTSProviderPreference
      const [aiTestResp, ttsTestResp] = await Promise.all([
        nexusApi.testProviderByOperation(aiProviderToTest, "ai"),
        nexusApi.testProviderByOperation(ttsProviderToTest, "tts"),
      ])
      await refreshProviderTelemetry()
      setS(prev => ({
        ...prev,
        cloudAIStatusLabel: aiTestResp?.ok
          ? `Provider ${String(aiTestResp?.provider || aiProviderToTest)} reachable`
          : `Provider ${String(aiTestResp?.provider || aiProviderToTest)} test failed`,
        cloudTTSStatusLabel: ttsTestResp?.ok
          ? `Provider ${String(ttsTestResp?.provider || ttsProviderToTest)} reachable`
          : `Provider ${String(ttsTestResp?.provider || ttsProviderToTest)} test failed`,
        cloudAIFallbackReason: String(aiTestResp?.health?.detail || prev.cloudAIFallbackReason || ""),
        cloudTTSFallbackReason: String(ttsTestResp?.health?.detail || prev.cloudTTSFallbackReason || ""),
      }))
    } catch (err) {
      console.warn("Cloud auth validation failed:", err)
      setS(prev => ({ ...prev, cloudAIStatusLabel: "Provider test failed", cloudTTSStatusLabel: "Provider test failed" }))
    }
  }

  return (
    <div className="p-8 lg:p-12 max-w-[1500px] animate-in fade-in duration-700">
      <PageHeader
        title="Neural Foundry"
        description="Architect the cognitive core of your studio environment."
      />

      {/* â•â•â• Neural Health Metrics â•â•â• */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
        <StatMini
          icon={<Cpu className="h-5 w-5 text-primary" />}
          label="Neural Core"
          value={(stats?.cpu || 0) + "%"}
          subtext="Vector Optimization"
        />
        <StatMini
          icon={<MemoryStick className="h-5 w-5 text-primary" />}
          label="Memory Fabric"
          value={(stats?.ram || 0) + "%"}
          subtext="Active Model Pools"
        />
        <StatMini
          icon={<HardDrive className="h-5 w-5 text-primary" />}
          label="VRAM Matrix"
          value={(stats?.gpu?.load ? stats.gpu.load.toFixed(0) : 0) + "%"}
          subtext={stats?.gpu?.name || "CUDA Context Missing"}
        />
        <StatMini
          icon={<Activity className="h-5 w-5 text-primary" />}
          label="Sync Cycles"
          value={String(stats?.tasks_active || 0)}
          subtext="System Heartbeat"
        />
      </div>

      <div className="space-y-8">
        {/* â•â•â• OLLAMA MODULE â•â•â• */}
        <SectionCard
          title="Cognitive Matrix (Ollama)"
          icon={<Server className="h-5 w-5 text-primary" />}
          statusDot={<StatusBadge status={s.ollamaStatus} label={s.ollamaStatus === "connected" ? `Linked: ${s.ollamaModel}` : "Connection Cut"} />}
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => performCheck("ollama")}
              disabled={checking.ollama}
              className="border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]"
            >
              {checking.ollama ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5 mr-2" />}
              Refresh Nexus
            </Button>
          }
        >
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Identity Vector (Model)</label>
                <Select
                  value={s.ollamaModel}
                  onChange={(v) => u("ollamaModel", v)}
                  options={s.ollamaModels.length > 0 ?
                    s.ollamaModels.map((m: any) => ({ value: m.name, label: m.name })) :
                    [{ value: "llama3:latest", label: "llama3:latest (Default)" }]
                  }
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Synaptic Node (API Endpoint)</label>
                <div className="relative group">
                  <input
                    type="text"
                    value={s.ollamaEndpoint}
                    onChange={(e) => u("ollamaEndpoint", e.target.value)}
                    className="w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none transition-all group-hover:border-white/10"
                  />
                  <Wifi className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">GPU Layering</label>
                <Select value={s.ollamaGPULayers} onChange={(v) => u("ollamaGPULayers", v)} options={[
                  { value: "auto", label: "Auto-Balance" },
                  { value: "0", label: "CPU Only" },
                  { value: "32", label: "32 Layers" },
                  { value: "99", label: "Pure GPU" }
                ]} />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Context Matrix</label>
                <Select value={s.ollamaCtxLength} onChange={(v) => u("ollamaCtxLength", v)} options={[
                  { value: "4096", label: "4096 (Standard)" },
                  { value: "8192", label: "8192 (Deep)" },
                  { value: "16384", label: "16k (Pro)" }
                ]} />
              </div>
              <div className="col-span-2 mt-2 flex items-center justify-between p-5 bg-primary/5 border border-primary/10 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_primary]" />
                  <span className="text-[11px] font-semibold tracking-wide">Automated Neural Startup</span>
                </div>
                <Toggle enabled={s.ollamaAutoStart} onChange={(v) => u("ollamaAutoStart", v)} />
              </div>
            </div>
          </div>
        </SectionCard>

        {/* â•â•â• SPEECH SYNTHESIS â•â•â• */}
        <SectionCard
          title="Vocal Synthesis (Neural TTS)"
          icon={<Volume2 className="h-5 w-5 text-primary" />}
          statusDot={<StatusBadge status={s.ttsStatus} label={s.ttsStatus === "ready" ? "Voice Matrix Online" : "Disconnected"} />}
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => performCheck("tts")}
              className="border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]"
            >
              Scan Engines
            </Button>
          }
        >
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Synthesis Engine</label>
                  <Select value={s.ttsEngine} onChange={(v) => u("ttsEngine", v)} options={
                    s.ttsEngines.map(e => ({ value: e, label: e }))
                  } />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Voice Profile</label>
                  <Select value={s.ttsEngineVoice} onChange={(v) => u("ttsEngineVoice", v)} options={
                    s.voiceProfiles.length > 0 ?
                      s.voiceProfiles.map(vp => ({ value: vp.id, label: vp.name })) :
                      [{ value: "af_sarah", label: "Sarah (US)" }, { value: "bn-BD-Priya", label: "Priya (BD)" }]
                  } />
                </div>
              </div>

              <div className="space-y-8 p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">Speech Velocity</span>
                    <span className="text-xs font-mono text-primary font-bold">{s.ttsSpeed[0]}x</span>
                  </div>
                  <Slider value={s.ttsSpeed} onValueChange={(v) => u("ttsSpeed", v)} min={0.5} max={2.0} step={0.1} />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">Pitch resonance</span>
                    <span className="text-xs font-mono text-primary font-bold">{Math.round(s.ttsPitch[0] * 100)}%</span>
                  </div>
                  <Slider value={s.ttsPitch} onValueChange={(v) => u("ttsPitch", v)} min={0.5} max={1.5} step={0.05} />
                </div>
              </div>
              <div className="flex items-center justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handlePreviewVoice}
                  className="border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]"
                >
                  <Play className="h-3.5 w-3.5 mr-2" />
                  Preview Voice
                </Button>
              </div>
            </div>

            <div className="glass-morphism rounded-3xl border border-white/5 bg-white/[0.02] p-8 space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Mic className="h-24 w-24 text-primary" />
              </div>
              <h4 className="text-xs font-semibold tracking-wide flex items-center gap-3">
                <Mic className="h-4 w-4 text-primary" /> Vocal Cloning Lab
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="Identity Name"
                  className="h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-xs font-bold outline-none focus:border-primary/50"
                  value={s.profileName}
                  onChange={e => u("profileName", e.target.value)}
                />
                <Select value={s.profileLang} onChange={v => u("profileLang", v)} options={[
                  { value: "en", label: "English" }, { value: "bn", label: "Bengali" }, { value: "hi", label: "Hindi" }
                ]} />
              </div>
              <div
                className="h-32 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center group/drop hover:border-primary/40 hover:bg-primary/[0.02] transition-all cursor-pointer"
                onClick={() => sampleInputRef.current?.click()}
              >
                <Upload className="h-7 w-7 text-muted-foreground group-hover/drop:text-primary mb-3 group-hover/drop:scale-110 transition-all" />
                <span className="text-[11px] text-muted-foreground font-semibold tracking-wide">
                  {s.sampleFile ? `Sample: ${s.sampleFile}` : "Inject Neural Sample (HQ Audio)"}
                </span>
              </div>
              <input
                ref={sampleInputRef}
                type="file"
                accept=".wav,.mp3,.flac,.m4a,.ogg,.safetensors"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null
                  u("sampleBlob", file)
                  u("sampleFile", file ? file.name : "")
                }}
              />
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white font-black tracking-[0.2em] h-12 rounded-xl shadow-[0_0_20px_oklch(0.8_0.16_85_/_0.2)]"
                onClick={handleInitiateCloning}
              >
                INITIATE CLONING
              </Button>
            </div>
          </div>
        </SectionCard>

        {/* â•â•â• COGNITIVE PERCEPTION â•â•â• */}
        <SectionCard
          title="Cognitive Perception (Whisper)"
          icon={<Mic className="h-5 w-5 text-primary" />}
          statusDot={<StatusBadge status={s.whisperStatus} label={s.whisperStatus === "ready" ? "Neural Sensors Active" : "Inert"} />}
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => performCheck("whisper")}
              className="border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]"
            >
              Probe Sensors
            </Button>
          }
        >
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Model Complexity</label>
                <Select value={s.whisperModel} onChange={v => u("whisperModel", v)} options={
                  s.whisperModels.length > 0
                    ? s.whisperModels
                    : [
                        { value: "turbo", label: "Turbo" },
                        { value: "large-v3", label: "Large-v3 (Studio)" },
                        { value: "base", label: "Base (Balanced)" },
                      ]
                } />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Neural Hardware</label>
                <Select value={s.whisperDevice} onChange={v => u("whisperDevice", v)} options={[
                  { value: "cuda", label: "NVIDIA CUDA Matrix" },
                  { value: "cpu", label: "System Processor" }
                ]} />
              </div>
            </div>

            <div className="xl:col-span-2 space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                <ToggleCard label="VAD Filter" sub="Silence Purge" enabled={s.whisperVadFilter} toggle={() => u("whisperVadFilter", !s.whisperVadFilter)} />
                <ToggleCard label="Word Clock" sub="Precision Marks" enabled={s.whisperWordTimestamps} toggle={() => u("whisperWordTimestamps", !s.whisperWordTimestamps)} />
                <ToggleCard label="Diarization" sub="Speaker ID" enabled={s.whisperDiarization} toggle={() => u("whisperDiarization", !s.whisperDiarization)} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Quantization</label>
                  <Select value={s.whisperQuantization} onChange={v => u("whisperQuantization", v)} options={[
                    { value: "float16", label: "float16" }, { value: "int8", label: "int8" }
                  ]} />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Flux Rate</label>
                  <Select value={s.whisperBatchSize} onChange={v => u("whisperBatchSize", v)} options={[
                    { value: "16", label: "16 (Mid)" }, { value: "32", label: "32 (High)" }
                  ]} />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Segment Limit</label>
                  <Select value={s.whisperMaxSegmentLen} onChange={v => u("whisperMaxSegmentLen", v)} options={[
                    { value: "30", label: "30s" }, { value: "60", label: "60s" }
                  ]} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Process Learning Studio"
          icon={<History className="h-5 w-5 text-primary" />}
          collapsible
          defaultOpen={false}
        >
          <ProcessLearningLab />
        </SectionCard>

        {/* â•â•â• CLOUD INTEGRATION â•â•â• */}
        <SectionCard
          title="Cloud Bridge (AI + TTS Split)"
          icon={s.cloudAIEnabled || s.cloudTTSEnabled ? <Wifi className="h-5 w-5 text-primary" /> : <WifiOff className="h-5 w-5 text-muted-foreground" />}
          collapsible
          defaultOpen={false}
        >
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <div className="flex items-center gap-4">
                  <Toggle enabled={s.cloudAIEnabled} onChange={(v) => u("cloudAIEnabled", v)} />
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide">Cloud AI Path</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5 tracking-wide">Translation / reasoning operations</p>
                  </div>
                </div>
                {s.cloudAIEnabled ? <StatusBadge status="connected" label="Enabled" /> : <StatusBadge status="offline" label="Disabled" />}
              </div>
              <div className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <div className="flex items-center gap-4">
                  <Toggle enabled={s.cloudTTSEnabled} onChange={(v) => u("cloudTTSEnabled", v)} />
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide">Cloud TTS Path</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5 tracking-wide">Speech synthesis operations</p>
                  </div>
                </div>
                {s.cloudTTSEnabled ? <StatusBadge status="connected" label="Enabled" /> : <StatusBadge status="offline" label="Disabled" />}
              </div>
            </div>

            {(s.cloudAIEnabled || s.cloudTTSEnabled) && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">AI ACTIVE</p>
                    <p className="mt-1 text-xs font-bold text-primary">{s.cloudAIStatusLabel}</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">TTS ACTIVE</p>
                    <p className="mt-1 text-xs font-bold text-primary">{s.cloudTTSStatusLabel}</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">AI REQ</p>
                    <p className="mt-1 text-sm font-mono font-bold">{s.quotaAIRequestsRemaining}</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">AI CHAR</p>
                    <p className="mt-1 text-sm font-mono font-bold">{s.quotaAICharsRemaining}</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">TTS REQ</p>
                    <p className="mt-1 text-sm font-mono font-bold">{s.quotaTTSRequestsRemaining}</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">TTS SEC</p>
                    <p className="mt-1 text-sm font-mono font-bold">{s.quotaTtsSecondsRemaining}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="space-y-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                    <h5 className="text-[11px] font-semibold tracking-wide text-primary">Cloud AI Control</h5>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">AI Provider</label>
                      <Select value={s.cloudAIProvider} onChange={v => u("cloudAIProvider", v)} options={[
                        { value: "auto", label: "Auto (OpenAI > Generic > Local)" },
                        { value: "openai", label: "OpenAI" },
                        { value: "generic", label: "Generic REST" },
                        { value: "local", label: "Force Local" },
                      ]} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">AI Preference</label>
                      <Select value={s.cloudAIProviderPreference} onChange={v => u("cloudAIProviderPreference", v)} options={[
                        { value: "auto", label: "Auto-Router" },
                        { value: "openai", label: "Prefer OpenAI" },
                        { value: "generic", label: "Prefer Generic REST" },
                        { value: "local", label: "Force Local" }
                      ]} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">AI API Key</label>
                      <div className="relative">
                        <input
                          type="password"
                          placeholder={s.cloudAIMaskedKey || "sk-****************"}
                          className="w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none"
                          value={s.cloudAIApiKey}
                          onChange={e => u("cloudAIApiKey", e.target.value)}
                        />
                        <Shield className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                      </div>
                      {s.cloudAIKeyRef ? <p className="text-[10px] text-muted-foreground">Key Ref: <span className="font-mono">{s.cloudAIKeyRef}</span></p> : null}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold tracking-wide text-muted-foreground">AI Requests/Day</label>
                        <Input
                          type="number"
                          min={1}
                          value={s.limitAIRequestsPerDay}
                          onChange={(e) => u("limitAIRequestsPerDay", Number(e.target.value || 0))}
                          className="h-10 bg-black/40 border-white/10 font-mono text-xs"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold tracking-wide text-muted-foreground">AI Chars/Day</label>
                        <Input
                          type="number"
                          min={1000}
                          value={s.limitAICharsPerDay}
                          onChange={(e) => u("limitAICharsPerDay", Number(e.target.value || 0))}
                          className="h-10 bg-black/40 border-white/10 font-mono text-xs"
                        />
                      </div>
                    </div>
                    {!!s.cloudAIFallbackReason && (
                      <p className="text-[10px] text-amber-400/90 tracking-wide">AI fallback: {s.cloudAIFallbackReason}</p>
                    )}
                  </div>

                  <div className="space-y-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                    <h5 className="text-[11px] font-semibold tracking-wide text-primary">Cloud TTS Control</h5>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">TTS Provider</label>
                      <Select value={s.cloudTTSProvider} onChange={v => u("cloudTTSProvider", v)} options={[
                        { value: "auto", label: "Auto (ElevenLabs > OpenAI > Local)" },
                        { value: "elevenlabs", label: "ElevenLabs" },
                        { value: "openai", label: "OpenAI TTS" },
                        { value: "generic", label: "Generic REST" },
                        { value: "local", label: "Force Local" },
                      ]} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">TTS Preference</label>
                      <Select value={s.cloudTTSProviderPreference} onChange={v => u("cloudTTSProviderPreference", v)} options={[
                        { value: "auto", label: "Auto-Router" },
                        { value: "elevenlabs", label: "Prefer ElevenLabs" },
                        { value: "openai", label: "Prefer OpenAI" },
                        { value: "generic", label: "Prefer Generic REST" },
                        { value: "local", label: "Force Local" }
                      ]} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">TTS API Key</label>
                      <div className="relative">
                        <input
                          type="password"
                          placeholder={s.cloudTTSMaskedKey || "elv-****************"}
                          className="w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none"
                          value={s.cloudTTSApiKey}
                          onChange={e => u("cloudTTSApiKey", e.target.value)}
                        />
                        <Shield className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                      </div>
                      {s.cloudTTSKeyRef ? <p className="text-[10px] text-muted-foreground">Key Ref: <span className="font-mono">{s.cloudTTSKeyRef}</span></p> : null}
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Vocal ID Identity</label>
                      <div className="relative group">
                        <input
                          placeholder="Voice UUID / Tag"
                          className="w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none"
                          value={s.cloudVoiceId}
                          onChange={e => u("cloudVoiceId", e.target.value)}
                        />
                        <ExternalLink className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40 group-hover:opacity-100 cursor-pointer" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold tracking-wide text-muted-foreground">TTS Requests/Day</label>
                        <Input
                          type="number"
                          min={1}
                          value={s.limitTTSRequestsPerDay}
                          onChange={(e) => u("limitTTSRequestsPerDay", Number(e.target.value || 0))}
                          className="h-10 bg-black/40 border-white/10 font-mono text-xs"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-semibold tracking-wide text-muted-foreground">TTS Sec/Day</label>
                        <Input
                          type="number"
                          min={60}
                          value={s.limitTtsSecondsPerDay}
                          onChange={(e) => u("limitTtsSecondsPerDay", Number(e.target.value || 0))}
                          className="h-10 bg-black/40 border-white/10 font-mono text-xs"
                        />
                      </div>
                    </div>
                    {!!s.cloudTTSFallbackReason && (
                      <p className="text-[10px] text-amber-400/90 tracking-wide">TTS fallback: {s.cloudTTSFallbackReason}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">Local Fallback</p>
                    <p className="text-[10px] text-muted-foreground/70 mt-1">Cloud fail hole local AI/TTS path use hobe</p>
                  </div>
                  <Toggle enabled={s.localAIFallbackEnabled} onChange={(v) => u("localAIFallbackEnabled", v)} />
                </div>

                <div className="flex gap-3">
                  <Button
                    className="flex-1 border-white/10 hover:bg-white/5 text-[11px] font-semibold tracking-wide"
                    variant="outline"
                    onClick={handleValidateCloudLink}
                  >
                    Validate + Save
                  </Button>
                  <Button
                    className="border-white/10 hover:bg-white/5 text-[11px] font-semibold tracking-wide"
                    variant="outline"
                    onClick={refreshProviderTelemetry}
                  >
                    Refresh
                  </Button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="text-[11px] font-semibold tracking-wide text-muted-foreground">Provider Analytics</h5>
                      <span className="text-[10px] font-mono text-muted-foreground/70">{s.analyticsProviders.length} providers</span>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-auto pr-1">
                      {s.analyticsProviders.slice(0, 8).map((row, idx) => (
                        <div key={`${row.provider}-${idx}`} className="grid grid-cols-6 gap-2 text-[10px] font-mono border border-white/5 rounded-lg px-2 py-1.5">
                          <span className="text-primary">{row.provider}</span>
                          <span>E:{row.events}</span>
                          <span>S:{row.success_rate}%</span>
                          <span>L:{row.avg_latency_ms}ms</span>
                          <span>F:{row.fallbacks}</span>
                          <span>C:${Number(row.estimated_cost_usd || 0).toFixed(4)}</span>
                        </div>
                      ))}
                      {s.analyticsProviders.length === 0 && (
                        <p className="text-[10px] text-muted-foreground">No telemetry yet</p>
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="text-[11px] font-semibold tracking-wide text-muted-foreground">Per-Task Telemetry</h5>
                      <span className="text-[10px] font-mono text-muted-foreground/70">{s.analyticsTasks.length} tasks</span>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-auto pr-1">
                      {s.analyticsTasks.slice(0, 8).map((row, idx) => (
                        <div key={`${row.task_id}-${idx}`} className="grid grid-cols-5 gap-2 text-[10px] font-mono border border-white/5 rounded-lg px-2 py-1.5">
                          <span className="truncate text-primary">{row.task_id || "-"}</span>
                          <span>E:{row.events}</span>
                          <span>S:{row.success_rate}%</span>
                          <span>L:{row.avg_latency_ms}ms</span>
                          <span className="truncate">P:{row.last_provider}</span>
                        </div>
                      ))}
                      {s.analyticsTasks.length === 0 && (
                        <p className="text-[10px] text-muted-foreground">No per-task events yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </SectionCard>

        {/* â•â•â• ADVANCED PERFORMANCE â•â•â• */}
        <SectionCard
          title="Neural Engine Optimization"
          icon={<Settings2 className="h-5 w-5 text-primary" />}
          collapsible
          defaultOpen={false}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ToggleCard label="GPU Core" sub="Hardware Acceleration" enabled={s.gpuAcceleration} toggle={() => u("gpuAcceleration", !s.gpuAcceleration)} />
            <ToggleCard label="Ram Persistence" sub="Hot-Cache Models" enabled={s.cacheModels} toggle={() => u("cacheModels", !s.cacheModels)} />
            <ToggleCard label="Auto-Acquire" sub="Model Fetcher" enabled={s.autoDownloadModels} toggle={() => u("autoDownloadModels", !s.autoDownloadModels)} />
            <div className="space-y-3">
              <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">VRAM Ceiling</label>
              <Select value={s.vramLimit} onChange={v => u("vramLimit", v)} options={[
                { value: "auto", label: "Auto-Alloc" },
                { value: "8", label: "8GB Cap" },
                { value: "16", label: "16GB Cap" }
              ]} />
            </div>
          </div>

          <div className="mt-8 p-6 bg-emerald-500/[0.03] border border-emerald-500/10 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wide text-emerald-400">Optimization Engine Engaged</span>
            </div>
            <span className="text-[11px] font-mono text-muted-foreground/60">Runtime: 62.4ms | Efficiency: 98.2%</span>
          </div>
        </SectionCard>
      </div>

      <div className="mt-16 flex items-center justify-between opacity-30 px-2">
        <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">Cygnova Nexus Neural Operations</span>
        <span className="text-[10px] font-mono font-bold">STATION v3.2_ALPHA</span>
      </div>
    </div>
  )
}
