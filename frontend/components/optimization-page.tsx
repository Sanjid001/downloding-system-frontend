"use client"

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react"
import {
  Activity,
  Battery,
  BatteryCharging,
  BatteryFull,
  BatteryLow,
  BrainCircuit,
  Cpu,
  Gauge,
  HardDrive,
  Loader2,
  MemoryStick,
  Thermometer,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { nexusApi, type OptimizationProfile, type OptimizationStatus } from "@/lib/api"

const POWER_MODES: Array<{ key: OptimizationProfile["power_mode"]; title: string; note: string; icon: typeof BatteryLow }> = [
  { key: "low", title: "Low Power", note: "Lowest resource usage", icon: BatteryLow },
  { key: "balanced", title: "Balanced", note: "Stable mixed workload mode", icon: BatteryCharging },
  { key: "high", title: "High Power", note: "Maximum safe performance", icon: BatteryFull },
  { key: "auto", title: "Auto AI", note: "Adaptive orchestration mode", icon: Gauge },
]

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (next: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={cn(
        "nexus-switch relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-200",
        enabled ? "bg-primary shadow-[0_0_14px_oklch(0.8_0.16_85_/_0.25)]" : "bg-muted-foreground/25"
      )}
    >
      <span
        className={cn(
          "nexus-switch-thumb inline-block h-4 w-4 rounded-full transition-transform duration-200",
          enabled ? "translate-x-6 bg-primary-foreground" : "translate-x-1 bg-foreground/60"
        )}
      />
    </button>
  )
}

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card/70 p-5 space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
      {children}
    </section>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      {children}
    </div>
  )
}

function NumberInput({
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  value: number
  onChange: (next: number) => void
  min: number
  max: number
  suffix?: string
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        className="h-9 w-28 rounded-md border border-border bg-secondary/70 px-2 text-sm"
        value={value}
        min={min}
        max={max}
        onChange={(e) => {
          const parsed = Number(e.target.value)
          if (Number.isFinite(parsed)) {
            onChange(Math.max(min, Math.min(max, parsed)))
          }
        }}
      />
      {suffix ? <span className="text-xs text-muted-foreground">{suffix}</span> : null}
    </div>
  )
}

