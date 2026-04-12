/**
 * Cygnova Nexus API Client v4.0 (ULTIMATE GHOST EDITION)
 * ---------------------------------------------------------------------------
 * This is the master orchestration layer for the CYGNOVA NEXUS platform.
 * It manages high-performance AI pipelines, secure authentication, 
 * neural discovery, and real-time system optimization.
 * 
 * DESIGN PROTOCOL: Nexus Ghost Stealth
 * - Dynamic Token Injection
 * - Low-latency WebSocket Synchronization
 * - Multi-provider AI Fallbacks
 * ---------------------------------------------------------------------------
 */

export const API_BASE = "/api" // Proxied by next.config.mjs to internal backend :8080

const directBackendUrl = (path: string) => {
    const apiPath = path.replace(/^\/api/, "")
    if (typeof window === "undefined") return `http://127.0.0.1:8080${apiPath}`
    return `${window.location.protocol}//${window.location.hostname}:8080${apiPath}`
}

const getDirectBackendUrl = (url: string) => {
    if (typeof window === "undefined") return url
    if (!url.startsWith(API_BASE)) return url
    const path = url.slice(API_BASE.length)
    return directBackendUrl(path)
}

// --- Buffers & Caches ---
let configBuffer: Record<string, unknown> = {}
let configTimer: ReturnType<typeof setTimeout> | null = null
let configWaiters: Array<{ resolve: (v: any) => void; reject: (e: any) => void }> = []
const CONFIG_DEBOUNCE_MS = 250

let ollamaCache: { ts: number; data: any } | null = null
const OLLAMA_CACHE_MS = 5000

// --- Types & Interfaces ---

/**
 * Represents a media download or processing task in the system.
 */
export interface DownloadTask {
    id: string
    url: string
    filename: string
    size: string
    progress: number
    raw_progress?: number
    stage?: string
    stage_percent?: number
    current_stage?: string
    pipeline_step?: string
    pipeline_percent?: number
    pipeline_detail?: string
    speed: string
    speed_value?: number
    eta: string
    downloaded_bytes?: number
    total_bytes?: number
    status: "queued" | "downloading" | "completed" | "error" | "paused" | "cancelled"
    type: "video" | "audio" | "file"
    autoSubtitle: boolean
    autoDub: boolean
    mode?: "download" | "subtitle" | "dub" | string
    dubbing_tier?: "balanced_pro" | "cinema_max" | "fast_light" | string
    dubbing_realism_mode?: "balanced" | "cinema_max" | "fast_light" | string
    dubbing_emotion_profile?: string
    dubbing_lip_sync?: boolean
    cleanup_policy?: "strict" | "safe_keep_logs" | string
    bg_mode?: "demucs" | "center_cancel_bed" | "dub_only" | "unknown" | string
    report?: {
        summary?: Record<string, unknown>
        segments?: Array<Record<string, unknown>>
        report_path?: string | null
    }
    artifacts?: {
        kept_files?: string[]
        removed_temp_count?: number
        cleanup_summary?: Record<string, unknown>
    }
    artifact_validation?: {
        status?: "ok" | "warning" | "error" | string
        kind?: string
        warnings?: string[]
        details?: Record<string, unknown>
    }
    file?: string
    error?: string
    created_at?: string
}

export interface BatchInspectItem {
    input_url: string
    normalized_url?: string
    platform?: string
    valid?: boolean
    duplicate_active?: boolean
    kind_hint?: string
    notes?: string[]
    error?: string
}

export interface BatchInspectSummary {
    total: number
    valid_count: number
    invalid_count: number
    duplicate_count: number
    pinterest_count: number
    video_hint_count: number
    image_hint_count: number
    audio_hint_count: number
    platforms?: Record<string, number>
}

/**
 * System performance metrics.
 */
export interface SystemStats {
    cpu: number
    ram: number
    memory: number
    download_rate?: number | string
    memory_used?: number
    memory_total?: number
    disk: number
    disk_used_percent?: number
    gpu_load?: number
    gpu_temp?: number
    gpu_memory_used?: number
    gpu_memory_total?: number
    gpu?: {
        name: string
        load: number
        memory: number
        temperature?: number
        memory_used?: number
        memory_total?: number
    }
    tasks_active: number
    tasks_completed: number
    gpu_available?: boolean
    gpu_message?: string
    cpu_temp?: number | null
    cpu_temp_available?: boolean
    cpu_temp_message?: string
    power_mode?: string
    external_pressure?: number
    heavy_processes?: Array<{
        pid: number
        name: string
        cpu_percent: number
        memory_percent: number
    }>
}

