"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { Cpu, MessageSquare, RefreshCcw, ShieldCheck, Sparkles, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"
import { nexusApi } from "@/lib/api"
import { nexusCommandCards } from "@/lib/nexus-visual-model"

export function AdvancedSystemPage() {
  const {
    systemStatus,
    systemSummary,
    uiRecommendation,
    communitySyncStatus,
    refreshSystemStatus,
    requestUiRecommendation,
    autonomousStatus,
    fetchAutonomousStatus,
    toggleAutonomousMode,
    federatedPeers,
    fetchFederatedPeers,
    securityStatus,
    fetchSecurityStatus,
    energyMetrics,
    fetchEnergyMetrics,
    anomalies,
    fetchAnomalies,
  } = useNexus()

  const [feedbackText, setFeedbackText] = useState("")
  const [feedbackStatus, setFeedbackStatus] = useState<{ type: "ok" | "error"; message: string } | null>(null)
  const [submittingFeedback, setSubmittingFeedback] = useState(false)

  const systemReadyCount = useMemo(() => {
    if (!systemStatus) return 0
    return Object.entries(systemStatus).filter(([key, value]) => key !== "timestamp" && value === true).length
  }, [systemStatus])
  const systemTotalCount = useMemo(() => {
    if (!systemStatus) return 0
    return Object.keys(systemStatus).filter((key) => key !== "timestamp").length
  }, [systemStatus])

  const handleSubmitFeedback = useCallback(async () => {
    if (!feedbackText.trim()) {
      setFeedbackStatus({ type: "error", message: "Please enter feedback before submitting." })
      return
    }
    setSubmittingFeedback(true)
    setFeedbackStatus(null)
    try {
      await nexusApi.submitSystemFeedback({
        rating: 5,
        category: "system_experience",
        message: feedbackText.trim(),
      })
      setFeedbackStatus({ type: "ok", message: "Feedback submitted successfully." })
      setFeedbackText("")
    } catch (error) {
      setFeedbackStatus({ type: "error", message: error instanceof Error ? error.message : "Feedback submission failed." })
    } finally {
      setSubmittingFeedback(false)
    }
  }, [feedbackText])

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6 lg:p-8">
      <section className="rounded-3xl border border-slate-700/60 bg-slate-900/80 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Cygnova Nexus</p>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">System Brain Command Layer</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Unified advanced control center for autonomous decisions, peer federation, security, and runtime performance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => void refreshSystemStatus()}>
              <RefreshCcw className="mr-2 h-4 w-4" /> Refresh state
            </Button>
            <Button variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void requestUiRecommendation("guest")}>
              <Sparkles className="mr-2 h-4 w-4" /> Recommend UI
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">System Components</p>
            <p className="mt-2 text-3xl font-semibold text-white">{systemReadyCount}/{systemTotalCount}</p>
            <p className="mt-1 text-xs text-slate-400">Integrated modules ready</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Community Peers</p>
            <p className="mt-2 text-3xl font-semibold text-white">{communitySyncStatus?.peers_registered ?? "--"}</p>
            <p className="mt-1 text-xs text-slate-400">Registered federated peers</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">CPU Load</p>
            <p className="mt-2 text-3xl font-semibold text-white">{systemSummary?.metrics?.cpu_percent ?? "--"}%</p>
            <p className="mt-1 text-xs text-slate-400">Runtime compute pressure</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">UI Guidance</p>
            <p className="mt-2 text-base font-semibold text-white">{uiRecommendation?.layout ?? "Not requested"}</p>
            <p className="mt-1 text-xs text-slate-400">Latest recommendation</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="space-y-4">
          <article className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-white">Autonomous Decision Engine</h2>
              <Button size="sm" variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void fetchAutonomousStatus()}>
                <RefreshCcw className="mr-2 h-4 w-4" /> Status
              </Button>
            </div>
            {autonomousStatus ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                  <div>
                    <p className="text-sm font-medium text-white">Autonomous Mode</p>
                    <p className="text-xs text-slate-400">{autonomousStatus.autonomous_mode ? "AI strategy is active" : "Manual strategy mode"}</p>
                  </div>
                  <Button size="sm" variant={autonomousStatus.autonomous_mode ? "destructive" : "default"} onClick={() => void toggleAutonomousMode(!autonomousStatus.autonomous_mode)}>
                    {autonomousStatus.autonomous_mode ? "Disable" : "Enable"}
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                    <p className="text-xs text-slate-500">Total Decisions</p>
                    <p className="mt-2 text-lg font-semibold text-white">{autonomousStatus.total_decisions || 0}</p>
                  </div>
                  <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                    <p className="text-xs text-slate-500">Success Rate</p>
                    <p className="mt-2 text-lg font-semibold text-white">{autonomousStatus.success_rate ? (autonomousStatus.success_rate * 100).toFixed(1) : 0}%</p>
                  </div>
                </div>
              </div>
            ) : <p className="text-sm text-slate-400">Click status to check autonomous engine state.</p>}
          </article>

          <article className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-white">Federated + Security + Energy</h2>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void fetchFederatedPeers()}>Peers</Button>
                <Button size="sm" variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void fetchSecurityStatus()}>Security</Button>
                <Button size="sm" variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void fetchEnergyMetrics()}>Energy</Button>
                <Button size="sm" variant="outline" className="border-slate-600 bg-slate-800/60" onClick={() => void fetchAnomalies()}>Anomaly</Button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">Connected Peers</p>
                <p className="mt-2 text-lg font-semibold text-white">{federatedPeers?.connected_peers ?? "--"}</p>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">Active Threats</p>
                <p className="mt-2 text-lg font-semibold text-white">{federatedPeers?.active_threats ?? "--"}</p>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">Security Status</p>
                <p className="mt-2 text-lg font-semibold text-white">{securityStatus?.status ?? "Unknown"}</p>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">Energy Mode</p>
                <p className="mt-2 text-lg font-semibold text-white">{energyMetrics?.mode ?? "Adaptive"}</p>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3 sm:col-span-2">
                <p className="text-xs text-slate-500">Latest Anomaly</p>
                <p className="mt-2 text-sm font-medium text-white">{Array.isArray(anomalies) && anomalies.length ? String(anomalies[0]?.title || anomalies[0]?.message || "Detected") : "No anomaly record loaded"}</p>
              </div>
            </div>
          </article>
        </section>

        <aside className="space-y-4">
          <section className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Zap className="h-4 w-4 text-violet-300" />
              <h3 className="font-semibold text-white">Command Modules</h3>
            </div>
            <div className="space-y-2">
              {nexusCommandCards.map((card) => {
                const Icon = card.icon
                return (
                  <div key={card.id} className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-cyan-300" />
                      <p className="text-sm font-medium text-white">{card.title}</p>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
                  </div>
                )
              })}
            </div>
            <Link href="/system/process" className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
              <Zap className="mr-2 h-4 w-4" /> Open Process Flow
            </Link>
          </section>

          <section className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-emerald-300" />
              <h3 className="font-semibold text-white">Resource Pulse</h3>
            </div>
            <div className="space-y-2">
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">GPU Load</p>
                <p className="mt-1 text-base font-semibold text-white">{systemSummary?.metrics?.gpu?.load_percent ?? "--"}%</p>
              </div>
              <div className="rounded-xl border border-slate-700/70 bg-slate-950/70 p-3">
                <p className="text-xs text-slate-500">GPU Temp</p>
                <p className="mt-1 text-base font-semibold text-white">{systemSummary?.metrics?.gpu?.temperature_c ?? "--"}C</p>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <section className="rounded-3xl border border-slate-700/60 bg-slate-900/70 p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="font-semibold text-white">Feedback for system intelligence</p>
            <p className="text-xs text-slate-400">Your feedback improves dubbing, subtitle, and automation behavior over time.</p>
          </div>
          <MessageSquare className="h-4 w-4 text-cyan-300" />
        </div>
        <textarea
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          rows={4}
          className="w-full rounded-xl border border-slate-700 bg-slate-950/80 p-3 text-sm text-white outline-none focus:border-cyan-400"
          placeholder="Enter system feedback..."
        />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {feedbackStatus ? (
            <p className={cn("text-sm", feedbackStatus.type === "ok" ? "text-emerald-400" : "text-red-400")}>
              {feedbackStatus.message}
            </p>
          ) : <div />}
          <Button onClick={handleSubmitFeedback} disabled={submittingFeedback}>
            <MessageSquare className="mr-2 h-4 w-4" /> Submit Feedback
          </Button>
        </div>
      </section>
    </div>
  )
}