export function OptimizationPage() {
  const [status, setStatus] = useState<OptimizationStatus | null>(null)
  const [pending, setPending] = useState<OptimizationProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasLocalChanges, setHasLocalChanges] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const [message, setMessage] = useState<{ type: "ok" | "error" | "info"; text: string } | null>(null)
  const [retryAt, setRetryAt] = useState<number | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const fetchOptimizationStatus = useCallback(async () => {
    const timeoutMs = 4000
    return await Promise.race<OptimizationStatus>([
      nexusApi.getOptimizationStatus(),
      new Promise<OptimizationStatus>((_, reject) =>
        setTimeout(() => reject(new Error("Optimization core timeout")), timeoutMs)
      ),
    ])
  }, [])

  const loadStatus = useCallback(async (refreshPending: boolean) => {
    const next = await fetchOptimizationStatus()
    setStatus(next)
    setMessage((prev) => (prev?.type === "error" ? null : prev))
    setPending((prev) => {
      const shouldReplace = refreshPending || !prev
      if (shouldReplace) {
        setHasLocalChanges(false)
        return next.pending_profile
      }
      return prev
    })
  }, [fetchOptimizationStatus])

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        await loadStatus(true)
      } catch (error) {
        if (active) {
          setMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to load optimization status" })
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    })()

    const id = setInterval(async () => {
      try {
        const next = await fetchOptimizationStatus()
        if (!active) return
        setStatus(next)
        setPending((prev) => prev ?? next.pending_profile)
      } catch {
        // silent poll failure
      }
    }, 2000)

    return () => {
      active = false
      clearInterval(id)
    }
  }, [loadStatus])

  const patchPending = useCallback((patcher: (profile: OptimizationProfile) => OptimizationProfile) => {
    setPending((prev) => {
      if (!prev) return prev
      setHasLocalChanges(true)
      return patcher(prev)
    })
  }, [])

  const onApply = async () => {
    if (!pending) return
    setIsApplying(true)
    setMessage({ type: "info", text: "Applying optimization profile..." })
    try {
      await nexusApi.updateOptimizationPending({
        power_mode: pending.power_mode,
        auto_ai: pending.auto_ai,
        cloud_ai: pending.cloud_ai,
        global_config: pending.global,
        ollama: pending.ollama,
        tts: pending.tts,
      })
      const applied = await nexusApi.applyOptimization()
      const mode = applied?.policy?.effective_mode ?? pending.power_mode
      setMessage({ type: "ok", text: `Applied successfully. Runtime mode: ${mode}` })
      await loadStatus(true)
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Apply failed" })
    } finally {
      setIsApplying(false)
    }
  }

  const onReset = async () => {
    try {
      const reset = await nexusApi.resetOptimizationPending()
      setPending(reset.pending_profile)
      setHasLocalChanges(true)
      setMessage({ type: "info", text: "Defaults restored to editor. Click Apply Optimization to activate." })
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Reset failed" })
    }
  }

  const metrics = status?.metrics
  const activeMode = status?.active_policy?.effective_mode || status?.active_profile?.power_mode || "balanced"
  const cloudAi = pending?.cloud_ai ?? { enabled: false, endpoint: "", policy: "assist" as const }
  const staleMs = Number(status?.data_age_ms ?? 0)
  const isStale = staleMs > 5000
  const metricsSource = String(status?.metrics_source || "live")

  const cpuTempText = useMemo(() => {
    if (!metrics?.cpu_temp) return "N/A"
    if (metrics.cpu_temp.available && typeof metrics.cpu_temp.celsius === "number") {
      return `${metrics.cpu_temp.celsius.toFixed(1)} C`
    }
    return metrics.cpu_temp.message || "Sensor unavailable"
  }, [metrics])

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground font-medium">Loading optimization core...</p>
      </div>
    )
  }

  if (!pending || !metrics) {
    const now = Date.now()
    const disabled = retryAt !== null && now < retryAt
    const seconds = disabled ? Math.ceil((retryAt! - now) / 1000) : 0
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[400px] gap-3">
        <p className="text-muted-foreground font-medium">Optimization core is offline.</p>
        {message && <p className="text-xs text-destructive">{message.text}</p>}
        <Button
          variant="outline"
          disabled={disabled}
          onClick={async () => {
            setMessage(null)
            try {
              await loadStatus(true)
              setRetryAt(null)
              setRetryCount(0)
            } catch (error) {
              const nextCount = retryCount + 1
              setRetryCount(nextCount)
              setRetryAt(Date.now() + (nextCount <= 1 ? 3000 : 5000))
              setMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to load optimization status" })
            }
          }}
        >
          {disabled ? `Retry in ${seconds}s` : "Retry"}
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1200px] space-y-6">
      <PageHeader title="Optimization" description="Real-time hardware orchestration and runtime resource control" />

      <section className="rounded-xl border border-border bg-card/70 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Real-time System Monitor</h3>
          <span className={cn("ml-2 text-[10px] font-medium", isStale ? "text-amber-400" : "text-emerald-400")}>
            {isStale ? "DEGRADED" : "LIVE"}
          </span>
          <span className="text-[10px] text-muted-foreground ml-auto">
            Source: {metricsSource} | Age: {Math.round(staleMs / 1000)}s
          </span>
        </div>
        {isStale ? (
          <div className="mb-4 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            Metrics are stale. Core Sync is in degraded mode; retry path is still active.
          </div>
        ) : null}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-lg border border-border bg-secondary/30 p-3 nexus-monitor-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Cpu className="h-3.5 w-3.5" /> CPU Usage</div>
              <p className="mt-2 text-lg font-semibold nexus-monitor-value">{metrics.cpu_percent.toFixed(1)}%</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-3 nexus-monitor-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><MemoryStick className="h-3.5 w-3.5" /> RAM Usage</div>
              <p className="mt-2 text-lg font-semibold nexus-monitor-value">{metrics.ram_used_gb.toFixed(2)} / {metrics.ram_total_gb.toFixed(2)} GB</p>
              <p className="text-xs text-muted-foreground">{metrics.ram_percent.toFixed(1)}%</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-3 nexus-monitor-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Thermometer className="h-3.5 w-3.5" /> CPU Temp</div>
              <p className="mt-2 text-lg font-semibold nexus-monitor-value">{cpuTempText}</p>
              <p className="text-xs text-muted-foreground">Source: {metrics.cpu_temp.source}</p>
              {!metrics.cpu_temp.available && metrics.cpu_temp.reason_code ? (
                <p className="text-xs text-muted-foreground">Reason: {metrics.cpu_temp.reason_code}</p>
              ) : null}
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-3 nexus-monitor-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><HardDrive className="h-3.5 w-3.5" /> GPU</div>
              {metrics.gpu.available ? (
                <>
                  <p className="mt-2 text-lg font-semibold nexus-monitor-value">{metrics.gpu.load_percent.toFixed(1)}%</p>
                  <p className="text-xs text-muted-foreground">{metrics.gpu.memory_used_mb.toFixed(0)} / {metrics.gpu.memory_total_mb.toFixed(0)} MB</p>
                  <p className="text-xs text-muted-foreground">{metrics.gpu.temperature_c ?? "N/A"} C</p>
                </>
              ) : (
                <p className="mt-2 text-sm font-medium text-muted-foreground">No GPU detected</p>
              )}
            </div>
          </div>
        </section>

      <section className="rounded-xl border border-border bg-card/70 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Battery className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Power Modes</h3>
          <span className="text-[11px] text-muted-foreground ml-2">Active runtime: {activeMode}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {POWER_MODES.map((mode) => {
            const Icon = mode.icon
            const selected = pending.power_mode === mode.key
            return (
              <button
                key={mode.key}
                type="button"
                onClick={() => patchPending((prev) => ({ ...prev, power_mode: mode.key }))}
                className={cn(
                  "rounded-lg border p-3 text-left transition-colors",
                  selected ? "border-primary bg-primary/10" : "border-border bg-secondary/20 hover:border-primary/50"
                )}
              >
                <div className="flex items-center gap-2">
                  <Icon className={cn("h-4 w-4", selected ? "text-primary" : "text-muted-foreground")} />
                  <p className="text-sm font-semibold">{mode.title}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{mode.note}</p>
              </button>
            )
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Section title="Global Runtime Controls" description="Threading, queue pressure and bandwidth limits.">
          <Field label={`Max Threads: ${pending.global.max_threads}`}>
            <Slider
              value={[pending.global.max_threads]}
              min={1}
              max={32}
              step={1}
              onValueChange={(v) => patchPending((prev) => ({ ...prev, global: { ...prev.global, max_threads: v[0] || 1 } }))}
            />
          </Field>
          <Field label="Concurrent Tasks">
            <NumberInput
              value={pending.global.concurrent_tasks}
              min={1}
              max={8}
              onChange={(next) => patchPending((prev) => ({ ...prev, global: { ...prev.global, concurrent_tasks: next } }))}
            />
          </Field>
          <Field label="Download Rate Limit">
            <NumberInput
              value={pending.global.rate_limit_mb}
              min={0}
              max={500}
              suffix="MB/s (0 = unlimited)"
              onChange={(next) => patchPending((prev) => ({ ...prev, global: { ...prev.global, rate_limit_mb: next } }))}
            />
          </Field>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Enable GPU Acceleration</p>
            <Toggle
              enabled={pending.global.gpu_enabled}
              onChange={(next) => patchPending((prev) => ({ ...prev, global: { ...prev.global, gpu_enabled: next } }))}
            />
          </div>
        </Section>

        <Section title="Auto AI Orchestrator" description="Adaptive scaling by system load, external pressure and thermal state.">
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Auto AI Engine Enabled</p>
            <Toggle
              enabled={pending.auto_ai.enabled}
              onChange={(next) => patchPending((prev) => ({ ...prev, auto_ai: { ...prev.auto_ai, enabled: next } }))}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Idle Boost</p>
            <Toggle
              enabled={pending.auto_ai.idle_boost}
              onChange={(next) => patchPending((prev) => ({ ...prev, auto_ai: { ...prev.auto_ai, idle_boost: next } }))}
            />
          </div>
          <Field label="Thermal Guard (C)">
            <NumberInput
              value={pending.auto_ai.thermal_guard_c}
              min={55}
              max={95}
              suffix="C"
              onChange={(next) => patchPending((prev) => ({ ...prev, auto_ai: { ...prev.auto_ai, thermal_guard_c: next } }))}
            />
          </Field>
          <Field label={`External Pressure Weight: ${pending.auto_ai.external_pressure_weight.toFixed(2)}`}>
            <Slider
              value={[pending.auto_ai.external_pressure_weight]}
              min={0.05}
              max={0.8}
              step={0.01}
              onValueChange={(v) => patchPending((prev) => ({ ...prev, auto_ai: { ...prev.auto_ai, external_pressure_weight: Number((v[0] || 0.35).toFixed(2)) } }))}
            />
          </Field>
          <div className="text-xs text-muted-foreground">
            External pressure: {metrics.external_load.score.toFixed(2)} | Heavy processes: {metrics.external_load.heavy_processes.length}
          </div>
          <div className="rounded-lg border border-border bg-secondary/15 p-3 space-y-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Cloud AI Interface (Future-ready)</p>
            <div className="flex items-center justify-between">
              <p className="text-sm">Enable Cloud Assist</p>
              <Toggle
                enabled={cloudAi.enabled}
                onChange={(next) =>
                  patchPending((prev) => ({
                    ...prev,
                    cloud_ai: { ...(prev.cloud_ai ?? cloudAi), enabled: next },
                  }))
                }
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={cloudAi.endpoint}
                placeholder="https://cloud-endpoint.local/api"
                onChange={(e) =>
                  patchPending((prev) => ({
                    ...prev,
                    cloud_ai: { ...(prev.cloud_ai ?? cloudAi), endpoint: e.target.value },
                  }))
                }
                className="h-9 rounded-md border border-border bg-secondary/70 px-2 text-sm"
              />
              <select
                value={cloudAi.policy}
                onChange={(e) =>
                  patchPending((prev) => ({
                    ...prev,
                    cloud_ai: {
                      ...(prev.cloud_ai ?? cloudAi),
                      policy: (e.target.value as "assist" | "fallback" | "hybrid"),
                    },
                  }))
                }
                className="h-9 rounded-md border border-border bg-secondary/70 px-2 text-sm"
              >
                <option value="assist">Assist</option>
                <option value="fallback">Fallback</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>
        </Section>

        <Section title="Ollama Resource Control" description="CPU/GPU/memory and threading limits for local LLM inference.">
          <Field label={`CPU Limit: ${pending.ollama.cpu_limit_percent}%`}>
            <Slider
              value={[pending.ollama.cpu_limit_percent]}
              min={5}
              max={100}
              step={1}
              onValueChange={(v) => patchPending((prev) => ({ ...prev, ollama: { ...prev.ollama, cpu_limit_percent: v[0] || 5 } }))}
            />
          </Field>
          <Field label="Thread Limit">
            <NumberInput
              value={pending.ollama.thread_limit}
              min={1}
              max={32}
              onChange={(next) => patchPending((prev) => ({ ...prev, ollama: { ...prev.ollama, thread_limit: next } }))}
            />
          </Field>
          <Field label="Memory Cap">
            <NumberInput
              value={pending.ollama.memory_cap_mb}
              min={256}
              max={65536}
              suffix="MB"
              onChange={(next) => patchPending((prev) => ({ ...prev, ollama: { ...prev.ollama, memory_cap_mb: next } }))}
            />
          </Field>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Allow GPU</p>
            <Toggle
              enabled={pending.ollama.use_gpu && metrics.gpu.available}
              onChange={(next) => patchPending((prev) => ({ ...prev, ollama: { ...prev.ollama, use_gpu: next } }))}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Dynamic AI Adjustment</p>
            <Toggle
              enabled={pending.ollama.dynamic}
              onChange={(next) => patchPending((prev) => ({ ...prev, ollama: { ...prev.ollama, dynamic: next } }))}
            />
          </div>
        </Section>

        <Section title="TTS Resource Control" description="Synthesis resource caps and quality/batch behavior.">
          <Field label={`CPU Limit: ${pending.tts.cpu_limit_percent}%`}>
            <Slider
              value={[pending.tts.cpu_limit_percent]}
              min={5}
              max={100}
              step={1}
              onValueChange={(v) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, cpu_limit_percent: v[0] || 5 } }))}
            />
          </Field>
          <Field label="Thread Limit">
            <NumberInput
              value={pending.tts.thread_limit}
              min={1}
              max={32}
              onChange={(next) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, thread_limit: next } }))}
            />
          </Field>
          <Field label="Memory Cap">
            <NumberInput
              value={pending.tts.memory_cap_mb}
              min={256}
              max={32768}
              suffix="MB"
              onChange={(next) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, memory_cap_mb: next } }))}
            />
          </Field>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Batch Processing</p>
            <Toggle
              enabled={pending.tts.batch_processing}
              onChange={(next) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, batch_processing: next } }))}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">High Quality Mode</p>
            <Toggle
              enabled={pending.tts.quality_mode === "high"}
              onChange={(next) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, quality_mode: next ? "high" : "balanced" } }))}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <p className="text-sm">Dynamic AI Scaling</p>
            <Toggle
              enabled={pending.tts.dynamic}
              onChange={(next) => patchPending((prev) => ({ ...prev, tts: { ...prev.tts, dynamic: next } }))}
            />
          </div>
        </Section>
      </div>

      <section className="rounded-xl border border-border bg-card/70 p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Apply and Validate</p>
            <p className="text-xs text-muted-foreground">Reset restores defaults in editor only. Apply commits runtime config immediately with rollback on failure.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onReset} disabled={isApplying}>Reset</Button>
            <Button onClick={onApply} disabled={isApplying} className="gap-2">
              {isApplying ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5" />}
              Apply Optimization
            </Button>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Draft changed: {hasLocalChanges ? "Yes" : "No"} | Pending differs from active: {status?.dirty ? "Yes" : "No"}
        </div>
        {message ? (
          <p className={cn("text-sm", message.type === "error" ? "text-destructive" : message.type === "ok" ? "text-emerald-400" : "text-muted-foreground")}>{message.text}</p>
        ) : null}
      </section>

      <section className="rounded-xl border border-border bg-card/70 p-5">
        <div className="flex items-center gap-2 mb-3">
          <BrainCircuit className="h-4 w-4 text-primary" />
          <p className="text-sm font-semibold">External Load Insight</p>
        </div>
        {metrics.external_load.top_processes.length === 0 ? (
          <p className="text-xs text-muted-foreground">No heavy external process detected.</p>
        ) : (
          <div className="space-y-2">
            {metrics.external_load.top_processes.map((proc) => (
              <div key={`${proc.pid}-${proc.name}`} className="rounded-md border border-border bg-secondary/20 px-3 py-2 text-xs flex items-center justify-between">
                <span className="truncate pr-2">{proc.name} (PID {proc.pid})</span>
                <span className="font-mono text-muted-foreground">CPU {proc.cpu_percent.toFixed(1)}% | RAM {proc.memory_percent.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