export interface IntegratedSystemStatus {
    timestamp: string
    proxy_manager: boolean
    debug_tracker: boolean
    cookie_manager: boolean
    advanced_dubber: boolean
    learning_engine: boolean
    community_kb: boolean
    download_manager: boolean
    smart_cache: boolean
    parallel_engine: boolean
    bandwidth_optimizer: boolean
    monitoring_engine: boolean
    analytics_engine: boolean
    confidence_calculator: boolean
    decision_validator: boolean
    parameter_optimizer: boolean
    community_sync: boolean
    ui_optimizer: boolean
    phase_1_complete: boolean
    phase_2_complete: boolean
    phase_3_complete: boolean
    phase_4_complete: boolean
    phase_5_complete: boolean
    phase_6_complete: boolean
    phase_7_complete: boolean
}

export interface UiRecommendation {
    layout: string
    priority: string
    hints?: Record<string, unknown>
    generated_at: string
    user_preferences?: Record<string, unknown>
}

export interface CommunitySyncStatus {
    last_synced: string | null
    peers_registered: number
    local_changes: number
    remote_updates: number
}

export interface TtsAdvancedStatus {
    status: string
    selected_engine: string
    selected_voice: string
    strict_tts_engine: boolean
    allow_tts_fallback: boolean
    single_voice_mode: {
        enabled: boolean
        selected_engine: string
        allow_fallback: boolean
        fallback_engines: string[]
    }
    engines: Array<{
        key: string
        name: string
        supports_voice_cloning: boolean
        voice_count: number
    }>
    voice_cloning_engines: Array<{ key: string; name: string }>
    emotion_profiles: Record<string, unknown>
    quality: Record<string, unknown>
    community_sync: Record<string, unknown>
    monitoring: Record<string, unknown>
    gpu: Record<string, unknown>
    languages: Array<{ code: string; name: string }>
    language_count: number
}

/**
 * Optimization profile for AI engines and system resources.
 */
export interface OptimizationProfile {
    power_mode: "auto" | "high" | "balanced" | "low"
    auto_ai: {
        enabled: boolean
        thermal_guard_c: number
        idle_boost: boolean
        external_pressure_weight: number
    }
    cloud_ai?: {
        enabled: boolean
        endpoint: string
        policy: "assist" | "fallback" | "hybrid"
    }
    global: {
        max_threads: number
        concurrent_tasks: number
        rate_limit_mb: number
        gpu_enabled: boolean
    }
    ollama: {
        cpu_limit_percent: number
        thread_limit: number
        memory_cap_mb: number
        use_gpu: boolean
        dynamic: boolean
    }
    tts: {
        cpu_limit_percent: number
        thread_limit: number
        memory_cap_mb: number
        batch_processing: boolean
        quality_mode: "high" | "balanced"
        dynamic: boolean
    }
}

/**
 * Live optimization metrics and status dashboard.
 */
export interface OptimizationStatus {
    status: "ok"
    data_age_ms?: number
    cache_hit?: boolean
    metrics_source?: "live" | "cache" | string
    metrics: {
        ts: number
        cpu_percent: number
        ram_percent: number
        ram_used_gb: number
        ram_total_gb: number
        cpu_temp: {
            available: boolean
            celsius: number | null
            source: string
            message: string
            reason_code?: string
        }
        gpu: {
            available: boolean
            name: string
            load_percent: number
            memory_percent: number
            memory_used_mb: number
            memory_total_mb: number
            temperature_c: number | null
            message: string
        }
        external_load: {
            score: number
            external_cpu_percent: number
            external_memory_percent: number
            heavy_processes: Array<{
                pid: number
                name: string
                cpu_percent: number
                memory_percent: number
            }>
            top_processes: Array<{
                pid: number
                name: string
                cpu_percent: number
                memory_percent: number
            }>
        }
    }
    active_profile: OptimizationProfile
    pending_profile: OptimizationProfile
    active_policy: any
    pending_policy: any
    dirty: boolean
    defaults: OptimizationProfile
}

