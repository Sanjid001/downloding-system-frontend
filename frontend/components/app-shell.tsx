"use client"

import { useMemo, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Search, RefreshCcw, Cpu, Activity, Sparkles, ArrowRight } from "lucide-react"
import { AppSidebar } from "@/components/app-sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/downloads": "Quantum DL",
  "/conversions": "Synthesis Lab",
  "/ai-tools": "Neural Foundry",
  "/system": "System Brain",
  "/system/process": "Process Flow",
  "/voice-control": "Voice Control",
  "/help-system": "Help System",
  "/security-dashboard": "Security Hub",
  "/energy-dashboard": "Energy Core",
  "/source-manager": "Source Matrix",
  "/video-editor": "Video Editor",
  "/settings": "Architecture",
  "/optimization": "Core Sync",
  "/history": "Archive Matrix",
  "/about": "Developer",
}

const topMetrics = [
  {
    label: "AI Throughput",
    value: "3.2x",
    detail: "Command scaling active",
  },
  {
    label: "Latency",
    value: "18ms",
    detail: "Realtime response",
  },
  {
    label: "Uptime",
    value: "99.98%",
    detail: "System stability",
  },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [searchText, setSearchText] = useState("")

  const pageLabel = useMemo(() => pageTitles[pathname] ?? "CYGNOVA Nexus", [pathname])

  // The studio workspace at "/" owns the whole viewport (desktop-app chrome).
  if (pathname === "/") return <>{children}</>

  const submitSearch = () => {
    const q = searchText.trim()
    router.push(q ? `/history?q=${encodeURIComponent(q)}` : "/history")
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(133,103,255,0.14),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.12),_transparent_22%),radial-gradient(circle_at_50%_100%,_rgba(255,255,255,0.05),_transparent_40%)]" />
      <AppSidebar />
      <main className="relative flex-1 overflow-auto">
        <div className="sticky top-0 z-30 border-b border-border/60 bg-background/95 backdrop-blur-xl px-5 py-4 shadow-sm nexus-shell-header">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.28em] text-muted-foreground uppercase">
                Live Studio AI
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-semibold tracking-tight text-foreground">
                  {pageLabel}
                </h1>
                <span className="rounded-full border border-border/70 bg-secondary/80 px-3 py-1 text-[11px] text-muted-foreground">
                  System Advanced
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-secondary/80 px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitSearch()
                  }}
                  placeholder="Search history, file, or URL"
                  className="h-10 rounded-xl bg-transparent border-0 py-2 text-sm"
                />
                <Button size="sm" className="h-10" onClick={submitSearch}>
                  Search
                </Button>
              </div>

              <div className="hidden md:flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10"
                  onClick={() => router.refresh()}
                >
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10"
                  onClick={() => router.push("/system")}
                >
                  Status
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 xl:grid-cols-[1.4fr_0.9fr]">
            <div className="rounded-[28px] border border-border/40 bg-card/90 p-5 shadow-[0_20px_50px_-28px_rgba(15,18,35,0.38)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    AI command center
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    Nexus Control Board
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Upgrade your studio experience with polished AI dashboard styling, faster navigation, and adaptive console layout for 0v workflows.
                  </p>
                </div>
                <div className="inline-flex items-center rounded-full border border-primary/15 bg-primary/10 px-4 py-2 text-sm font-medium text-primary shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                  <Sparkles className="mr-2 h-4 w-4" /> AI design boost enabled
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {topMetrics.map((metric) => (
                  <div key={metric.label} className="group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-4 shadow-[0_10px_30px_-20px_rgba(255,255,255,0.18)] transition hover:-translate-y-0.5 hover:bg-secondary/15">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                          {metric.label}
                        </p>
                        <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                          {metric.value}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[inset_0_0_0_1px_rgba(133,103,255,0.15)]">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3">
              <div className="rounded-[28px] border border-border/60 bg-secondary/85 p-5 shadow-[0_18px_36px_-20px_rgba(24,28,50,0.72)]">
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Quick Actions
                </p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  AI workflows ready for 0v
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Trigger core system, open AI tools, or reach the intelligence console directly from the dashboard.
                </p>
                <div className="mt-5 grid gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-11 nexus-click-feedback nexus-pulse-button"
                    onClick={() => router.push("/ai-tools")}
                  >
                    <Sparkles className="h-4 w-4" /> AI Copilot
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-11"
                    onClick={() => router.push("/system")}
                  >
                    <ArrowRight className="mr-2 h-4 w-4" /> View System
                  </Button>
                </div>
              </div>

              <div className="rounded-[28px] border border-border/60 bg-card/80 p-5 shadow-[0_18px_36px_-24px_rgba(15,18,35,0.3)]">
                <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
                  Live status
                </p>
                <div className="mt-4 grid gap-3">
                  <div className="flex items-center justify-between rounded-3xl bg-background/70 p-4 text-sm">
                    <span className="text-muted-foreground">AI Mode</span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">Adaptive</span>
                  </div>
                  <div className="flex items-center justify-between rounded-3xl bg-background/70 p-4 text-sm">
                    <span className="text-muted-foreground">Pipeline health</span>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">Stable</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="min-h-[calc(100vh-198px)]">{children}</div>
      </main>
    </div>
  )
}
