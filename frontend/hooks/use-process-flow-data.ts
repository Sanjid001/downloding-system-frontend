"use client"

import { startTransition, useEffect, useMemo, useState } from "react"
import { nexusApi, type ProcessFlowSnapshot, type ProcessFlowSubsystemStatus, type ProcessFlowTask, type ProcessFlowTopologyEdge, type ProcessFlowTopologyNode } from "@/lib/api"
import { useNexus } from "@/hooks/use-nexus"

export type ProcessViewMode = "overview" | "flow" | "media"

export interface ProcessGraphNode extends ProcessFlowTopologyNode {
  status: "online" | "active" | "idle" | "warning" | "offline"
  activeCount: number
  emphasis: "primary" | "secondary"
  progress?: number
}

export interface ProcessGraphEdge extends ProcessFlowTopologyEdge {
  active: boolean
  custom?: boolean
}

type StoredLayout = Record<string, { x: number; y: number }>

const LAYOUT_KEY = "cygnova.process-flow.graph-layout.v1"
const LINK_KEY = "cygnova.process-flow.graph-links.v1"
const STAGE_TO_NODE: Record<string, string[]> = {
  queue: ["queue"],
  detection: ["detection"],
  browser: ["browser"],
  download: ["download"],
  ai: ["ai"],
  subtitle: ["subtitle"],
  tts: ["tts"],
  dubbing: ["dubbing"],
  output: ["output", "storage"],
}

const VIEW_PRIMARY_GROUPS: Record<ProcessViewMode, Set<string>> = {
  overview: new Set(["core", "interface", "acquisition", "ai", "media", "ops"]),
  flow: new Set(["core", "interface", "acquisition", "ai", "ops"]),
  media: new Set(["media", "ai", "ops"]),
}

function safeNumber(value: unknown, fallback = 0) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function normalizeProcessStageId(task: Record<string, unknown>) {
  const text = [
    task.stage_id,
    task.stage_label,
    task.pipeline_detail,
    task.mode,
    task.status,
    task.pipeline_step,
    task.dubbing_stage,
    task.current_stage,
    task.stage,
  ]
    .map((item) => String(item || "").toLowerCase())
    .join(" ")

  if (!text) return "queue"
  if (/(render|mux|output|final|complete|completed|ffmpeg)/.test(text)) return "output"
  if (/(download|http|yt|chunk|manifest|fetch)/.test(text)) return "download"
  if (/(browser|cookie|scrape|redirect|playwright|overlay)/.test(text)) return "browser"
  if (/(detect|platform|folder|url|policy|resolver)/.test(text)) return "detection"
  if (/(tts|voice|speech|preview|synth)/.test(text)) return "tts"
  if (/(dub|mix|lip sync|lipsync|dialogue)/.test(text)) return "dubbing"
  if (/(subtitle|subtitles|stt|transcript|whisper)/.test(text)) return "subtitle"
  if (/(vision|translate|router|provider|ai|decision|brain)/.test(text)) return "ai"
  return "queue"
}

function readStoredLayout(): StoredLayout {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(LAYOUT_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return typeof parsed === "object" && parsed ? parsed : {}
  } catch {
    return {}
  }
}