export interface DubbingStageEvent {
    type?: string
    job_id: string
    stage: string
    progress_pct: number
    eta_seconds?: number
    message?: string
}

export interface ProcessLearningStep {
    timestamp_sec: number
    kind: string
    label: string
    target_text?: string
    domain?: string
    details?: string
}

export interface ProcessLearningWorkflow {
    id: string
    created_at: string
    video_name: string
    video_path?: string
    source_url?: string
    source_domain?: string
    summary: string
    duration_sec?: number
    resolution?: string
    vision_model_used?: string
    available_vision_models?: string[]
    blockers?: string[]
    automation_readiness?: string
    manual_required?: boolean
    report_path?: string
    artifacts_dir?: string
    frames_dir?: string
    steps?: ProcessLearningStep[]
    domains?: string[]
    domain_hints?: Record<string, {
        click_texts?: string[]
        keyword_hints?: string[]
        linked_domains?: string[]
        blockers?: string[]
    }>
}

export interface ProcessFlowTopologyNode {
    id: string
    label: string
    short_label?: string
    group: string
    detail?: string
    x: number
    y: number
}

export interface ProcessFlowTopologyEdge {
    id: string
    source: string
    target: string
    kind?: string
}

export interface ProcessFlowSubsystemStatus {
    id: string
    label: string
    group: string
    status: "online" | "active" | "idle" | "warning" | "offline"
    detail: string
    active_count?: number
}

export interface ProcessFlowStage {
    id: string
    label: string
    task_count: number
    active: boolean
    avg_progress: number
}

export interface ProcessFlowTask {
    task_id: string
    title: string
    status: string
    mode: string
    stage_id: string
    stage_label: string
    progress: number
    pipeline_percent: number
    pipeline_detail: string
    speed?: string
    eta?: string
    created_at?: string
}

export interface ProcessFlowEvent {
    time: string
    level: string
    type?: string
    stage?: string
    task_id?: string
    msg: string
}

export interface ProcessFlowSnapshot {
    status: "ok"
    timestamp: string
    topology_version: string
    topology: {
        nodes: ProcessFlowTopologyNode[]
        edges: ProcessFlowTopologyEdge[]
    }
    counts: {
        active: number
        queued: number
        downloading: number
        processing: number
        completed: number
        error: number
        dubbing: number
        subtitle: number
    }
    health: {
        connection_state: string
        cpu_percent?: number
        ram_percent?: number
        gpu_percent?: number | null
        disk_free_gb?: number
        disk_used_percent?: number | null
        storage_total_human?: string
        latency_p95_ms?: number | null
        peers_registered?: number
        active_tts_engine?: string
        available_tts_engines?: number
    }
    storage: Record<string, unknown>
    latency: Record<string, unknown>
    diagnostics: Record<string, unknown>
    pipeline: {
        active_stage: string
        stages: ProcessFlowStage[]
        bottlenecks: string[]
    }
    subsystems: ProcessFlowSubsystemStatus[]
    tasks: ProcessFlowTask[]
    recent_events: ProcessFlowEvent[]
}

// --- PROD-READY API IMPLEMENTATION ---

