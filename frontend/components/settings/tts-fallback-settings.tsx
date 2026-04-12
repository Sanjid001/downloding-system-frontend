"use client"

import { useMemo } from "react"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface Option {
  value: string
  label: string
}

interface Props {
  primaryEngine: string
  engineOptions: Option[]
  fallbackEnabled: boolean
  fallbackOrder: string[]
  maxAttempts: number
  onPrimaryEngineChange: (val: string) => void
  onFallbackEnabledChange: (val: boolean) => void
  onFallbackOrderChange: (val: string[]) => void
  onMaxAttemptsChange: (val: number) => void
}

export function TtsFallbackSettings({
  primaryEngine,
  engineOptions,
  fallbackEnabled,
  fallbackOrder,
  maxAttempts,
  onPrimaryEngineChange,
  onFallbackEnabledChange,
  onFallbackOrderChange,
  onMaxAttemptsChange,
}: Props) {
  const chain = useMemo(() => {
    const seen = new Set<string>()
    const list: string[] = []
    if (primaryEngine) {
      list.push(primaryEngine)
      seen.add(primaryEngine)
    }
    for (const key of fallbackOrder || []) {
      if (!key) continue
      if (!seen.has(key)) {
        list.push(key)
        seen.add(key)
      }
    }
    return list
  }, [primaryEngine, fallbackOrder])

  const handleOrderInput = (value: string) => {
    const parts = value
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
    onFallbackOrderChange(parts)
  }

  return (
    <div className="settings-section glow-border rounded-xl border border-border bg-card/70 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-border/80">
      <div className="px-6 py-4 border-b border-border/60 flex items-center gap-3">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary">
          <span className="text-xs font-semibold">TTS</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-foreground">TTS Fallback</h3>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
              Stable
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">Primary engine with deterministic fallback chain</p>
        </div>
      </div>
      <div className="px-6 py-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Enable Fallback</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Try secondary engines when primary fails</p>
          </div>
          <Switch checked={fallbackEnabled} onCheckedChange={onFallbackEnabledChange} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Primary Engine</span>
            <select
              className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all duration-200 hover:border-primary/30"
              value={primaryEngine}
              onChange={(e) => onPrimaryEngineChange(e.target.value)}
            >
              {engineOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Max Attempts</span>
            <div className="flex items-center gap-3">
              <Slider
                value={[Math.max(1, Math.min(10, maxAttempts || 1))]}
                min={1}
                max={10}
                step={1}
                onValueChange={(val) => onMaxAttemptsChange(val?.[0] ?? 6)}
                className="flex-1"
              />
              <span className="text-xs font-mono text-primary">{maxAttempts}</span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Fallback Order</span>
          <input
            type="text"
            className="w-full h-9 rounded-lg bg-secondary/80 border border-border text-sm text-foreground px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all duration-200 hover:border-primary/30"
            value={(fallbackOrder || []).join(", ")}
            onChange={(e) => handleOrderInput(e.target.value)}
            placeholder="chatterbox, kyutai, kokoro, xtts, edge_tts, gtts"
          />
          <p className="text-[11px] text-muted-foreground">Comma-separated engine keys. Primary is always tried first.</p>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Effective Chain</span>
          <div className="flex flex-wrap gap-2">
            {chain.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11px] font-semibold border",
                  idx === 0
                    ? "bg-primary/15 text-primary border-primary/30"
                    : "bg-secondary/40 text-foreground/80 border-border/60"
                )}
              >
                {idx === 0 ? `Primary: ${item}` : item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
