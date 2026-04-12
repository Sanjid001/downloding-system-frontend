"use client"

import {
  Activity,
  CheckCircle2,
  Gauge,
  HardDrive,
  Layers,
  Link2,
  Pause,
  Play,
  Plus,
  Terminal,
} from "lucide-react"

const STATS = [
  { label: "Active", value: "2", sub: "1 queued", icon: Activity, accent: true },
  { label: "Completed", value: "14", sub: "This session", icon: CheckCircle2 },
  { label: "Total Speed", value: "12.4 MB/s", sub: "Link: Fast", icon: Gauge },
  { label: "Storage", value: "542 GB", sub: "Available", icon: HardDrive },
]

const TASKS = [
  { name: "Cinematic_Demo_1.mp4", status: "Downloading", progress: "62%", speed: "8.4 MB/s" },
  { name: "Cinematic_Demo_2.mp4", status: "Downloading", progress: "62%", speed: "8.4 MB/s" },
]

const LOGS = [
  "PIPELINE: Catch the video - bilibili",
  "PIPELINE: Identify platform - verified",
  "PIPELINE: Subtitle pipeline armed",
  "PIPELINE: Dubbing engine - Kokoro",
  "PIPELINE: Finalizing container",
]

export default function DesignPreviewPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="p-6 lg:p-8 max-w-[1400px]">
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {STATS.map((card) => (
            <div
              key={card.label}
              className={`relative overflow-hidden rounded-xl border bg-card/70 backdrop-blur-sm p-4 transition-all duration-300 hover:border-primary/20 ${card.accent ? "border-primary/20" : "border-border"}`}
            >
              {card.accent && <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />}
              <div className="relative flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.accent ? "bg-primary/15" : "bg-secondary"}`}>
                  <card.icon className={`h-4.5 w-4.5 ${card.accent ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">{card.label}</p>
                  <p className="text-lg font-bold text-foreground font-mono tabular-nums">{card.value}</p>
                  <p className="text-[10px] text-muted-foreground/60">{card.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glow-border rounded-xl border border-border bg-card/70 backdrop-blur-sm p-5 shadow-[0_6px_20px_rgba(0,0,0,0.25)] nexus-url-shell">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
            Enter URL to Download
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                readOnly
                value="https://example.com/video"
                className="pl-9 h-11 w-full rounded-lg bg-secondary/80 border border-border text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary cursor-not-allowed nexus-url-input"
              />
            </div>
            <button className="h-11 px-6 text-primary-foreground font-semibold relative overflow-hidden nexus-click-feedback nexus-add-button">
              <Plus className="h-4 w-4 mr-2 inline-block" />
              Add
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3 flex-wrap">
            {"Auto Subtitle Auto Dubbing Lip Sync Batch Mode".split(" ").map((t) => (
              <span
                key={t}
                className="nexus-toggle flex items-center gap-2 rounded-lg px-3 py-1.5 border border-border/50 bg-transparent text-xs font-medium text-muted-foreground"
              >
                {t.replace(/([A-Z])/g, " $1").trim()}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
              Active Downloads
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/15 text-primary">
                2 active
              </span>
            </h2>
            <div className="flex gap-2">
              <button className="h-8 px-3 text-xs border border-border text-foreground rounded-lg bg-secondary/50">
                <Play className="h-3 w-3 mr-1 inline-block" /> Resume All
              </button>
              <button className="h-8 px-3 text-xs border border-border text-foreground rounded-lg bg-secondary/50">
                <Pause className="h-3 w-3 mr-1 inline-block" /> Pause All
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {TASKS.map((item) => (
              <div key={item.name} className="rounded-xl border bg-card/70 backdrop-blur-sm p-4 transition-all duration-300 hover:border-primary/20">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold tracking-wide text-foreground truncate">{item.name}</h3>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="capitalize text-primary">{item.status}</span>
                      <span className="font-mono text-primary">{item.speed}</span>
                      <span className="font-mono text-muted-foreground">{item.progress}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-secondary/60 overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: "62%" }} />
                      </div>
                      <span className="text-xs font-mono text-primary">62.0%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 glow-border rounded-xl border border-emerald-500/20 bg-card/70 backdrop-blur-sm overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.1)]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-secondary/20">
            <div className="flex items-center gap-3">
              <Terminal className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">System Log</span>
              <div className="flex items-center gap-1 ml-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-medium text-emerald-400">Live</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="h-7 px-2 text-[10px] border border-border/60 rounded-md text-muted-foreground">Pause Live</button>
              <button className="h-7 px-2 text-[10px] border border-border/60 rounded-md text-muted-foreground">Show More</button>
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {LOGS.map((line, idx) => (
              <div key={`${line}-${idx}`} className="px-3 py-1.5 font-mono text-[11px] leading-relaxed border-l-2 border-border text-muted-foreground">
                {line}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between px-4 py-2 border-t border-border/40 bg-secondary/10">
            <span className="text-[10px] text-muted-foreground font-mono">{LOGS.length} entries</span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-muted-foreground font-mono">CPU: 28%</span>
              <span className="text-[10px] text-muted-foreground font-mono">GPU: 36%</span>
              <span className="text-[10px] text-muted-foreground font-mono">RAM: 12.8 GB</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-xs text-muted-foreground">
          This is a visual-only preview. Approve to apply across pages.
        </div>
      </div>
    </div>
  )
}