export const nexusApi = {
    
    // --- AUTHENTICATION & SESSION MANAGEMENT ---

    _getApiToken: (): string => {
        if (typeof window === "undefined") return ""
        return String(
            window.localStorage.getItem("nexus_api_token")
            || (window as any).__NEXUS_API_TOKEN__
            || ""
        ).trim()
    },

    _getUserEmail: (): string => {
        if (typeof window === "undefined") return ""
        return String(window.localStorage.getItem("nexus_user_email") || "").trim().toLowerCase()
    },

    _getAccessToken: (): string => {
        if (typeof window === "undefined") return ""
        return String(window.localStorage.getItem("nexus_access_token") || "").trim()
    },

    login: async (email: string) => nexusApi._fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    }),

    loginWithGoogle: async (idToken: string) => nexusApi._fetch(`${API_BASE}/auth/google/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_token: idToken }),
    }),

    getGoogleAuthConfig: async () => nexusApi._fetch(`${API_BASE}/auth/google/config`),

    refreshSession: async (refreshToken: string) => nexusApi._fetch(`${API_BASE}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
    }),

    logout: async (refreshToken?: string) => nexusApi._fetch(`${API_BASE}/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken || "" }),
    }),

    listSessions: async () => nexusApi._fetch(`${API_BASE}/auth/sessions`),
    revokeSession: async (sid: string) => nexusApi._fetch(`${API_BASE}/auth/sessions/${encodeURIComponent(sid)}/revoke`, { method: "POST" }),
    getPlans: async () => nexusApi._fetch(`${API_BASE}/auth/plans`),
    getProfile: async (email: string) => nexusApi._fetch(`${API_BASE}/auth/profile?email=${encodeURIComponent(email)}`),
    
    updateProfile: async (email: string, profileName: string) => nexusApi._fetch(`${API_BASE}/auth/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, profile_name: profileName }),
    }),

    confirmPayment: async (payload: any) => nexusApi._fetch(`${API_BASE}/auth/payment/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    // --- CORE FETCH WRAPPER (GHOST OVERLAY) ---

    _fetch: async (url: string, init?: RequestInit) => {
        const headers = new Headers(init?.headers || {})
        const accessToken = nexusApi._getAccessToken()
        if (accessToken) {
            headers.set("Authorization", `Bearer ${accessToken}`)
        }
        const token = nexusApi._getApiToken()
        if (token) {
            headers.set("x-nexus-token", token)
        }

        const method = String(init?.method || "GET").toUpperCase()
        const retries = method === "GET" ? 1 : 0
        let timeoutMs = method === "GET" ? 15000 : 35000
        
        // Extended timeouts for heavy AI or Sniffer tasks
        if (url.includes("/ai/performer/discover")) timeoutMs = 240000
        if (url.includes("/ai/performer/find-best-copy")) timeoutMs = 180000
        if (url.includes("/ai/tts/preview")) timeoutMs = 120000
        if (url.includes("/ai/process-learning/")) timeoutMs = 240000

        const runFetch = async (targetUrl: string) => {
            const ctrl = new AbortController()
            const t = setTimeout(() => ctrl.abort(`Nexus Persistence Threshold Reached: ${timeoutMs}ms`), timeoutMs)
            try {
                return await fetch(targetUrl, { ...init, headers, signal: ctrl.signal })
            } finally {
                clearTimeout(t)
            }
        }

        let resp: Response | null = null
        let lastError: any = null
        const directUrl = getDirectBackendUrl(url)
        const targets = directUrl !== url ? [url, directUrl] : [url]

        for (let attempt = 0; attempt < targets.length; attempt += 1) {
            try {
                resp = await runFetch(targets[attempt])
                if (resp.ok) break
                if (attempt === targets.length - 1) break
            } catch (err) {
                lastError = err
                if (attempt === targets.length - 1) throw err
                await new Promise((r) => setTimeout(r, 400 * (attempt + 1)))
            }
        }

        if (!resp) throw lastError || new Error(`Neural connection failure at ${url}`)
        
        // Handle stream responses (Blobs)
        const contentType = resp.headers.get("content-type") || ""
        if (contentType.includes("audio/") || contentType.includes("video/") || contentType.includes("application/octet-stream")) {
            return resp 
        }

        const text = await resp.text()
        if (!resp.ok) {
            throw new Error(`API Ghost Failure ${resp.status}: ${text.slice(0, 150)}`)
        }

        try {
            return JSON.parse(text)
        } catch (e) {
            return text
        }
    },

    // --- TASK CONTROL & PIPELINES ---

    startDownload: async (data: any) => nexusApi._fetch(`${API_BASE}/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    }),

    startBatchDownload: async (data: any) => nexusApi._fetch(`${API_BASE}/download/batch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    }),

    inspectBatchDownload: async (data: any) => nexusApi._fetch(`${API_BASE}/download/batch/inspect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    }),

    universalDownload: async (url: string, taskId?: string) => nexusApi._fetch(`${API_BASE}/download/universal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, task_id: taskId }),
    }),

    getTasks: async () => nexusApi._fetch(`${API_BASE}/tasks`),
    getTask: async (id: string) => nexusApi._fetch(`${API_BASE}/tasks/${id}`),
    pauseTask: async (id: string) => nexusApi._fetch(`${API_BASE}/tasks/${id}/pause`, { method: "POST" }),
    resumeTask: async (id: string) => nexusApi._fetch(`${API_BASE}/tasks/${id}/resume`, { method: "POST" }),
    cancelTask: async (id: string) => nexusApi._fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" }),

    getLipSyncStatus: async () => nexusApi._fetch(`${API_BASE}/ai/lipsync/status`),

    checkSitePolicy: async (url: string) => nexusApi._fetch(`${API_BASE}/site-policy/check?url=${encodeURIComponent(url)}`),

    // --- VIDEO EDITOR OPS ---

    trimVideo: async (payload: { input_path: string; start_sec: number; end_sec: number; output_path?: string }) => 
        nexusApi._fetch(`${API_BASE}/video/trim`, { 
            method: "POST", 
            headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify(payload) 
        }),

    mergeVideos: async (payload: { inputs: string[]; output_path?: string }) => 
        nexusApi._fetch(`${API_BASE}/video/merge`, { 
            method: "POST", 
            headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify(payload) 
        }),

    // --- AI BRAIN & ENGINES ---

    getVoices: async (engine?: string) => {
        const query = engine ? `?engine=${encodeURIComponent(engine)}` : ""
        return nexusApi._fetch(`${API_BASE}/ai/voices${query}`)
    },

    getVoicesList: async (engine?: string) => {
        const query = engine ? `?engine=${encodeURIComponent(engine)}` : ""
        const res = await nexusApi._fetch(`${API_BASE}/ai/voices${query}`)
        if (Array.isArray(res?.voices)) return res.voices
        if (Array.isArray(res?.profiles)) {
            return res.profiles.map((p: any) => ({ id: String(p?.id || ""), name: String(p?.name || p?.id || "voice") }))
        }
        return []
    },

    uploadVoiceProfile: async (payload: {
        engine: string
        profile_name: string
        language: string
        file: File
        style?: string
        energy?: number
        warmth?: number
        pace?: number
        pitch?: number
        expressiveness?: number
        notes?: string
    }) => {
        const formData = new FormData()
        formData.append("engine", payload.engine)
        formData.append("profile_name", payload.profile_name)
        formData.append("language", payload.language)
        formData.append("sample", payload.file)
        if (payload.style !== undefined) formData.append("style", String(payload.style))
        if (payload.energy !== undefined) formData.append("energy", String(payload.energy))
        if (payload.warmth !== undefined) formData.append("warmth", String(payload.warmth))
        if (payload.pace !== undefined) formData.append("pace", String(payload.pace))
        if (payload.pitch !== undefined) formData.append("pitch", String(payload.pitch))
        if (payload.expressiveness !== undefined) formData.append("expressiveness", String(payload.expressiveness))
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes))

        return nexusApi._fetch(`${API_BASE}/ai/voice-profiles/upload`, {
            method: "POST",
            body: formData,
        })
    },

    analyzeProcessLearningVideo: async (payload: {
        file: File
        source_url?: string
        notes?: string
        preferred_model?: string
    }) => {
        const formData = new FormData()
        formData.append("video", payload.file)
        if (payload.source_url !== undefined) formData.append("source_url", String(payload.source_url))
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes))
        if (payload.preferred_model !== undefined) formData.append("preferred_model", String(payload.preferred_model))
        return nexusApi._fetch(`${API_BASE}/ai/process-learning/analyze-video`, {
            method: "POST",
            body: formData,
        })
    },

    analyzeProcessLearningVideos: async (payload: {
        files: File[]
        source_url?: string
        notes?: string
        preferred_model?: string
    }) => {
        const formData = new FormData()
        payload.files.forEach((file, index) => {
            formData.append("videos", file)
        })
        if (payload.source_url !== undefined) formData.append("source_url", String(payload.source_url))
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes))
        if (payload.preferred_model !== undefined) formData.append("preferred_model", String(payload.preferred_model))
        return nexusApi._fetch(`${API_BASE}/ai/process-learning/analyze-videos`, {
            method: "POST",
            body: formData,
        })
    },

    listProcessLearningWorkflows: async (limit: number = 20) =>
        nexusApi._fetch(`${API_BASE}/ai/process-learning/workflows?limit=${encodeURIComponent(String(limit))}`),

    getProcessLearningWorkflow: async (workflowId: string) =>
        nexusApi._fetch(`${API_BASE}/ai/process-learning/workflows/${encodeURIComponent(workflowId)}`),

    listVoiceProfiles: async (engine: string) => nexusApi._fetch(`${API_BASE}/ai/voice-profiles?engine=${encodeURIComponent(engine)}`),

    selectVoiceProfile: async (engine: string, profilePath: string) => nexusApi._fetch(`${API_BASE}/ai/voice-profiles/select`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ engine, profile_path: profilePath }),
    }),

    deleteVoiceProfile: async (engine: string, profilePath: string) =>
        nexusApi._fetch(`${API_BASE}/ai/voice-profiles?engine=${encodeURIComponent(engine)}&profile_path=${encodeURIComponent(profilePath)}`, {
            method: "DELETE",
        }),

    listDubbingCheckpoints: async () => nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints`),
    deleteDubbingCheckpoint: async (jobId: string) => nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints/${encodeURIComponent(jobId)}`, { method: "DELETE" }),
    resumeDubbingCheckpoint: async (jobId: string) => nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints/${encodeURIComponent(jobId)}/resume`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
    }),

    getOllamaStatus: async () => {
        const now = Date.now()
        if (ollamaCache && (now - ollamaCache.ts) <= OLLAMA_CACHE_MS) return ollamaCache.data
        const data = await nexusApi._fetch(`${API_BASE}/ai/ollama/status`)
        ollamaCache = { ts: now, data }
        return data
    },

    getWhisperStatus: async () => nexusApi._fetch(`${API_BASE}/ai/whisper/status`),
    getWhisperModels: async () => nexusApi._fetch(`${API_BASE}/ai/whisper/models`),
    getWhisperLanguages: async () => nexusApi._fetch(`${API_BASE}/ai/whisper/languages`),
    getTtsStatus: async () => nexusApi._fetch(`${API_BASE}/ai/tts/status`),
    getTtsAdvancedStatus: async (): Promise<TtsAdvancedStatus> => nexusApi._fetch(`${API_BASE}/ai/tts/advanced-status`),
    getDubbingLanguages: async () => nexusApi._fetch(`${API_BASE}/ai/dubbing/languages`),
    getEmotionalProfiles: async () => nexusApi._fetch(`${API_BASE}/ai/dubbing/emotional-profiles`),
    getAiBrainStatus: async () => nexusApi._fetch(`${API_BASE}/ai/brain/status`),

    ttsPreview: async (
        engine: string,
        voice: string,
        text: string,
        options?: { strict_tts_engine?: boolean; allow_tts_fallback?: boolean }
    ) => {
        const payload = {
            tts_engine: engine,
            voice: voice,
            text: text,
            format: "json",
            strict_tts_engine: options?.strict_tts_engine,
            allow_tts_fallback: options?.allow_tts_fallback,
        }
        return nexusApi._fetch(directBackendUrl(`/ai/tts/preview?format=json`), {
            method: "POST",
            headers: { 
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload),
        })
    },

    // --- AI PROVIDER ORCHESTRATION ---

    getProvidersStatus: async () => nexusApi._fetch(`${API_BASE}/ai/providers/status`),
    getProvidersConfig: async () => nexusApi._fetch(`${API_BASE}/ai/providers/config`),
    
    updateProvidersConfig: async (payload: Record<string, unknown>) => nexusApi._fetch(`${API_BASE}/ai/providers/config`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    testProvider: async (provider: string = "auto", operation: "ai" | "tts" = "ai") => nexusApi._fetch(`${API_BASE}/ai/providers/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, operation }),
    }),

    testProviderByOperation: async (provider: string = "auto", operation: "ai" | "tts" = "ai") => 
        nexusApi.testProvider(provider, operation),

    getProvidersQuota: async () => nexusApi._fetch(`${API_BASE}/ai/providers/quota`),
    getProvidersAnalytics: async (limit: number = 200) => nexusApi._fetch(`${API_BASE}/ai/providers/analytics?limit=${limit}`),

    // --- SYSTEM STORAGE & COOKIES ---

    loadCookies: async (browser: string = "chrome") => nexusApi._fetch(`${API_BASE}/cookies/load`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ browser }),
    }),

    getStorageStats: async () => nexusApi._fetch(`${API_BASE}/storage/stats`),
    
    cleanupStoragePreview: async (payload: any) => nexusApi._fetch(`${API_BASE}/storage/cleanup/preview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    cleanupStorage: async (payload: any) => nexusApi._fetch(`${API_BASE}/storage/cleanup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    previewBgmFolder: async () => nexusApi._fetch(`${API_BASE}/config/bgm/preview`),
    setBgmFolder: async (folder: string) => nexusApi._fetch(`${API_BASE}/config/bgm/folder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
    }),

    getCurrentLogPath: async () => nexusApi._fetch(`${API_BASE}/logs/path`),
    getCurrentLogTail: async (lines: number = 50) => nexusApi._fetch(`${API_BASE}/logs/current?lines=${encodeURIComponent(String(lines))}`),
    getLogSessions: async (limit: number = 20) => nexusApi._fetch(`${API_BASE}/logs/sessions?limit=${encodeURIComponent(String(limit))}`),

    // --- SYSTEM FILE BRIDGE ---

    openFolder: async (path: string = "") => nexusApi._fetch(`${API_BASE}/open-folder`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ path }) 
    }),

    selectFolder: async (start_dir: string = "") => nexusApi._fetch(`${API_BASE}/select-folder`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ start_dir }) 
    }),

    selectFile: async (start_dir: string = "") => nexusApi._fetch(`${API_BASE}/select-file`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ start_dir }) 
    }),

    openFile: async (file_path: string) => nexusApi._fetch(`${API_BASE}/open-file`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ file_path }) 
    }),

    // --- OPTIMIZATION & DIAGNOSTICS ---

    getStats: async (): Promise<SystemStats> => nexusApi._fetch(`${API_BASE}/stats`),
    getSystemStatus: async (): Promise<IntegratedSystemStatus> => nexusApi._fetch(`${API_BASE}/system/status`),
    getSystemSummary: async (): Promise<any> => nexusApi._fetch(`${API_BASE}/system/stats`),
    getProcessSnapshot: async (): Promise<ProcessFlowSnapshot> => nexusApi._fetch(`${API_BASE}/system/process-snapshot`),
    getUiRecommendation: async (userId: string): Promise<UiRecommendation> => nexusApi._fetch(`${API_BASE}/system/ui/recommendation?user_id=${encodeURIComponent(userId)}`),
    getCommunitySyncStatus: async (): Promise<CommunitySyncStatus> => nexusApi._fetch(`${API_BASE}/system/community/sync-status`),
    submitSystemFeedback: async (feedback: { rating: number; category: string; message?: string }) => nexusApi._fetch(`${API_BASE}/system/feedback/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedback),
    }),
    getOptimizationStatus: async (): Promise<OptimizationStatus> => nexusApi._fetch(`${API_BASE}/optimization/status`),
    getLatestTaskDiagnostics: async () => nexusApi._fetch(`${API_BASE}/tasks/latest/diagnostics`),
    getLatencyMetrics: async () => nexusApi._fetch(`${API_BASE}/metrics/latency`),
    getLatestReleaseReadinessJson: async () => nexusApi._fetch(`${API_BASE}/release/readiness/latest-json`),
    getReleaseReadinessSummary: async () => nexusApi._fetch(`${API_BASE}/release/readiness/summary`),
    runReleaseReadiness: async () => nexusApi._fetch(`${API_BASE}/release/readiness/run`, { method: "POST" }),
    
    updateOptimizationPending: async (payload: any) => nexusApi._fetch(`${API_BASE}/optimization/pending`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    applyOptimization: async () => nexusApi._fetch(`${API_BASE}/optimization/apply`, { method: "POST" }),
    resetOptimizationPending: async () => nexusApi._fetch(`${API_BASE}/optimization/reset`, { method: "POST" }),

    getAiRepairSuggestions: async () => nexusApi._fetch(`${API_BASE}/ai/repair/suggestions`),
    applyAiRepairSuggestion: async (id: string) => nexusApi._fetch(`${API_BASE}/ai/repair/apply`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ id }) 
    }),
    applyAllAiRepairs: async () => nexusApi._fetch(`${API_BASE}/ai/repair/apply-all`, { method: "POST" }),

    // --- CONFIGURATION ---

    getConfig: async () => nexusApi._fetch(`${API_BASE}/config`),
    
    updateConfig: async (config: any) => {
        configBuffer = { ...configBuffer, ...(config || {}) }
        if (configTimer) clearTimeout(configTimer)
        
        return new Promise((resolve, reject) => {
            configWaiters.push({ resolve, reject })
            configTimer = setTimeout(async () => {
                const payload = { ...configBuffer }
                const currentWaiters = [...configWaiters]
                configBuffer = {}
                configWaiters = []
                configTimer = null
                try {
                    const res = await nexusApi._fetch(`${API_BASE}/config`, { 
                        method: "POST", 
                        headers: { "Content-Type": "application/json" }, 
                        body: JSON.stringify(payload) 
                    })
                    currentWaiters.forEach(w => w.resolve(res))
                } catch (e) {
                    currentWaiters.forEach(w => w.reject(e))
                }
            }, CONFIG_DEBOUNCE_MS)
        })
    },

    resetConfig: async () => nexusApi._fetch(`${API_BASE}/config/reset`, { method: "POST" }),

    getHubAssets: async () => nexusApi._fetch(`${API_BASE}/hub/assets`),
    getHubPresets: async () => nexusApi._fetch(`${API_BASE}/hub/presets`),
    getHubRuns: async (limit: number = 30) => nexusApi._fetch(`${API_BASE}/hub/runs?limit=${encodeURIComponent(String(limit))}`),
    clearHubRuns: async () => nexusApi._fetch(`${API_BASE}/hub/runs/clear`, { method: "POST" }),
    saveHubPreset: async (payload: Record<string, unknown>) => nexusApi._fetch(`${API_BASE}/hub/presets/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),
    applyHubPreset: async (name: string) => nexusApi._fetch(`${API_BASE}/hub/presets/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
    }),
    exportHubProject: async () => nexusApi._fetch(`${API_BASE}/hub/project/export`),
    importHubProject: async (payload: Record<string, unknown>) => nexusApi._fetch(`${API_BASE}/hub/project/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }),

    // --- HISTORY SYSTEM ---

    getHistory: async () => nexusApi._fetch(`${API_BASE}/history`),
    deleteHistoryItem: async (id: number) => nexusApi._fetch(`${API_BASE}/history/${id}`, { method: "DELETE" }),
    clearHistory: async () => nexusApi._fetch(`${API_BASE}/history`, { method: "DELETE" }),

    // --- WEBSOCKETS ---

    getWsUrl: () => {
        if (typeof window === "undefined") return ""
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:"
        const params = new URLSearchParams()
        const token = nexusApi._getApiToken()
        const userEmail = nexusApi._getUserEmail()
        if (token) params.set("token", token)
        if (userEmail) params.set("user_email", userEmail)
        return `${protocol}//${window.location.hostname}:8080/ws/progress?${params.toString()}`
    },

    getDubbingWsUrl: (jobId: string) => {
        if (typeof window === "undefined") return ""
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:"
        const params = new URLSearchParams()
        if (nexusApi._getApiToken()) params.set("token", nexusApi._getApiToken())
        return `${protocol}//${window.location.hostname}:8080/ws/dubbing/${encodeURIComponent(jobId)}?${params.toString()}`
    },

    previewTts: async (payload: Record<string, unknown>) => {
        const response = await nexusApi._fetch(directBackendUrl(`/ai/tts/preview`), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        })
        if (response instanceof Response) {
            return response.blob()
        }
        throw new Error("TTS preview did not return audio content")
    },

    localProcess: async (payload: {
        file_path: string
        target_lang: string
        source_lang?: string
        mode?: "dub" | "subtitle"
        voice?: string
        translate?: boolean
        preserve_background?: boolean
        lip_sync?: boolean
        subtitle_path?: string
        strict_tts_engine?: boolean
        require_timeline_match?: boolean
        allow_tts_fallback?: boolean
        cleanup_policy?: string
        min_loudness_db?: number
        playback_compatibility_mode?: boolean
        speech_coverage_guard?: boolean
        leading_silence_max_sec?: number
        target_lufs?: number
        bgm_mode?: string
        sync_mode?: boolean
        tts_preferred_engine?: string
    }) => {
        return nexusApi._fetch(`${API_BASE}/ai/local/process`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
    }
}