function readStoredLinks(): ProcessFlowTopologyEdge[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(LINK_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useProcessFlowData(viewMode: ProcessViewMode) {
  const nexus = useNexus()
  const [snapshot, setSnapshot] = useState<ProcessFlowSnapshot | null>(null)
  const [snapshotError, setSnapshotError] = useState<string>("")
  const [snapshotLoading, setSnapshotLoading] = useState(true)
  const [layout, setLayout] = useState<StoredLayout>({})
  const [customLinks, setCustomLinks] = useState<ProcessFlowTopologyEdge[]>([])
  const [metricHistory, setMetricHistory] = useState<Array<{ ts: number; cpu: number; ram: number; gpu: number }>>([])

  const refreshSnapshot = async () => {
    try {
      const data = await nexusApi.getProcessSnapshot()
      startTransition(() => {
        setSnapshot(data)
        setSnapshotError("")
        setSnapshotLoading(false)
      })
      return data
    } catch (error) {
      setSnapshotError(error instanceof Error ? error.message : "Snapshot unavailable")
      setSnapshotLoading(false)
      return null
    }
  }

  useEffect(() => {
    setLayout(readStoredLayout())
    setCustomLinks(readStoredLinks())
  }, [])

  useEffect(() => {
    if (!layout || typeof window === "undefined") return
    window.localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout))
  }, [layout])

  useEffect(() => {
    if (typeof window === "undefined") return
    window.localStorage.setItem(LINK_KEY, JSON.stringify(customLinks))
  }, [customLinks])

  useEffect(() => {
    const cpu = safeNumber(nexus.stats?.cpu)
    const ram = safeNumber(nexus.stats?.ram)
    const gpu = safeNumber(nexus.stats?.gpu_load)
    setMetricHistory((prev) => {
      const next = [...prev, { ts: Date.now(), cpu, ram, gpu }]
      return next.slice(-36)
    })
  }, [nexus.stats?.cpu, nexus.stats?.ram, nexus.stats?.gpu_load])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      const data = await refreshSnapshot()
      if (cancelled || !data) return
    }

    load()
    const timer = window.setInterval(() => {
      if (document.hidden) return
      load()
    }, 8000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [])

  const activeTasks = nexus.tasks
  const stageCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const task of activeTasks) {
      const stageId = normalizeProcessStageId(task as unknown as Record<string, unknown>)
      counts.set(stageId, (counts.get(stageId) || 0) + 1)
    }
    return counts
  }, [activeTasks])

  const subsystemMap = useMemo(() => {
    const map = new Map<string, ProcessFlowSubsystemStatus>()
    for (const item of snapshot?.subsystems || []) map.set(item.id, item)
    return map
  }, [snapshot?.subsystems])

  const nodes = useMemo(() => {
    const primaryGroups = VIEW_PRIMARY_GROUPS[viewMode]
    return (snapshot?.topology.nodes || []).map((node) => {
      const subsystem = subsystemMap.get(node.id)
      const stageActiveCount = Object.entries(STAGE_TO_NODE).reduce((acc, [stageId, nodeIds]) => {
        if (!nodeIds.includes(node.id)) return acc
        return acc + (stageCounts.get(stageId) || 0)
      }, 0)
      const stored = layout[node.id]
      return {
        ...node,
        x: stored?.x ?? node.x,
        y: stored?.y ?? node.y,
        status: subsystem?.status || (stageActiveCount > 0 ? "active" : "idle"),
        activeCount: stageActiveCount || subsystem?.active_count || 0,
        emphasis: primaryGroups.has(node.group) ? "primary" : "secondary",
      } satisfies ProcessGraphNode
    })
  }, [layout, snapshot?.topology.nodes, stageCounts, subsystemMap, viewMode])

  const nodeIds = useMemo(() => new Set(nodes.map((node) => node.id)), [nodes])

  const edges = useMemo(() => {
    const baseEdges = [...(snapshot?.topology.edges || []), ...customLinks].filter(
      (edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target),
    )
    return baseEdges.map((edge) => {
      const source = nodes.find((item) => item.id === edge.source)
      const target = nodes.find((item) => item.id === edge.target)
      return {
        ...edge,
        active: source?.status === "active" || target?.status === "active",
      } satisfies ProcessGraphEdge
    })
  }, [customLinks, nodeIds, nodes, snapshot?.topology.edges])

  const moveNode = (nodeId: string, position: { x: number; y: number }) => {
    setLayout((prev) => ({
      ...prev,
      [nodeId]: { x: Math.round(position.x), y: Math.round(position.y) },
    }))
  }

  const resetGraphLayout = () => {
    setLayout({})
    setCustomLinks([])
  }

  const addCustomLink = (source: string, target: string) => {
    if (!source || !target || source === target) return
    const linkId = `custom:${source}->${target}`
    setCustomLinks((prev) => {
      if (prev.some((edge) => edge.id === linkId)) return prev
      return [...prev, { id: linkId, source, target, kind: "custom" }]
    })
  }

  const removeCustomLink = (linkId: string) => {
    setCustomLinks((prev) => prev.filter((edge) => edge.id !== linkId))
  }

  const liveTasks = useMemo(() => {
    if (activeTasks.length > 0) {
      return activeTasks.map((task) => ({
        task_id: task.id,
        title: task.filename || task.url || task.id,
        status: task.status,
        mode: task.mode || "download",
        stage_id: normalizeProcessStageId(task as unknown as Record<string, unknown>),
        stage_label: String(task.pipeline_step || task.current_stage || task.stage || "Queued"),
        progress: safeNumber(task.progress),
        pipeline_percent: safeNumber(task.pipeline_percent || task.stage_percent || task.progress),
        pipeline_detail: String(task.pipeline_detail || task.error || task.eta || ""),
        speed: task.speed,
        eta: task.eta,
        created_at: task.created_at,
      }))
    }
    return snapshot?.tasks || []
  }, [activeTasks, snapshot?.tasks])

  const recentEvents = useMemo(() => {
    if (nexus.logs.length > 0) return nexus.logs.slice(0, 40)
    return snapshot?.recent_events || []
  }, [nexus.logs, snapshot?.recent_events])

  return {
    ...nexus,
    snapshot,
    snapshotError,
    snapshotLoading,
    nodes,
    edges,
    activeTasks: liveTasks,
    recentEvents,
    pipelineStages: snapshot?.pipeline.stages || [],
    subsystemStatuses: snapshot?.subsystems || [],
    health: snapshot?.health || null,
    diagnostics: (snapshot?.diagnostics || null) as Record<string, any> | null,
    storage: (snapshot?.storage || null) as Record<string, any> | null,
    latency: (snapshot?.latency || null) as Record<string, any> | null,
    metricHistory,
    moveNode,
    resetGraphLayout,
    addCustomLink,
    removeCustomLink,
    customLinks,
    refreshSnapshot,
  }
}
