import { useState, useEffect, useCallback, useRef } from "react"
import { nexusApi, type DownloadTask, type SystemStats, type DubbingStageEvent, type IntegratedSystemStatus, type UiRecommendation, type CommunitySyncStatus } from "@/lib/api"

export function useNexus() {
    const [tasks, setTasks] = useState<DownloadTask[]>([])
    const [stats, setStats] = useState<SystemStats | null>(null)
    const [systemStatus, setSystemStatus] = useState<IntegratedSystemStatus | null>(null)
    const [systemSummary, setSystemSummary] = useState<any>(null)
    const [uiRecommendation, setUiRecommendation] = useState<UiRecommendation | null>(null)
    const [communitySyncStatus, setCommunitySyncStatus] = useState<CommunitySyncStatus | null>(null)
    const [isConnected, setIsConnected] = useState(false)
    const [logs, setLogs] = useState<{ time: string; level: string; type?: string; stage?: string; task_id?: string; msg: string }[]>([])
    const [logsPaused, setLogsPaused] = useState(false)
    // Advanced Phase 7+ states
    const [predictions, setPredictions] = useState<any>(null)
    const [telemetry, setTelemetry] = useState<any>(null)
    const [autonomousStatus, setAutonomousStatus] = useState<any>(null)
    const [neuralStatus, setNeuralStatus] = useState<any>(null)
    const [federatedPeers, setFederatedPeers] = useState<any>(null)
    const [sourceBenchmarks, setSourceBenchmarks] = useState<any>(null)
    const [securityStatus, setSecurityStatus] = useState<any>(null)
    const [energyMetrics, setEnergyMetrics] = useState<any>(null)
    const [anomalies, setAnomalies] = useState<any>(null)
    const logsPausedRef = useRef(false)
    const rafRef = useRef<number | null>(null)
    const speedSampleRef = useRef<Record<string, { bytes: number; ts: number }>>({})
    const pendingRef = useRef<{
        logEvents: { time: string; level: string; type?: string; stage?: string; task_id?: string; msg: string }[]
        taskUpdates: any[]
        systemMetrics?: any
    }>({ logEvents: [], taskUpdates: [] })
    const dubbingSocketsRef = useRef<Record<string, WebSocket>>({})
    const dubbingRetryRef = useRef<Record<string, number>>({})
    const closedRef = useRef(false)
    const coalesceTasks = useCallback((list: DownloadTask[]) => {
        const deduped = new Map<string, DownloadTask>()
        for (const task of list) {
            const rawId = String(task?.id || (task as any)?.task_id || "").trim()
            if (!rawId) {
                continue
            }
            const prev = deduped.get(rawId)
            if (!prev) {
                deduped.set(rawId, { ...task, id: rawId })
                continue
            }
            const prevTs = Date.parse(String((prev as any)?.updated_at || (prev as any)?.created_at || "")) || 0
            const nextTs = Date.parse(String((task as any)?.updated_at || (task as any)?.created_at || "")) || 0
            deduped.set(rawId, nextTs >= prevTs ? { ...prev, ...task, id: rawId } : { ...task, ...prev, id: rawId })
        }
        return Array.from(deduped.values())
    }, [])

    const applyDerivedTaskMetrics = useCallback((list: DownloadTask[]) => {
        const normalized = coalesceTasks(list)
        const now = Date.now()
        const samples = speedSampleRef.current
        const ids = new Set<string>()
        const next = normalized.map((task) => {
            ids.add(task.id)
            if (typeof task.downloaded_bytes === "number") {
                const prev = samples[task.id]
                if (prev && now > prev.ts) {
                    const deltaBytes = task.downloaded_bytes - prev.bytes
                    const deltaMs = now - prev.ts
                    if (deltaBytes >= 0 && deltaMs >= 350) {
                        const mbps = (deltaBytes / (deltaMs / 1000)) / (1024 * 1024)
                        if (!Number.isFinite(task.speed_value) || (task.speed_value ?? 0) <= 0) {
                            task = { ...task, speed_value: mbps }
                        }
                        if (!task.speed || task.speed === "0 MB/s" || task.speed === "Processing") {
                            task = { ...task, speed: `${mbps.toFixed(2)} MB/s` }
                        }
                    }
                }
                samples[task.id] = { bytes: task.downloaded_bytes ?? 0, ts: now }
            }
            return task
        })

        for (const key of Object.keys(samples)) {
            if (!ids.has(key)) delete samples[key]
        }

        return next
    }, [coalesceTasks])

    // Fetch initial state
    const refreshState = useCallback(async () => {
        try {
            const data = await nexusApi.getTasks()
            const combined = [...(data.active || [])]
            setTasks(applyDerivedTaskMetrics(combined))

            const s = await nexusApi.getStats()
            setStats(s)

            try {
                const status = await nexusApi.getSystemStatus()
                setSystemStatus(status)
            } catch (err) {
                console.warn("Failed to fetch integrated system status:", err)
            }

            try {
                const summary = await nexusApi.getSystemSummary()
                setSystemSummary(summary)
            } catch (err) {
                console.warn("Failed to fetch integrated system summary:", err)
            }

            try {
                const syncStatus = await nexusApi.getCommunitySyncStatus()
                setCommunitySyncStatus(syncStatus)
            } catch (err) {
                console.warn("Failed to fetch community sync status:", err)
            }
        } catch (err) {
            console.warn("Failed to fetch Nexus state:", err)
        }
    }, [applyDerivedTaskMetrics])

    const refreshSystemStatus = useCallback(async () => {
        try {
            const status = await nexusApi.getSystemStatus()
            setSystemStatus(status)
        } catch (err) {
            console.warn("Failed to refresh system status:", err)
        }

        try {
            const summary = await nexusApi.getSystemSummary()
            setSystemSummary(summary)
        } catch (err) {
            console.warn("Failed to refresh system summary:", err)
        }

        try {
            const syncStatus = await nexusApi.getCommunitySyncStatus()
            setCommunitySyncStatus(syncStatus)
        } catch (err) {
            console.warn("Failed to refresh community sync status:", err)
        }
    }, [])

    const requestUiRecommendation = useCallback(async (userId: string = "guest") => {
        try {
            const recommendation = await nexusApi.getUiRecommendation(userId)
            setUiRecommendation(recommendation)
            return recommendation
        } catch (err) {
            console.warn("Failed to request UI recommendation:", err)
            return null
        }
    }, [])

    useEffect(() => {
        closedRef.current = false
        logsPausedRef.current = logsPaused
    }, [logsPaused])

    useEffect(() => {
        refreshState()
        const statsInterval = setInterval(async () => {
            if (typeof document !== "undefined" && document.hidden) {
                return
            }
            try {
                const s = await nexusApi.getStats()
                setStats(s)
            } catch { }
        }, 5000)

        // WebSocket Setup
        let socket: WebSocket | null = null
        let reconnectTimer: number | null = null
        let intentionalClose = false
        let reconnectAttempt = 0
        const scheduleFlush = () => {
            if (rafRef.current) return
            rafRef.current = window.requestAnimationFrame(() => {
                rafRef.current = null
                const pending = pendingRef.current
                pendingRef.current = { logEvents: [], taskUpdates: [] }

                if (pending.logEvents.length) {
                    setLogs((prev) => {
                        let next = prev
                        for (const incoming of pending.logEvents) {
                            const head = next[0]
                            const isDuplicate =
                                !!head &&
                                head.msg === incoming.msg &&
                                head.level === incoming.level &&
                                head.stage === incoming.stage
                            if (!isDuplicate) {
                                next = [incoming, ...next]
                            }
                        }
                        return next.slice(0, 200)
                    })
                }

                if (pending.systemMetrics) {
                    const data = pending.systemMetrics
                    setStats((prev) => {
                        if (!prev) {
                            return prev
                        }
                        return {
                            ...prev,
                            cpu: data.cpu_percent ?? prev.cpu,
                            ram: data.ram_percent ?? prev.ram,
                            memory: data.ram_percent ?? prev.memory,
                            gpu_load: data.gpu_percent ?? prev.gpu_load,
                            gpu_temp: data.gpu_temp ?? prev.gpu_temp,
                            gpu_memory_used: data.gpu_memory_used_mb ?? prev.gpu_memory_used,
                            gpu_memory_total: data.gpu_memory_total_mb ?? prev.gpu_memory_total,
                            cpu_temp: data.cpu_temp ?? prev.cpu_temp,
                            gpu_available: data.gpu_available ?? prev.gpu_available,
                            power_mode: data.power_mode ?? prev.power_mode,
                        }
                    })
                }

                if (pending.taskUpdates.length) {
                    setTasks((prev) => {
                        let next = [...prev]
                        for (const data of pending.taskUpdates) {
                            if (data.deleted) {
                                next = next.filter((t) => t.id !== data.id)
                                continue
                            }
                            const index = next.findIndex((t) => {
                                if (data.id && t.id === data.id) return true
                                if (!data.id && data.dubbing_job_id && (t as any).dubbing_job_id === data.dubbing_job_id) return true
                                return false
                            })
                            if (index > -1) {
                                next[index] = { ...next[index], ...data }
                            } else if (data.id) {
                                next = [data, ...next]
                            }
                        }
                        return applyDerivedTaskMetrics(next)
                    })
                }
            })
        }

        const pushDubbingEvent = (evt: DubbingStageEvent) => {
            if (!evt?.job_id) return
            pendingRef.current.taskUpdates.push({
                id: undefined,
                dubbing_job_id: evt.job_id,
                dubbing_stage: evt.stage,
                dubbing_stage_pct: Math.round((evt.progress_pct || 0) * 10) / 10,
                dubbing_eta_seconds: Number(evt.eta_seconds || 0),
                dubbing_message: String(evt.message || ""),
            })
            scheduleFlush()
        }

        const connectDubbingStream = (jobId: string) => {
            if (!jobId || closedRef.current) return
            if (dubbingSocketsRef.current[jobId]) return
            const ws = new WebSocket(nexusApi.getDubbingWsUrl(jobId))
            dubbingSocketsRef.current[jobId] = ws

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data)
                    if (data?.type === "dubbing_event") {
                        pushDubbingEvent(data as DubbingStageEvent)
                    }
                } catch {
                    return
                }
            }
            ws.onclose = () => {
                delete dubbingSocketsRef.current[jobId]
                if (closedRef.current) return
                const attempt = (dubbingRetryRef.current[jobId] || 0) + 1
                dubbingRetryRef.current[jobId] = attempt
                const wait = Math.min(12000, 1000 * Math.pow(1.7, attempt)) + Math.floor(Math.random() * 250)
                window.setTimeout(() => connectDubbingStream(jobId), wait)
            }
            ws.onerror = () => {
                try { ws.close() } catch { }
            }
        }
        const connectWs = () => {
            if (intentionalClose) return
            socket = new WebSocket(nexusApi.getWsUrl())

            socket.onopen = () => {
                reconnectAttempt = 0
                setIsConnected(true)
            }
            socket.onclose = () => {
                setIsConnected(false)
                if (intentionalClose) return
                const base = Math.min(12000, 1000 * Math.pow(1.8, reconnectAttempt))
                const jitter = Math.floor(Math.random() * 300)
                reconnectAttempt += 1
                reconnectTimer = window.setTimeout(connectWs, base + jitter)
            }

            socket.onmessage = (event) => {
                let data: any
                try {
                    data = JSON.parse(event.data)
                } catch {
                    return
                }

                if (data.type === "LOG_EVENT") {
                    if (logsPausedRef.current) {
                        return
                    }
                    const incoming = data.data || {}
                    pendingRef.current.logEvents.push(incoming)
                    scheduleFlush()
                } else if (data.type === "RUNTIME_EVENT") {
                    const evt = data.data || {}
                    if (evt?.task_id && typeof evt?.event === "string") {
                        const update: any = { id: evt.task_id }
                        if (typeof evt.pipeline_step === "string") update.pipeline_step = evt.pipeline_step
                        if (typeof evt.pipeline_percent === "number") update.pipeline_percent = Math.round(evt.pipeline_percent * 100) / 100
                        if (typeof evt.detail === "string") update.pipeline_detail = evt.detail
                        if (typeof evt.mode === "string") update.mode = evt.mode
                        if (typeof evt.background_mode === "string") update.bg_mode = evt.background_mode
                        if (evt.event === "download_speed") {
                            if (typeof evt.speed === "number") update.speed_value = evt.speed
                            if (typeof evt.speed_text === "string") update.speed = evt.speed_text
                        }
                        if (evt.event === "download_bytes") {
                            if (typeof evt.downloaded_bytes === "number") update.downloaded_bytes = evt.downloaded_bytes
                            if (typeof evt.total_bytes === "number") update.total_bytes = evt.total_bytes
                        }
                        if (evt.event === "download_percent" && typeof evt.percent === "number") {
                            update.progress = Math.round(evt.percent * 10) / 10
                        }
                        if (evt.event === "download_eta" && evt.eta !== undefined) {
                            update.eta = String(evt.eta)
                        }
                        if (evt.event === "playlist_progress") {
                            if (typeof evt.overall_pct === "number") update.playlist_overall_pct = evt.overall_pct
                            if (typeof evt.video_index === "number") update.playlist_video_index = evt.video_index
                            if (typeof evt.total_videos === "number") update.playlist_total_videos = evt.total_videos
                            if (typeof evt.completed_videos === "number") update.playlist_completed_videos = evt.completed_videos
                            if (typeof evt.current_video_pct === "number") update.playlist_current_video_pct = evt.current_video_pct
                            if (typeof evt.overall_pct === "number") update.progress = Math.round(evt.overall_pct * 10) / 10
                            update.pipeline_detail = `Playlist ${evt.video_index ?? 0}/${evt.total_videos ?? 0} item ${(evt.current_video_pct ?? 0).toFixed ? (evt.current_video_pct as number).toFixed(1) : evt.current_video_pct}%`
                        }
                        if (evt.event === "current_task_status") {
                            if (typeof evt.status === "string") update.status = evt.status
                            if (typeof evt.stage === "string") update.current_stage = evt.stage
                            if (typeof evt.stage_percent === "number") update.stage_percent = Math.round(evt.stage_percent * 100) / 100
                            if (typeof evt.progress === "number") update.progress = Math.round(evt.progress * 10) / 10
                            if (typeof evt.file === "string") update.file = evt.file
                        }
                        if (evt.event === "dubbing_stage") {
                            if (typeof evt.job_id === "string" && evt.job_id) update.dubbing_job_id = evt.job_id
                            if (typeof evt.stage === "string") update.dubbing_stage = evt.stage
                            if (typeof evt.stage_pct === "number") update.dubbing_stage_pct = Math.round(evt.stage_pct * 10) / 10
                            if (typeof evt.eta_seconds === "number") update.dubbing_eta_seconds = Number(evt.eta_seconds)
                            if (typeof evt.message === "string") update.dubbing_message = evt.message
                            const jid = String(evt.job_id || "")
                            if (jid) {
                                connectDubbingStream(jid)
                            }
                        }
                        pendingRef.current.taskUpdates.push(update)
                        scheduleFlush()
                    }
                } else if (data.type === "progress") {
                    const update: any = { id: data.task_id || data.id }
                    if (typeof data.overall_pct === "number") update.progress = Math.round(data.overall_pct * 10) / 10
                    if (typeof data.stage === "string") update.pipeline_step = data.stage
                    if (typeof data.stage_pct === "number") update.pipeline_percent = Math.round(data.stage_pct * 10) / 10
                    if (typeof data.speed_bps === "number") {
                        const mb = data.speed_bps / (1024 * 1024)
                        update.speed_value = mb
                        update.speed = `${mb.toFixed(2)} MB/s`
                    }
                    if (typeof data.eta_sec === "number") update.eta = `${Math.max(0, Math.round(data.eta_sec))}s`
                    if (typeof data.downloaded_bytes === "number") update.downloaded_bytes = data.downloaded_bytes
                    if (typeof data.total_bytes === "number") update.total_bytes = data.total_bytes
                    if (update.id) {
                        pendingRef.current.taskUpdates.push(update)
                        scheduleFlush()
                    }
                } else if (data.type === "playlist_progress") {
                    const update: any = { id: data.task_id || data.id }
                    update.playlist_overall_pct = typeof data.overall_pct === "number" ? data.overall_pct : undefined
                    update.playlist_video_index = data.video_index
                    update.playlist_total_videos = data.total_videos
                    update.playlist_completed_videos = data.completed_videos
                    update.playlist_current_video_pct = data.current_video_pct
                    if (typeof data.overall_pct === "number") {
                        update.progress = Math.round(data.overall_pct * 10) / 10
                    }
                    if (update.id) {
                        pendingRef.current.taskUpdates.push(update)
                        scheduleFlush()
                    }
                } else if (data.type === "LOG_HISTORY") {
                    const history = Array.isArray(data.data) ? data.data.slice(0, 200) : []
                    setLogs(history)
                } else if (data.type === "SYSTEM_METRICS") {
                    pendingRef.current.systemMetrics = data
                    scheduleFlush()
                } else if (data.id) {
                    pendingRef.current.taskUpdates.push(data)
                    scheduleFlush()
                }
            }
        }

        connectWs()

        return () => {
            closedRef.current = true
            intentionalClose = true
            clearInterval(statsInterval)
            if (reconnectTimer) {
                clearTimeout(reconnectTimer)
                reconnectTimer = null
            }
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current)
                rafRef.current = null
            }
            socket?.close()
            for (const ws of Object.values(dubbingSocketsRef.current)) {
                try { ws.close() } catch { }
            }
            dubbingSocketsRef.current = {}
        }
    }, [refreshState, applyDerivedTaskMetrics])

    const addDownload = async (url: string, options: any) => {
        const res = await nexusApi.startDownload({ url, ...options })
        return res
    }

    const pauseTask = async (id: string) => {
        try {
            await nexusApi.pauseTask(id)
        } catch (err) {
            console.warn("Pause failed:", err)
        }
    }

    const resumeTask = async (id: string) => {
        try {
            await nexusApi.resumeTask(id)
        } catch (err) {
            console.warn("Resume failed:", err)
        }
    }

    const cancelTask = async (id: string) => {
        try {
            await nexusApi.cancelTask(id)
            setTasks((prev) => prev.filter((t) => t.id !== id))
        } catch (err) {
            console.warn("Cancel failed:", err)
        }
    }

    const openFolder = async (path?: string) => {
        try {
            await nexusApi.openFolder(path)
        } catch (err) {
            console.warn("Open folder failed:", err)
        }
    }

    const selectFolder = async (startDir?: string) => {
        try {
            return await nexusApi.selectFolder(startDir || "")
        } catch (err) {
            console.warn("Select folder failed:", err)
            return { status: "error", message: "Select folder failed" }
        }
    }

    const selectFile = async (startDir?: string) => {
        try {
            return await nexusApi.selectFile(startDir || "")
        } catch (err) {
            console.warn("Select file failed:", err)
            return { status: "error", message: "Select file failed" }
        }
    }

    const openFile = async (filePath: string) => {
        try {
            await nexusApi.openFile(filePath)
        } catch (err) {
            console.warn("Open file failed:", err)
        }
    }

    const removeTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id))
    }

    const clearLogs = () => {
        setLogs([])
    }

    // Advanced Phase 7+ functions
    const fetchPredictions = useCallback(async () => {
        try {
            const response = await fetch('/api/system/predictions')
            if (response.ok) {
                const data = await response.json()
                setPredictions(data)
            }
        } catch (error) {
            console.error('Failed to fetch predictions:', error)
        }
    }, [])

    const fetchTelemetry = useCallback(async () => {
        try {
            const response = await fetch('/api/system/telemetry')
            if (response.ok) {
                const data = await response.json()
                setTelemetry(data)
            }
        } catch (error) {
            console.error('Failed to fetch telemetry:', error)
        }
    }, [])

    const fetchAutonomousStatus = useCallback(async () => {
        try {
            const response = await fetch('/api/system/autonomous/status')
            if (response.ok) {
                const data = await response.json()
                setAutonomousStatus(data)
            }
        } catch (error) {
            console.error('Failed to fetch autonomous status:', error)
        }
    }, [])

    const toggleAutonomousMode = useCallback(async (enabled: boolean) => {
        try {
            const response = await fetch('/api/system/autonomous/toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ enabled })
            })
            if (response.ok) {
                const data = await response.json()
                setAutonomousStatus(data)
                return data
            }
        } catch (error) {
            console.error('Failed to toggle autonomous mode:', error)
        }
    }, [])

    const fetchNeuralStatus = useCallback(async () => {
        try {
            const response = await fetch('/api/system/neural/dubbing/status')
            if (response.ok) {
                const data = await response.json()
                setNeuralStatus(data)
            }
        } catch (error) {
            console.error('Failed to fetch neural status:', error)
        }
    }, [])

    const fetchFederatedPeers = useCallback(async () => {
        try {
            const response = await fetch('/api/system/federated/peers')
            if (response.ok) {
                const data = await response.json()
                setFederatedPeers(data)
            }
        } catch (error) {
            console.error('Failed to fetch federated peers:', error)
        }
    }, [])

    const fetchSourceBenchmarks = useCallback(async () => {
        try {
            const response = await fetch('/api/system/sources/benchmark')
            if (response.ok) {
                const data = await response.json()
                setSourceBenchmarks(data)
            }
        } catch (error) {
            console.error('Failed to fetch source benchmarks:', error)
        }
    }, [])

    const fetchSecurityStatus = useCallback(async () => {
        try {
            const response = await fetch('/api/system/security/status')
            if (response.ok) {
                const data = await response.json()
                setSecurityStatus(data)
            }
        } catch (error) {
            console.error('Failed to fetch security status:', error)
        }
    }, [])

    const fetchEnergyMetrics = useCallback(async () => {
        try {
            const response = await fetch('/api/system/energy/metrics')
            if (response.ok) {
                const data = await response.json()
                setEnergyMetrics(data)
            }
        } catch (error) {
            console.error('Failed to fetch energy metrics:', error)
        }
    }, [])

    const fetchAnomalies = useCallback(async () => {
        try {
            const response = await fetch('/api/system/anomalies')
            if (response.ok) {
                const data = await response.json()
                setAnomalies(data)
            }
        } catch (error) {
            console.error('Failed to fetch anomalies:', error)
        }
    }, [])

    return {
        tasks,
        stats,
        systemStatus,
        systemSummary,
        uiRecommendation,
        communitySyncStatus,
        logs,
        logsPaused,
        isConnected,
        addDownload,
        pauseTask,
        resumeTask,
        cancelTask,
        removeTask,
        openFolder,
        selectFolder,
        selectFile,
        openFile,
        clearLogs,
        setLogsPaused,
        refreshState,
        refreshSystemStatus,
        requestUiRecommendation,
        // Advanced Phase 7+ returns
        predictions,
        telemetry,
        autonomousStatus,
        neuralStatus,
        federatedPeers,
        sourceBenchmarks,
        securityStatus,
        energyMetrics,
        anomalies,
        fetchPredictions,
        fetchTelemetry,
        fetchAutonomousStatus,
        toggleAutonomousMode,
        fetchNeuralStatus,
        fetchFederatedPeers,
        fetchSourceBenchmarks,
        fetchSecurityStatus,
        fetchEnergyMetrics,
        fetchAnomalies
    }
}
