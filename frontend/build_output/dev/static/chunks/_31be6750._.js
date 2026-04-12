(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/api.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
 */ __turbopack_context__.s([
    "API_BASE",
    ()=>API_BASE,
    "nexusApi",
    ()=>nexusApi
]);
const API_BASE = "/api" // Proxied by next.config.mjs to internal backend :8080
;
const directBackendUrl = (path)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return `${window.location.protocol}//${window.location.hostname}:8080${path}`;
};
// --- Buffers & Caches ---
let configBuffer = {};
let configTimer = null;
let configWaiters = [];
const CONFIG_DEBOUNCE_MS = 250;
let ollamaCache = null;
const OLLAMA_CACHE_MS = 5000;
const nexusApi = {
    // --- AUTHENTICATION & SESSION MANAGEMENT ---
    _getApiToken: ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return String(window.localStorage.getItem("nexus_api_token") || window.__NEXUS_API_TOKEN__ || "").trim();
    },
    _getUserEmail: ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return String(window.localStorage.getItem("nexus_user_email") || "").trim().toLowerCase();
    },
    _getAccessToken: ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return String(window.localStorage.getItem("nexus_access_token") || "").trim();
    },
    login: async (email)=>nexusApi._fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email
            })
        }),
    loginWithGoogle: async (idToken)=>nexusApi._fetch(`${API_BASE}/auth/google/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id_token: idToken
            })
        }),
    getGoogleAuthConfig: async ()=>nexusApi._fetch(`${API_BASE}/auth/google/config`),
    refreshSession: async (refreshToken)=>nexusApi._fetch(`${API_BASE}/auth/refresh`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                refresh_token: refreshToken
            })
        }),
    logout: async (refreshToken)=>nexusApi._fetch(`${API_BASE}/auth/logout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                refresh_token: refreshToken || ""
            })
        }),
    listSessions: async ()=>nexusApi._fetch(`${API_BASE}/auth/sessions`),
    revokeSession: async (sid)=>nexusApi._fetch(`${API_BASE}/auth/sessions/${encodeURIComponent(sid)}/revoke`, {
            method: "POST"
        }),
    getPlans: async ()=>nexusApi._fetch(`${API_BASE}/auth/plans`),
    getProfile: async (email)=>nexusApi._fetch(`${API_BASE}/auth/profile?email=${encodeURIComponent(email)}`),
    updateProfile: async (email, profileName)=>nexusApi._fetch(`${API_BASE}/auth/profile`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                profile_name: profileName
            })
        }),
    confirmPayment: async (payload)=>nexusApi._fetch(`${API_BASE}/auth/payment/confirm`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    // --- CORE FETCH WRAPPER (GHOST OVERLAY) ---
    _fetch: async (url, init)=>{
        const headers = new Headers(init?.headers || {});
        const accessToken = nexusApi._getAccessToken();
        if (accessToken) {
            headers.set("Authorization", `Bearer ${accessToken}`);
        }
        const token = nexusApi._getApiToken();
        if (token) {
            headers.set("x-nexus-token", token);
        }
        const method = String(init?.method || "GET").toUpperCase();
        const retries = method === "GET" ? 1 : 0;
        let timeoutMs = method === "GET" ? 15000 : 35000;
        // Extended timeouts for heavy AI or Sniffer tasks
        if (url.includes("/ai/performer/discover")) timeoutMs = 240000;
        if (url.includes("/ai/performer/find-best-copy")) timeoutMs = 180000;
        if (url.includes("/ai/tts/preview")) timeoutMs = 120000;
        if (url.includes("/ai/process-learning/")) timeoutMs = 240000;
        const runFetch = async ()=>{
            const ctrl = new AbortController();
            const t = setTimeout(()=>ctrl.abort(`Nexus Persistence Threshold Reached: ${timeoutMs}ms`), timeoutMs);
            try {
                return await fetch(url, {
                    ...init,
                    headers,
                    signal: ctrl.signal
                });
            } finally{
                clearTimeout(t);
            }
        };
        let resp = null;
        let lastError = null;
        for(let attempt = 0; attempt <= retries; attempt += 1){
            try {
                resp = await runFetch();
                break;
            } catch (err) {
                lastError = err;
                if (attempt >= retries) throw err;
                await new Promise((r)=>setTimeout(r, 400 * (attempt + 1)));
            }
        }
        if (!resp) throw lastError || new Error(`Neural connection failure at ${url}`);
        // Handle stream responses (Blobs)
        const contentType = resp.headers.get("content-type") || "";
        if (contentType.includes("audio/") || contentType.includes("video/") || contentType.includes("application/octet-stream")) {
            return resp;
        }
        const text = await resp.text();
        if (!resp.ok) {
            throw new Error(`API Ghost Failure ${resp.status}: ${text.slice(0, 150)}`);
        }
        try {
            return JSON.parse(text);
        } catch (e) {
            return text;
        }
    },
    // --- TASK CONTROL & PIPELINES ---
    startDownload: async (data)=>nexusApi._fetch(`${API_BASE}/download`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }),
    startBatchDownload: async (data)=>nexusApi._fetch(`${API_BASE}/download/batch`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }),
    universalDownload: async (url, taskId)=>nexusApi._fetch(`${API_BASE}/download/universal`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                url,
                task_id: taskId
            })
        }),
    getTasks: async ()=>nexusApi._fetch(`${API_BASE}/tasks`),
    getTask: async (id)=>nexusApi._fetch(`${API_BASE}/tasks/${id}`),
    pauseTask: async (id)=>nexusApi._fetch(`${API_BASE}/tasks/${id}/pause`, {
            method: "POST"
        }),
    resumeTask: async (id)=>nexusApi._fetch(`${API_BASE}/tasks/${id}/resume`, {
            method: "POST"
        }),
    cancelTask: async (id)=>nexusApi._fetch(`${API_BASE}/tasks/${id}`, {
            method: "DELETE"
        }),
    getLipSyncStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/lipsync/status`),
    checkSitePolicy: async (url)=>nexusApi._fetch(`${API_BASE}/site-policy/check?url=${encodeURIComponent(url)}`),
    // --- VIDEO EDITOR OPS ---
    trimVideo: async (payload)=>nexusApi._fetch(`${API_BASE}/video/trim`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    mergeVideos: async (payload)=>nexusApi._fetch(`${API_BASE}/video/merge`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    // --- AI BRAIN & ENGINES ---
    getVoices: async (engine)=>{
        const query = engine ? `?engine=${encodeURIComponent(engine)}` : "";
        return nexusApi._fetch(`${API_BASE}/ai/voices${query}`);
    },
    getVoicesList: async (engine)=>{
        const query = engine ? `?engine=${encodeURIComponent(engine)}` : "";
        const res = await nexusApi._fetch(`${API_BASE}/ai/voices${query}`);
        if (Array.isArray(res?.voices)) return res.voices;
        if (Array.isArray(res?.profiles)) {
            return res.profiles.map((p)=>({
                    id: String(p?.id || ""),
                    name: String(p?.name || p?.id || "voice")
                }));
        }
        return [];
    },
    uploadVoiceProfile: async (payload)=>{
        const formData = new FormData();
        formData.append("engine", payload.engine);
        formData.append("profile_name", payload.profile_name);
        formData.append("language", payload.language);
        formData.append("sample", payload.file);
        if (payload.style !== undefined) formData.append("style", String(payload.style));
        if (payload.energy !== undefined) formData.append("energy", String(payload.energy));
        if (payload.warmth !== undefined) formData.append("warmth", String(payload.warmth));
        if (payload.pace !== undefined) formData.append("pace", String(payload.pace));
        if (payload.pitch !== undefined) formData.append("pitch", String(payload.pitch));
        if (payload.expressiveness !== undefined) formData.append("expressiveness", String(payload.expressiveness));
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes));
        return nexusApi._fetch(`${API_BASE}/ai/voice-profiles/upload`, {
            method: "POST",
            body: formData
        });
    },
    analyzeProcessLearningVideo: async (payload)=>{
        const formData = new FormData();
        formData.append("video", payload.file);
        if (payload.source_url !== undefined) formData.append("source_url", String(payload.source_url));
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes));
        if (payload.preferred_model !== undefined) formData.append("preferred_model", String(payload.preferred_model));
        return nexusApi._fetch(`${API_BASE}/ai/process-learning/analyze-video`, {
            method: "POST",
            body: formData
        });
    },
    analyzeProcessLearningVideos: async (payload)=>{
        const formData = new FormData();
        payload.files.forEach((file, index)=>{
            formData.append("videos", file);
        });
        if (payload.source_url !== undefined) formData.append("source_url", String(payload.source_url));
        if (payload.notes !== undefined) formData.append("notes", String(payload.notes));
        if (payload.preferred_model !== undefined) formData.append("preferred_model", String(payload.preferred_model));
        return nexusApi._fetch(`${API_BASE}/ai/process-learning/analyze-videos`, {
            method: "POST",
            body: formData
        });
    },
    listProcessLearningWorkflows: async (limit = 20)=>nexusApi._fetch(`${API_BASE}/ai/process-learning/workflows?limit=${encodeURIComponent(String(limit))}`),
    getProcessLearningWorkflow: async (workflowId)=>nexusApi._fetch(`${API_BASE}/ai/process-learning/workflows/${encodeURIComponent(workflowId)}`),
    listVoiceProfiles: async (engine)=>nexusApi._fetch(`${API_BASE}/ai/voice-profiles?engine=${encodeURIComponent(engine)}`),
    selectVoiceProfile: async (engine, profilePath)=>nexusApi._fetch(`${API_BASE}/ai/voice-profiles/select`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                engine,
                profile_path: profilePath
            })
        }),
    deleteVoiceProfile: async (engine, profilePath)=>nexusApi._fetch(`${API_BASE}/ai/voice-profiles?engine=${encodeURIComponent(engine)}&profile_path=${encodeURIComponent(profilePath)}`, {
            method: "DELETE"
        }),
    listDubbingCheckpoints: async ()=>nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints`),
    deleteDubbingCheckpoint: async (jobId)=>nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints/${encodeURIComponent(jobId)}`, {
            method: "DELETE"
        }),
    resumeDubbingCheckpoint: async (jobId)=>nexusApi._fetch(`${API_BASE}/ai/dubbing/checkpoints/${encodeURIComponent(jobId)}/resume`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({})
        }),
    getOllamaStatus: async ()=>{
        const now = Date.now();
        if (ollamaCache && now - ollamaCache.ts <= OLLAMA_CACHE_MS) return ollamaCache.data;
        const data = await nexusApi._fetch(`${API_BASE}/ai/ollama/status`);
        ollamaCache = {
            ts: now,
            data
        };
        return data;
    },
    getWhisperStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/whisper/status`),
    getWhisperModels: async ()=>nexusApi._fetch(`${API_BASE}/ai/whisper/models`),
    getWhisperLanguages: async ()=>nexusApi._fetch(`${API_BASE}/ai/whisper/languages`),
    getTtsStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/tts/status`),
    getTtsAdvancedStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/tts/advanced-status`),
    getDubbingLanguages: async ()=>nexusApi._fetch(`${API_BASE}/ai/dubbing/languages`),
    getEmotionalProfiles: async ()=>nexusApi._fetch(`${API_BASE}/ai/dubbing/emotional-profiles`),
    getAiBrainStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/brain/status`),
    ttsPreview: async (engine, voice, text, options)=>{
        const payload = {
            tts_engine: engine,
            voice: voice,
            text: text,
            format: "json",
            strict_tts_engine: options?.strict_tts_engine,
            allow_tts_fallback: options?.allow_tts_fallback
        };
        return nexusApi._fetch(directBackendUrl(`/ai/tts/preview?format=json`), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
    },
    // --- AI PROVIDER ORCHESTRATION ---
    getProvidersStatus: async ()=>nexusApi._fetch(`${API_BASE}/ai/providers/status`),
    getProvidersConfig: async ()=>nexusApi._fetch(`${API_BASE}/ai/providers/config`),
    updateProvidersConfig: async (payload)=>nexusApi._fetch(`${API_BASE}/ai/providers/config`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    testProvider: async (provider = "auto", operation = "ai")=>nexusApi._fetch(`${API_BASE}/ai/providers/test`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                provider,
                operation
            })
        }),
    testProviderByOperation: async (provider = "auto", operation = "ai")=>nexusApi.testProvider(provider, operation),
    getProvidersQuota: async ()=>nexusApi._fetch(`${API_BASE}/ai/providers/quota`),
    getProvidersAnalytics: async (limit = 200)=>nexusApi._fetch(`${API_BASE}/ai/providers/analytics?limit=${limit}`),
    // --- SYSTEM STORAGE & COOKIES ---
    loadCookies: async (browser = "chrome")=>nexusApi._fetch(`${API_BASE}/cookies/load`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                browser
            })
        }),
    getStorageStats: async ()=>nexusApi._fetch(`${API_BASE}/storage/stats`),
    cleanupStoragePreview: async (payload)=>nexusApi._fetch(`${API_BASE}/storage/cleanup/preview`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    cleanupStorage: async (payload)=>nexusApi._fetch(`${API_BASE}/storage/cleanup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    previewBgmFolder: async ()=>nexusApi._fetch(`${API_BASE}/config/bgm/preview`),
    setBgmFolder: async (folder)=>nexusApi._fetch(`${API_BASE}/config/bgm/folder`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                folder
            })
        }),
    getCurrentLogPath: async ()=>nexusApi._fetch(`${API_BASE}/logs/path`),
    getCurrentLogTail: async (lines = 50)=>nexusApi._fetch(`${API_BASE}/logs/current?lines=${encodeURIComponent(String(lines))}`),
    getLogSessions: async (limit = 20)=>nexusApi._fetch(`${API_BASE}/logs/sessions?limit=${encodeURIComponent(String(limit))}`),
    // --- SYSTEM FILE BRIDGE ---
    openFolder: async (path = "")=>nexusApi._fetch(`${API_BASE}/open-folder`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                path
            })
        }),
    selectFolder: async (start_dir = "")=>nexusApi._fetch(`${API_BASE}/select-folder`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                start_dir
            })
        }),
    selectFile: async (start_dir = "")=>nexusApi._fetch(`${API_BASE}/select-file`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                start_dir
            })
        }),
    openFile: async (file_path)=>nexusApi._fetch(`${API_BASE}/open-file`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                file_path
            })
        }),
    // --- OPTIMIZATION & DIAGNOSTICS ---
    getStats: async ()=>nexusApi._fetch(`${API_BASE}/stats`),
    getSystemStatus: async ()=>nexusApi._fetch(`${API_BASE}/system/status`),
    getSystemSummary: async ()=>nexusApi._fetch(`${API_BASE}/system/stats`),
    getUiRecommendation: async (userId)=>nexusApi._fetch(`${API_BASE}/system/ui/recommendation?user_id=${encodeURIComponent(userId)}`),
    getCommunitySyncStatus: async ()=>nexusApi._fetch(`${API_BASE}/system/community/sync-status`),
    submitSystemFeedback: async (feedback)=>nexusApi._fetch(`${API_BASE}/system/feedback/submit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedback)
        }),
    getOptimizationStatus: async ()=>nexusApi._fetch(`${API_BASE}/optimization/status`),
    getLatestTaskDiagnostics: async ()=>nexusApi._fetch(`${API_BASE}/tasks/latest/diagnostics`),
    getLatestReleaseReadinessJson: async ()=>nexusApi._fetch(`${API_BASE}/release/readiness/latest-json`),
    getReleaseReadinessSummary: async ()=>nexusApi._fetch(`${API_BASE}/release/readiness/summary`),
    runReleaseReadiness: async ()=>nexusApi._fetch(`${API_BASE}/release/readiness/run`, {
            method: "POST"
        }),
    updateOptimizationPending: async (payload)=>nexusApi._fetch(`${API_BASE}/optimization/pending`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    applyOptimization: async ()=>nexusApi._fetch(`${API_BASE}/optimization/apply`, {
            method: "POST"
        }),
    resetOptimizationPending: async ()=>nexusApi._fetch(`${API_BASE}/optimization/reset`, {
            method: "POST"
        }),
    getAiRepairSuggestions: async ()=>nexusApi._fetch(`${API_BASE}/ai/repair/suggestions`),
    applyAiRepairSuggestion: async (id)=>nexusApi._fetch(`${API_BASE}/ai/repair/apply`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id
            })
        }),
    applyAllAiRepairs: async ()=>nexusApi._fetch(`${API_BASE}/ai/repair/apply-all`, {
            method: "POST"
        }),
    // --- CONFIGURATION ---
    getConfig: async ()=>nexusApi._fetch(`${API_BASE}/config`),
    updateConfig: async (config)=>{
        configBuffer = {
            ...configBuffer,
            ...config || {}
        };
        if (configTimer) clearTimeout(configTimer);
        return new Promise((resolve, reject)=>{
            configWaiters.push({
                resolve,
                reject
            });
            configTimer = setTimeout(async ()=>{
                const payload = {
                    ...configBuffer
                };
                const currentWaiters = [
                    ...configWaiters
                ];
                configBuffer = {};
                configWaiters = [];
                configTimer = null;
                try {
                    const res = await nexusApi._fetch(`${API_BASE}/config`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(payload)
                    });
                    currentWaiters.forEach((w)=>w.resolve(res));
                } catch (e) {
                    currentWaiters.forEach((w)=>w.reject(e));
                }
            }, CONFIG_DEBOUNCE_MS);
        });
    },
    resetConfig: async ()=>nexusApi._fetch(`${API_BASE}/config/reset`, {
            method: "POST"
        }),
    getHubAssets: async ()=>nexusApi._fetch(`${API_BASE}/hub/assets`),
    getHubPresets: async ()=>nexusApi._fetch(`${API_BASE}/hub/presets`),
    getHubRuns: async (limit = 30)=>nexusApi._fetch(`${API_BASE}/hub/runs?limit=${encodeURIComponent(String(limit))}`),
    clearHubRuns: async ()=>nexusApi._fetch(`${API_BASE}/hub/runs/clear`, {
            method: "POST"
        }),
    saveHubPreset: async (payload)=>nexusApi._fetch(`${API_BASE}/hub/presets/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    applyHubPreset: async (name)=>nexusApi._fetch(`${API_BASE}/hub/presets/apply`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name
            })
        }),
    exportHubProject: async ()=>nexusApi._fetch(`${API_BASE}/hub/project/export`),
    importHubProject: async (payload)=>nexusApi._fetch(`${API_BASE}/hub/project/import`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }),
    // --- HISTORY SYSTEM ---
    getHistory: async ()=>nexusApi._fetch(`${API_BASE}/history`),
    deleteHistoryItem: async (id)=>nexusApi._fetch(`${API_BASE}/history/${id}`, {
            method: "DELETE"
        }),
    clearHistory: async ()=>nexusApi._fetch(`${API_BASE}/history`, {
            method: "DELETE"
        }),
    // --- WEBSOCKETS ---
    getWsUrl: ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const params = new URLSearchParams();
        const token = nexusApi._getApiToken();
        const userEmail = nexusApi._getUserEmail();
        if (token) params.set("token", token);
        if (userEmail) params.set("user_email", userEmail);
        return `${protocol}//${window.location.hostname}:8080/ws/progress?${params.toString()}`;
    },
    getDubbingWsUrl: (jobId)=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const params = new URLSearchParams();
        if (nexusApi._getApiToken()) params.set("token", nexusApi._getApiToken());
        return `${protocol}//${window.location.hostname}:8080/ws/dubbing/${encodeURIComponent(jobId)}?${params.toString()}`;
    },
    previewTts: async (payload)=>{
        const response = await nexusApi._fetch(directBackendUrl(`/ai/tts/preview`), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        if (response instanceof Response) {
            return response.blob();
        }
        throw new Error("TTS preview did not return audio content");
    },
    localProcess: async (payload)=>{
        return nexusApi._fetch(`${API_BASE}/ai/local/process`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/use-nexus.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useNexus",
    ()=>useNexus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useNexus() {
    _s();
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [systemStatus, setSystemStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [systemSummary, setSystemSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uiRecommendation, setUiRecommendation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [communitySyncStatus, setCommunitySyncStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isConnected, setIsConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [logs, setLogs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [logsPaused, setLogsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Advanced Phase 7+ states
    const [predictions, setPredictions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [telemetry, setTelemetry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [autonomousStatus, setAutonomousStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [neuralStatus, setNeuralStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [federatedPeers, setFederatedPeers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sourceBenchmarks, setSourceBenchmarks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [securityStatus, setSecurityStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [energyMetrics, setEnergyMetrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [anomalies, setAnomalies] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const logsPausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const speedSampleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const pendingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        logEvents: [],
        taskUpdates: []
    });
    const dubbingSocketsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const dubbingRetryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const closedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const coalesceTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[coalesceTasks]": (list)=>{
            const deduped = new Map();
            for (const task of list){
                const rawId = String(task?.id || task?.task_id || "").trim();
                if (!rawId) {
                    continue;
                }
                const prev = deduped.get(rawId);
                if (!prev) {
                    deduped.set(rawId, {
                        ...task,
                        id: rawId
                    });
                    continue;
                }
                const prevTs = Date.parse(String(prev?.updated_at || prev?.created_at || "")) || 0;
                const nextTs = Date.parse(String(task?.updated_at || task?.created_at || "")) || 0;
                deduped.set(rawId, nextTs >= prevTs ? {
                    ...prev,
                    ...task,
                    id: rawId
                } : {
                    ...task,
                    ...prev,
                    id: rawId
                });
            }
            return Array.from(deduped.values());
        }
    }["useNexus.useCallback[coalesceTasks]"], []);
    const applyDerivedTaskMetrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[applyDerivedTaskMetrics]": (list)=>{
            const normalized = coalesceTasks(list);
            const now = Date.now();
            const samples = speedSampleRef.current;
            const ids = new Set();
            const next = normalized.map({
                "useNexus.useCallback[applyDerivedTaskMetrics].next": (task)=>{
                    ids.add(task.id);
                    if (typeof task.downloaded_bytes === "number") {
                        const prev = samples[task.id];
                        if (prev && now > prev.ts) {
                            const deltaBytes = task.downloaded_bytes - prev.bytes;
                            const deltaMs = now - prev.ts;
                            if (deltaBytes >= 0 && deltaMs >= 350) {
                                const mbps = deltaBytes / (deltaMs / 1000) / (1024 * 1024);
                                if (!Number.isFinite(task.speed_value) || (task.speed_value ?? 0) <= 0) {
                                    task = {
                                        ...task,
                                        speed_value: mbps
                                    };
                                }
                                if (!task.speed || task.speed === "0 MB/s" || task.speed === "Processing") {
                                    task = {
                                        ...task,
                                        speed: `${mbps.toFixed(2)} MB/s`
                                    };
                                }
                            }
                        }
                        samples[task.id] = {
                            bytes: task.downloaded_bytes ?? 0,
                            ts: now
                        };
                    }
                    return task;
                }
            }["useNexus.useCallback[applyDerivedTaskMetrics].next"]);
            for (const key of Object.keys(samples)){
                if (!ids.has(key)) delete samples[key];
            }
            return next;
        }
    }["useNexus.useCallback[applyDerivedTaskMetrics]"], [
        coalesceTasks
    ]);
    // Fetch initial state
    const refreshState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[refreshState]": async ()=>{
            try {
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getTasks();
                const combined = [
                    ...data.active || []
                ];
                setTasks(applyDerivedTaskMetrics(combined));
                const s = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getStats();
                setStats(s);
                try {
                    const status = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getSystemStatus();
                    setSystemStatus(status);
                } catch (err) {
                    console.warn("Failed to fetch integrated system status:", err);
                }
                try {
                    const summary = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getSystemSummary();
                    setSystemSummary(summary);
                } catch (err) {
                    console.warn("Failed to fetch integrated system summary:", err);
                }
                try {
                    const syncStatus = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getCommunitySyncStatus();
                    setCommunitySyncStatus(syncStatus);
                } catch (err) {
                    console.warn("Failed to fetch community sync status:", err);
                }
            } catch (err) {
                console.warn("Failed to fetch Nexus state:", err);
            }
        }
    }["useNexus.useCallback[refreshState]"], [
        applyDerivedTaskMetrics
    ]);
    const refreshSystemStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[refreshSystemStatus]": async ()=>{
            try {
                const status = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getSystemStatus();
                setSystemStatus(status);
            } catch (err) {
                console.warn("Failed to refresh system status:", err);
            }
            try {
                const summary = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getSystemSummary();
                setSystemSummary(summary);
            } catch (err) {
                console.warn("Failed to refresh system summary:", err);
            }
            try {
                const syncStatus = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getCommunitySyncStatus();
                setCommunitySyncStatus(syncStatus);
            } catch (err) {
                console.warn("Failed to refresh community sync status:", err);
            }
        }
    }["useNexus.useCallback[refreshSystemStatus]"], []);
    const requestUiRecommendation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[requestUiRecommendation]": async (userId = "guest")=>{
            try {
                const recommendation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getUiRecommendation(userId);
                setUiRecommendation(recommendation);
                return recommendation;
            } catch (err) {
                console.warn("Failed to request UI recommendation:", err);
                return null;
            }
        }
    }["useNexus.useCallback[requestUiRecommendation]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useNexus.useEffect": ()=>{
            closedRef.current = false;
            logsPausedRef.current = logsPaused;
        }
    }["useNexus.useEffect"], [
        logsPaused
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useNexus.useEffect": ()=>{
            refreshState();
            const statsInterval = setInterval({
                "useNexus.useEffect.statsInterval": async ()=>{
                    if (typeof document !== "undefined" && document.hidden) {
                        return;
                    }
                    try {
                        const s = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getStats();
                        setStats(s);
                    } catch  {}
                }
            }["useNexus.useEffect.statsInterval"], 5000);
            // WebSocket Setup
            let socket = null;
            let reconnectTimer = null;
            let intentionalClose = false;
            let reconnectAttempt = 0;
            const scheduleFlush = {
                "useNexus.useEffect.scheduleFlush": ()=>{
                    if (rafRef.current) return;
                    rafRef.current = window.requestAnimationFrame({
                        "useNexus.useEffect.scheduleFlush": ()=>{
                            rafRef.current = null;
                            const pending = pendingRef.current;
                            pendingRef.current = {
                                logEvents: [],
                                taskUpdates: []
                            };
                            if (pending.logEvents.length) {
                                setLogs({
                                    "useNexus.useEffect.scheduleFlush": (prev)=>{
                                        let next = prev;
                                        for (const incoming of pending.logEvents){
                                            const head = next[0];
                                            const isDuplicate = !!head && head.msg === incoming.msg && head.level === incoming.level && head.stage === incoming.stage;
                                            if (!isDuplicate) {
                                                next = [
                                                    incoming,
                                                    ...next
                                                ];
                                            }
                                        }
                                        return next.slice(0, 200);
                                    }
                                }["useNexus.useEffect.scheduleFlush"]);
                            }
                            if (pending.systemMetrics) {
                                const data = pending.systemMetrics;
                                setStats({
                                    "useNexus.useEffect.scheduleFlush": (prev)=>{
                                        if (!prev) {
                                            return prev;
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
                                            power_mode: data.power_mode ?? prev.power_mode
                                        };
                                    }
                                }["useNexus.useEffect.scheduleFlush"]);
                            }
                            if (pending.taskUpdates.length) {
                                setTasks({
                                    "useNexus.useEffect.scheduleFlush": (prev)=>{
                                        let next = [
                                            ...prev
                                        ];
                                        for (const data of pending.taskUpdates){
                                            if (data.deleted) {
                                                next = next.filter({
                                                    "useNexus.useEffect.scheduleFlush": (t)=>t.id !== data.id
                                                }["useNexus.useEffect.scheduleFlush"]);
                                                continue;
                                            }
                                            const index = next.findIndex({
                                                "useNexus.useEffect.scheduleFlush.index": (t)=>{
                                                    if (data.id && t.id === data.id) return true;
                                                    if (!data.id && data.dubbing_job_id && t.dubbing_job_id === data.dubbing_job_id) return true;
                                                    return false;
                                                }
                                            }["useNexus.useEffect.scheduleFlush.index"]);
                                            if (index > -1) {
                                                next[index] = {
                                                    ...next[index],
                                                    ...data
                                                };
                                            } else if (data.id) {
                                                next = [
                                                    data,
                                                    ...next
                                                ];
                                            }
                                        }
                                        return applyDerivedTaskMetrics(next);
                                    }
                                }["useNexus.useEffect.scheduleFlush"]);
                            }
                        }
                    }["useNexus.useEffect.scheduleFlush"]);
                }
            }["useNexus.useEffect.scheduleFlush"];
            const pushDubbingEvent = {
                "useNexus.useEffect.pushDubbingEvent": (evt)=>{
                    if (!evt?.job_id) return;
                    pendingRef.current.taskUpdates.push({
                        id: undefined,
                        dubbing_job_id: evt.job_id,
                        dubbing_stage: evt.stage,
                        dubbing_stage_pct: Math.round((evt.progress_pct || 0) * 10) / 10,
                        dubbing_eta_seconds: Number(evt.eta_seconds || 0),
                        dubbing_message: String(evt.message || "")
                    });
                    scheduleFlush();
                }
            }["useNexus.useEffect.pushDubbingEvent"];
            const connectDubbingStream = {
                "useNexus.useEffect.connectDubbingStream": (jobId)=>{
                    if (!jobId || closedRef.current) return;
                    if (dubbingSocketsRef.current[jobId]) return;
                    const ws = new WebSocket(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getDubbingWsUrl(jobId));
                    dubbingSocketsRef.current[jobId] = ws;
                    ws.onmessage = ({
                        "useNexus.useEffect.connectDubbingStream": (event)=>{
                            try {
                                const data = JSON.parse(event.data);
                                if (data?.type === "dubbing_event") {
                                    pushDubbingEvent(data);
                                }
                            } catch  {
                                return;
                            }
                        }
                    })["useNexus.useEffect.connectDubbingStream"];
                    ws.onclose = ({
                        "useNexus.useEffect.connectDubbingStream": ()=>{
                            delete dubbingSocketsRef.current[jobId];
                            if (closedRef.current) return;
                            const attempt = (dubbingRetryRef.current[jobId] || 0) + 1;
                            dubbingRetryRef.current[jobId] = attempt;
                            const wait = Math.min(12000, 1000 * Math.pow(1.7, attempt)) + Math.floor(Math.random() * 250);
                            window.setTimeout({
                                "useNexus.useEffect.connectDubbingStream": ()=>connectDubbingStream(jobId)
                            }["useNexus.useEffect.connectDubbingStream"], wait);
                        }
                    })["useNexus.useEffect.connectDubbingStream"];
                    ws.onerror = ({
                        "useNexus.useEffect.connectDubbingStream": ()=>{
                            try {
                                ws.close();
                            } catch  {}
                        }
                    })["useNexus.useEffect.connectDubbingStream"];
                }
            }["useNexus.useEffect.connectDubbingStream"];
            const connectWs = {
                "useNexus.useEffect.connectWs": ()=>{
                    if (intentionalClose) return;
                    socket = new WebSocket(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].getWsUrl());
                    socket.onopen = ({
                        "useNexus.useEffect.connectWs": ()=>{
                            reconnectAttempt = 0;
                            setIsConnected(true);
                        }
                    })["useNexus.useEffect.connectWs"];
                    socket.onclose = ({
                        "useNexus.useEffect.connectWs": ()=>{
                            setIsConnected(false);
                            if (intentionalClose) return;
                            const base = Math.min(12000, 1000 * Math.pow(1.8, reconnectAttempt));
                            const jitter = Math.floor(Math.random() * 300);
                            reconnectAttempt += 1;
                            reconnectTimer = window.setTimeout(connectWs, base + jitter);
                        }
                    })["useNexus.useEffect.connectWs"];
                    socket.onmessage = ({
                        "useNexus.useEffect.connectWs": (event)=>{
                            let data;
                            try {
                                data = JSON.parse(event.data);
                            } catch  {
                                return;
                            }
                            if (data.type === "LOG_EVENT") {
                                if (logsPausedRef.current) {
                                    return;
                                }
                                const incoming = data.data || {};
                                pendingRef.current.logEvents.push(incoming);
                                scheduleFlush();
                            } else if (data.type === "RUNTIME_EVENT") {
                                const evt = data.data || {};
                                if (evt?.task_id && typeof evt?.event === "string") {
                                    const update = {
                                        id: evt.task_id
                                    };
                                    if (typeof evt.pipeline_step === "string") update.pipeline_step = evt.pipeline_step;
                                    if (typeof evt.pipeline_percent === "number") update.pipeline_percent = Math.round(evt.pipeline_percent * 100) / 100;
                                    if (typeof evt.detail === "string") update.pipeline_detail = evt.detail;
                                    if (typeof evt.mode === "string") update.mode = evt.mode;
                                    if (typeof evt.background_mode === "string") update.bg_mode = evt.background_mode;
                                    if (evt.event === "download_speed") {
                                        if (typeof evt.speed === "number") update.speed_value = evt.speed;
                                        if (typeof evt.speed_text === "string") update.speed = evt.speed_text;
                                    }
                                    if (evt.event === "download_bytes") {
                                        if (typeof evt.downloaded_bytes === "number") update.downloaded_bytes = evt.downloaded_bytes;
                                        if (typeof evt.total_bytes === "number") update.total_bytes = evt.total_bytes;
                                    }
                                    if (evt.event === "download_percent" && typeof evt.percent === "number") {
                                        update.progress = Math.round(evt.percent * 10) / 10;
                                    }
                                    if (evt.event === "download_eta" && evt.eta !== undefined) {
                                        update.eta = String(evt.eta);
                                    }
                                    if (evt.event === "playlist_progress") {
                                        if (typeof evt.overall_pct === "number") update.playlist_overall_pct = evt.overall_pct;
                                        if (typeof evt.video_index === "number") update.playlist_video_index = evt.video_index;
                                        if (typeof evt.total_videos === "number") update.playlist_total_videos = evt.total_videos;
                                        if (typeof evt.completed_videos === "number") update.playlist_completed_videos = evt.completed_videos;
                                        if (typeof evt.current_video_pct === "number") update.playlist_current_video_pct = evt.current_video_pct;
                                        if (typeof evt.overall_pct === "number") update.progress = Math.round(evt.overall_pct * 10) / 10;
                                        update.pipeline_detail = `Playlist ${evt.video_index ?? 0}/${evt.total_videos ?? 0} item ${(evt.current_video_pct ?? 0).toFixed ? evt.current_video_pct.toFixed(1) : evt.current_video_pct}%`;
                                    }
                                    if (evt.event === "current_task_status") {
                                        if (typeof evt.status === "string") update.status = evt.status;
                                        if (typeof evt.stage === "string") update.current_stage = evt.stage;
                                        if (typeof evt.stage_percent === "number") update.stage_percent = Math.round(evt.stage_percent * 100) / 100;
                                        if (typeof evt.progress === "number") update.progress = Math.round(evt.progress * 10) / 10;
                                        if (typeof evt.file === "string") update.file = evt.file;
                                    }
                                    if (evt.event === "dubbing_stage") {
                                        if (typeof evt.job_id === "string" && evt.job_id) update.dubbing_job_id = evt.job_id;
                                        if (typeof evt.stage === "string") update.dubbing_stage = evt.stage;
                                        if (typeof evt.stage_pct === "number") update.dubbing_stage_pct = Math.round(evt.stage_pct * 10) / 10;
                                        if (typeof evt.eta_seconds === "number") update.dubbing_eta_seconds = Number(evt.eta_seconds);
                                        if (typeof evt.message === "string") update.dubbing_message = evt.message;
                                        const jid = String(evt.job_id || "");
                                        if (jid) {
                                            connectDubbingStream(jid);
                                        }
                                    }
                                    pendingRef.current.taskUpdates.push(update);
                                    scheduleFlush();
                                }
                            } else if (data.type === "progress") {
                                const update = {
                                    id: data.task_id || data.id
                                };
                                if (typeof data.overall_pct === "number") update.progress = Math.round(data.overall_pct * 10) / 10;
                                if (typeof data.stage === "string") update.pipeline_step = data.stage;
                                if (typeof data.stage_pct === "number") update.pipeline_percent = Math.round(data.stage_pct * 10) / 10;
                                if (typeof data.speed_bps === "number") {
                                    const mb = data.speed_bps / (1024 * 1024);
                                    update.speed_value = mb;
                                    update.speed = `${mb.toFixed(2)} MB/s`;
                                }
                                if (typeof data.eta_sec === "number") update.eta = `${Math.max(0, Math.round(data.eta_sec))}s`;
                                if (typeof data.downloaded_bytes === "number") update.downloaded_bytes = data.downloaded_bytes;
                                if (typeof data.total_bytes === "number") update.total_bytes = data.total_bytes;
                                if (update.id) {
                                    pendingRef.current.taskUpdates.push(update);
                                    scheduleFlush();
                                }
                            } else if (data.type === "playlist_progress") {
                                const update = {
                                    id: data.task_id || data.id
                                };
                                update.playlist_overall_pct = typeof data.overall_pct === "number" ? data.overall_pct : undefined;
                                update.playlist_video_index = data.video_index;
                                update.playlist_total_videos = data.total_videos;
                                update.playlist_completed_videos = data.completed_videos;
                                update.playlist_current_video_pct = data.current_video_pct;
                                if (typeof data.overall_pct === "number") {
                                    update.progress = Math.round(data.overall_pct * 10) / 10;
                                }
                                if (update.id) {
                                    pendingRef.current.taskUpdates.push(update);
                                    scheduleFlush();
                                }
                            } else if (data.type === "LOG_HISTORY") {
                                const history = Array.isArray(data.data) ? data.data.slice(0, 200) : [];
                                setLogs(history);
                            } else if (data.type === "SYSTEM_METRICS") {
                                pendingRef.current.systemMetrics = data;
                                scheduleFlush();
                            } else if (data.id) {
                                pendingRef.current.taskUpdates.push(data);
                                scheduleFlush();
                            }
                        }
                    })["useNexus.useEffect.connectWs"];
                }
            }["useNexus.useEffect.connectWs"];
            connectWs();
            return ({
                "useNexus.useEffect": ()=>{
                    closedRef.current = true;
                    intentionalClose = true;
                    clearInterval(statsInterval);
                    if (reconnectTimer) {
                        clearTimeout(reconnectTimer);
                        reconnectTimer = null;
                    }
                    if (rafRef.current) {
                        cancelAnimationFrame(rafRef.current);
                        rafRef.current = null;
                    }
                    socket?.close();
                    for (const ws of Object.values(dubbingSocketsRef.current)){
                        try {
                            ws.close();
                        } catch  {}
                    }
                    dubbingSocketsRef.current = {};
                }
            })["useNexus.useEffect"];
        }
    }["useNexus.useEffect"], [
        refreshState,
        applyDerivedTaskMetrics
    ]);
    const addDownload = async (url, options)=>{
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].startDownload({
            url,
            ...options
        });
        return res;
    };
    const pauseTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].pauseTask(id);
        } catch (err) {
            console.warn("Pause failed:", err);
        }
    };
    const resumeTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].resumeTask(id);
        } catch (err) {
            console.warn("Resume failed:", err);
        }
    };
    const cancelTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].cancelTask(id);
            setTasks((prev)=>prev.filter((t)=>t.id !== id));
        } catch (err) {
            console.warn("Cancel failed:", err);
        }
    };
    const openFolder = async (path)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].openFolder(path);
        } catch (err) {
            console.warn("Open folder failed:", err);
        }
    };
    const selectFolder = async (startDir)=>{
        try {
            return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].selectFolder(startDir || "");
        } catch (err) {
            console.warn("Select folder failed:", err);
            return {
                status: "error",
                message: "Select folder failed"
            };
        }
    };
    const selectFile = async (startDir)=>{
        try {
            return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].selectFile(startDir || "");
        } catch (err) {
            console.warn("Select file failed:", err);
            return {
                status: "error",
                message: "Select file failed"
            };
        }
    };
    const openFile = async (filePath)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusApi"].openFile(filePath);
        } catch (err) {
            console.warn("Open file failed:", err);
        }
    };
    const removeTask = (id)=>{
        setTasks((prev)=>prev.filter((t)=>t.id !== id));
    };
    const clearLogs = ()=>{
        setLogs([]);
    };
    // Advanced Phase 7+ functions
    const fetchPredictions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchPredictions]": async ()=>{
            try {
                const response = await fetch('/api/system/predictions');
                if (response.ok) {
                    const data = await response.json();
                    setPredictions(data);
                }
            } catch (error) {
                console.error('Failed to fetch predictions:', error);
            }
        }
    }["useNexus.useCallback[fetchPredictions]"], []);
    const fetchTelemetry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchTelemetry]": async ()=>{
            try {
                const response = await fetch('/api/system/telemetry');
                if (response.ok) {
                    const data = await response.json();
                    setTelemetry(data);
                }
            } catch (error) {
                console.error('Failed to fetch telemetry:', error);
            }
        }
    }["useNexus.useCallback[fetchTelemetry]"], []);
    const fetchAutonomousStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchAutonomousStatus]": async ()=>{
            try {
                const response = await fetch('/api/system/autonomous/status');
                if (response.ok) {
                    const data = await response.json();
                    setAutonomousStatus(data);
                }
            } catch (error) {
                console.error('Failed to fetch autonomous status:', error);
            }
        }
    }["useNexus.useCallback[fetchAutonomousStatus]"], []);
    const toggleAutonomousMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[toggleAutonomousMode]": async (enabled)=>{
            try {
                const response = await fetch('/api/system/autonomous/toggle', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        enabled
                    })
                });
                if (response.ok) {
                    const data = await response.json();
                    setAutonomousStatus(data);
                    return data;
                }
            } catch (error) {
                console.error('Failed to toggle autonomous mode:', error);
            }
        }
    }["useNexus.useCallback[toggleAutonomousMode]"], []);
    const fetchNeuralStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchNeuralStatus]": async ()=>{
            try {
                const response = await fetch('/api/system/neural/dubbing/status');
                if (response.ok) {
                    const data = await response.json();
                    setNeuralStatus(data);
                }
            } catch (error) {
                console.error('Failed to fetch neural status:', error);
            }
        }
    }["useNexus.useCallback[fetchNeuralStatus]"], []);
    const fetchFederatedPeers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchFederatedPeers]": async ()=>{
            try {
                const response = await fetch('/api/system/federated/peers');
                if (response.ok) {
                    const data = await response.json();
                    setFederatedPeers(data);
                }
            } catch (error) {
                console.error('Failed to fetch federated peers:', error);
            }
        }
    }["useNexus.useCallback[fetchFederatedPeers]"], []);
    const fetchSourceBenchmarks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchSourceBenchmarks]": async ()=>{
            try {
                const response = await fetch('/api/system/sources/benchmark');
                if (response.ok) {
                    const data = await response.json();
                    setSourceBenchmarks(data);
                }
            } catch (error) {
                console.error('Failed to fetch source benchmarks:', error);
            }
        }
    }["useNexus.useCallback[fetchSourceBenchmarks]"], []);
    const fetchSecurityStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchSecurityStatus]": async ()=>{
            try {
                const response = await fetch('/api/system/security/status');
                if (response.ok) {
                    const data = await response.json();
                    setSecurityStatus(data);
                }
            } catch (error) {
                console.error('Failed to fetch security status:', error);
            }
        }
    }["useNexus.useCallback[fetchSecurityStatus]"], []);
    const fetchEnergyMetrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchEnergyMetrics]": async ()=>{
            try {
                const response = await fetch('/api/system/energy/metrics');
                if (response.ok) {
                    const data = await response.json();
                    setEnergyMetrics(data);
                }
            } catch (error) {
                console.error('Failed to fetch energy metrics:', error);
            }
        }
    }["useNexus.useCallback[fetchEnergyMetrics]"], []);
    const fetchAnomalies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useNexus.useCallback[fetchAnomalies]": async ()=>{
            try {
                const response = await fetch('/api/system/anomalies');
                if (response.ok) {
                    const data = await response.json();
                    setAnomalies(data);
                }
            } catch (error) {
                console.error('Failed to fetch anomalies:', error);
            }
        }
    }["useNexus.useCallback[fetchAnomalies]"], []);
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
    };
}
_s(useNexus, "+u7+tkg3+ThT34YKeSNHJVlG2zA=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/advanced-process-system-page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdvancedProcessSystemPage",
    ()=>AdvancedProcessSystemPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-play.js [app-client] (ecmascript) <export default as FileVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-client] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gauge.js [app-client] (ecmascript) <export default as Gauge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/code.js [app-client] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-nexus.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const flowStages = [
    {
        id: "ingest",
        title: "Ingest",
        description: "Capture & normalize",
        key: "phase_1_complete",
        color: "#00d4ff"
    },
    {
        id: "analysis",
        title: "Analyze",
        description: "AI assessment",
        key: "phase_3_complete",
        color: "#4ecdc4"
    },
    {
        id: "transform",
        title: "Transform",
        description: "Process & enhance",
        key: "phase_6_complete",
        color: "#ff6b6b"
    },
    {
        id: "deliver",
        title: "Deliver",
        description: "Output & sync",
        key: "phase_8_complete",
        color: "#ffd43b"
    }
];
function Canvas3DScene({ nodes }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Canvas3DScene.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            const animate = {
                "Canvas3DScene.useEffect.animate": ()=>{
                    ctx.fillStyle = "rgba(10, 10, 26, 0.1)";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    const time = Date.now() * 0.001;
                    // Draw grid background
                    ctx.strokeStyle = "rgba(0, 212, 255, 0.05)";
                    ctx.lineWidth = 1;
                    for(let i = 0; i < canvas.width; i += 50){
                        ctx.beginPath();
                        ctx.moveTo(i, 0);
                        ctx.lineTo(i, canvas.height);
                        ctx.stroke();
                    }
                    for(let i = 0; i < canvas.height; i += 50){
                        ctx.beginPath();
                        ctx.moveTo(0, i);
                        ctx.lineTo(canvas.width, i);
                        ctx.stroke();
                    }
                    // Draw connecting lines
                    ctx.strokeStyle = "rgba(78, 205, 196, 0.3)";
                    ctx.lineWidth = 2;
                    for(let i = 0; i < nodes.length - 1; i++){
                        const from = nodes[i];
                        const to = nodes[i + 1];
                        ctx.beginPath();
                        ctx.moveTo(centerX + from.x * 100, centerY + from.y * 100);
                        ctx.lineTo(centerX + to.x * 100, centerY + to.y * 100);
                        ctx.stroke();
                    }
                    // Draw animated nodes
                    nodes.forEach({
                        "Canvas3DScene.useEffect.animate": (node, index)=>{
                            const x = centerX + node.x * 100;
                            const y = centerY + node.y * 100;
                            // Glow effect
                            const glow = new Path2D();
                            glow.arc(x, y, 35 + Math.sin(time * 2 + index) * 5, 0, Math.PI * 2);
                            ctx.fillStyle = `rgba(0, 212, 255, ${0.1 + Math.sin(time) * 0.05})`;
                            ctx.fill(glow);
                            // Node circle
                            const nodeColor = node.status === "active" ? "#00d4ff" : node.status === "completed" ? "#51cf66" : "#808080";
                            ctx.fillStyle = nodeColor;
                            ctx.beginPath();
                            ctx.arc(x, y, 25, 0, Math.PI * 2);
                            ctx.fill();
                            // Node border
                            ctx.strokeStyle = nodeColor;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(x, y, 25, 0, Math.PI * 2);
                            ctx.stroke();
                            // Label
                            ctx.fillStyle = "#fff";
                            ctx.font = "12px Arial";
                            ctx.textAlign = "center";
                            ctx.textBaseline = "middle";
                            ctx.fillText(node.label, x, y);
                        }
                    }["Canvas3DScene.useEffect.animate"]);
                    requestAnimationFrame(animate);
                }
            }["Canvas3DScene.useEffect.animate"];
            animate();
        }
    }["Canvas3DScene.useEffect"], [
        nodes
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
    }, void 0, false, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
_s(Canvas3DScene, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = Canvas3DScene;
function MetricGauge({ value, max = 100, label, color = "text-cyan-400" }) {
    const percentage = value / max * 100;
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - percentage / 100 * circumference;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: "120",
                height: "120",
                className: "transform -rotate-90",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "60",
                        cy: "60",
                        r: radius,
                        fill: "none",
                        stroke: "#334155",
                        strokeWidth: "6"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "60",
                        cy: "60",
                        r: radius,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "6",
                        strokeDasharray: circumference,
                        strokeDashoffset: offset,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("transition-all duration-500", color)
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-2xl font-bold", color),
                        children: [
                            value,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
_c1 = MetricGauge;
function AnimatedFlowVisualization({ stages }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-40 bg-gradient-to-br from-slate-900/50 via-slate-900/30 to-slate-950/50 rounded-3xl border border-cyan-500/20 p-6 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/components/advanced-process-system-page.tsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center justify-between h-full",
                children: stages.map((stage, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center gap-2 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative w-16 h-16 rounded-full border-2 flex items-center justify-center font-bold text-white transition-all duration-300 hover:scale-110",
                                style: {
                                    borderColor: stage.color,
                                    backgroundColor: `${stage.color}20`,
                                    boxShadow: `0 0 20px ${stage.color}40`
                                },
                                children: [
                                    index + 1,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 rounded-full animate-spin",
                                        style: {
                                            borderColor: `${stage.color}00}`,
                                            borderTopColor: stage.color,
                                            borderWidth: "2px",
                                            opacity: 0.3
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 181,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-semibold text-center",
                                children: stage.title
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this),
                            index < stages.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-12 h-1 relative",
                                    style: {
                                        background: `linear-gradient(90deg, transparent, ${stage.color}, transparent)`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/advanced-process-system-page.tsx",
                                    lineNumber: 205,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 204,
                                columnNumber: 15
                            }, this)
                        ]
                    }, stage.id, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 179,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 177,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
}
_c2 = AnimatedFlowVisualization;
function AdvancedMetricsGrid({ stats, systemStatus }) {
    const metrics = [
        {
            label: "System Load",
            value: stats?.cpu ?? 0,
            color: "text-red-400",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"]
        },
        {
            label: "Memory Usage",
            value: stats?.ram ?? 0,
            color: "text-blue-400",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"]
        },
        {
            label: "Network I/O",
            value: 65,
            color: "text-cyan-400",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"]
        },
        {
            label: "GPU Utilization",
            value: 42,
            color: "text-purple-400",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__["Gauge"]
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
        children: metrics.map((metric)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-3xl border border-slate-700/50 p-4 overflow-hidden group hover:border-slate-600/50 transition-all",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 253,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-semibold text-muted-foreground uppercase",
                                        children: metric.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 256,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(metric.icon, {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-4 h-4", metric.color)
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 257,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 255,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-end gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-3xl font-bold", metric.color),
                                        children: metric.value
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 260,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground mb-1",
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 261,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 259,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300",
                                    style: {
                                        width: `${metric.value}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/advanced-process-system-page.tsx",
                                    lineNumber: 264,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 263,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 254,
                        columnNumber: 11
                    }, this)
                ]
            }, metric.label, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 249,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 247,
        columnNumber: 5
    }, this);
}
_c3 = AdvancedMetricsGrid;
function InteractiveNodeEditor({ tasks }) {
    _s1();
    const [selectedNode, setSelectedNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const nodeGraph = [
        {
            id: "input",
            x: -3,
            y: 0,
            label: "Input",
            status: "active",
            type: "input",
            connections: [
                "analysis"
            ]
        },
        {
            id: "analysis",
            x: -1,
            y: 0,
            label: "Analysis",
            status: tasks.length > 0 ? "active" : "idle",
            type: "process",
            connections: [
                "transform"
            ]
        },
        {
            id: "transform",
            x: 1,
            y: 0,
            label: "Transform",
            status: tasks.length > 2 ? "active" : "idle",
            type: "process",
            connections: [
                "output"
            ]
        },
        {
            id: "output",
            x: 3,
            y: 0,
            label: "Output",
            status: tasks.length > 3 ? "completed" : "idle",
            type: "output",
            connections: []
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-950/80 to-slate-900/50 p-6 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold text-foreground flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                                        className: "w-4 h-4 text-cyan-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 315,
                                        columnNumber: 13
                                    }, this),
                                    "Node Processing Graph"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 314,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground mt-1",
                                children: "Interactive pipeline architecture"
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 318,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 313,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "px-3 py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-xs font-semibold text-cyan-400 transition-colors",
                        children: "Live"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 320,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-64 rounded-2xl overflow-hidden border border-slate-700/30 mb-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Canvas3DScene, {
                    nodes: nodeGraph
                }, void 0, false, {
                    fileName: "[project]/components/advanced-process-system-page.tsx",
                    lineNumber: 327,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-4 gap-3",
                children: nodeGraph.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSelectedNode(node.id),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-3 rounded-2xl border-2 transition-all cursor-pointer", selectedNode === node.id ? "border-cyan-400 bg-cyan-400/10" : "border-slate-700/50 bg-slate-800/50 hover:bg-slate-800"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-semibold text-white",
                                children: node.label
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 343,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-xs mt-1", node.status === "active" ? "text-cyan-400" : "text-muted-foreground"),
                                children: node.status
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 344,
                                columnNumber: 13
                            }, this)
                        ]
                    }, node.id, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 333,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 331,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 311,
        columnNumber: 5
    }, this);
}
_s1(InteractiveNodeEditor, "RIsWM+4oUpuhWd1/4LbQUcoZ1hw=");
_c4 = InteractiveNodeEditor;
function AdvancedLogViewer({ logs }) {
    _s2();
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const filteredLogs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdvancedLogViewer.useMemo[filteredLogs]": ()=>{
            if (filter === "all") return logs.slice(0, 15);
            return logs.filter({
                "AdvancedLogViewer.useMemo[filteredLogs]": (log)=>log.level === filter
            }["AdvancedLogViewer.useMemo[filteredLogs]"]).slice(0, 15);
        }
    }["AdvancedLogViewer.useMemo[filteredLogs]"], [
        logs,
        filter
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-950/80 to-slate-900/50 p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-semibold text-foreground flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__["FileVideo"], {
                                className: "w-4 h-4 text-emerald-400"
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this),
                            "Real-time Log Stream"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 365,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            "all",
                            "INFO",
                            "WARN",
                            "ERROR"
                        ].map((level)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter(level),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-2.5 py-1 rounded-lg text-xs font-semibold transition-all", filter === level ? "bg-cyan-500/30 text-cyan-300 border border-cyan-500/50" : "bg-slate-800/50 text-muted-foreground hover:bg-slate-800"),
                                children: level
                            }, level, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 371,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 369,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 364,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-72 rounded-2xl bg-slate-950/50 border border-slate-700/30 p-4 font-mono text-xs overflow-y-auto space-y-2",
                children: filteredLogs.length ? filteredLogs.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 text-slate-300 hover:bg-slate-800/20 px-2 py-1 rounded transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-muted-foreground flex-shrink-0 w-20",
                                children: entry.time
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 394,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex-shrink-0 w-16 font-semibold", entry.level === "ERROR" ? "text-red-400" : entry.level === "WARN" ? "text-yellow-400" : "text-cyan-400"),
                                children: [
                                    "[",
                                    entry.level,
                                    "]"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 395,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex-1 text-slate-400",
                                children: entry.msg
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 403,
                                columnNumber: 15
                            }, this)
                        ]
                    }, `${entry.time}-${idx}`, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 390,
                        columnNumber: 13
                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground text-center py-8",
                    children: "Waiting for log events…"
                }, void 0, false, {
                    fileName: "[project]/components/advanced-process-system-page.tsx",
                    lineNumber: 407,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 387,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 363,
        columnNumber: 5
    }, this);
}
_s2(AdvancedLogViewer, "RtdrRFEXPusVAJ0CiirKtlx6wlI=");
_c5 = AdvancedLogViewer;
function AdvancedProcessSystemPage() {
    _s3();
    const { tasks, stats, systemStatus, systemSummary, logs, refreshState, refreshSystemStatus } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNexus"])();
    const activeTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdvancedProcessSystemPage.useMemo[activeTasks]": ()=>tasks.filter({
                "AdvancedProcessSystemPage.useMemo[activeTasks]": (task)=>task.status !== "completed" && task.status !== "failed"
            }["AdvancedProcessSystemPage.useMemo[activeTasks]"])
    }["AdvancedProcessSystemPage.useMemo[activeTasks]"], [
        tasks
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 overflow-hidden pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-grid-pattern opacity-5"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 431,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[128px] animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 432,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[128px] animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 433,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 430,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative p-6 lg:p-8 max-w-7xl mx-auto space-y-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-3 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                        className: "w-6 h-6 text-cyan-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 441,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/advanced-process-system-page.tsx",
                                    lineNumber: 440,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent",
                                            children: "Process Flow Explorer"
                                        }, void 0, false, {
                                            fileName: "[project]/components/advanced-process-system-page.tsx",
                                            lineNumber: 444,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-muted-foreground mt-1",
                                            children: "Ultra-advanced real-time process monitoring & visualization system"
                                        }, void 0, false, {
                                            fileName: "[project]/components/advanced-process-system-page.tsx",
                                            lineNumber: 447,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/advanced-process-system-page.tsx",
                                    lineNumber: 443,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/advanced-process-system-page.tsx",
                            lineNumber: 439,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 438,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AdvancedMetricsGrid, {
                        stats: stats,
                        systemStatus: systemStatus
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 453,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        className: "w-4 h-4 text-yellow-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 458,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-foreground",
                                        children: "Pipeline Flow Architecture"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 459,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 457,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatedFlowVisualization, {
                                stages: flowStages
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 461,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 456,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InteractiveNodeEditor, {
                        tasks: activeTasks
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 465,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AdvancedLogViewer, {
                        logs: logs
                    }, void 0, false, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 468,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold text-foreground mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                        className: "w-4 h-4 text-teal-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 473,
                                        columnNumber: 13
                                    }, this),
                                    "System Performance Metrics"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 472,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 md:grid-cols-4 gap-6 bg-gradient-to-br from-slate-950/50 to-slate-900/30 rounded-3xl border border-slate-700/30 p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricGauge, {
                                        value: stats?.cpu ?? 0,
                                        label: "CPU Load",
                                        color: "text-red-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 477,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricGauge, {
                                        value: stats?.ram ?? 0,
                                        label: "RAM Usage",
                                        color: "text-blue-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 478,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricGauge, {
                                        value: 65,
                                        label: "Network I/O",
                                        color: "text-cyan-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 479,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricGauge, {
                                        value: 42,
                                        label: "GPU Util",
                                        color: "text-purple-400"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 480,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 476,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 471,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-950/80 to-slate-900/50 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-3 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-semibold text-foreground flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                        className: "w-4 h-4 text-emerald-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                        lineNumber: 489,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Active Task Pipeline (",
                                                    activeTasks.length,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 488,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground mt-1",
                                                children: "Sorted by stage and recent activity"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 492,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 487,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        size: "sm",
                                        onClick: ()=>void refreshState(),
                                        className: "bg-cyan-600 hover:bg-cyan-700 text-white",
                                        children: "Refresh"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 494,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 486,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3 max-h-96 overflow-y-auto",
                                children: activeTasks.length ? activeTasks.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-r from-slate-900/50 to-slate-800/50 p-4 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 510,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative z-10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start justify-between gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1 min-w-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-semibold text-white truncate",
                                                                        children: task.filename || task.url || task.id
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 514,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 text-xs text-muted-foreground",
                                                                        children: [
                                                                            "Stage: ",
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-cyan-400",
                                                                                children: String(task.current_stage || task.stage || "processing")
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                                lineNumber: 516,
                                                                                columnNumber: 34
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 515,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                lineNumber: 513,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30",
                                                                children: task.status ?? "pending"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                lineNumber: 519,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                        lineNumber: 512,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-3 flex items-center gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center justify-between mb-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs uppercase tracking-widest text-muted-foreground",
                                                                                children: "Progress"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                                lineNumber: 526,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs font-semibold text-cyan-400",
                                                                                children: [
                                                                                    Math.round((task.stage_percent ?? task.pipeline_percent ?? 0) * 100) / 100,
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                                lineNumber: 527,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 525,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "h-1 bg-slate-800 rounded-full overflow-hidden",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300",
                                                                            style: {
                                                                                width: `${Math.round((task.stage_percent ?? task.pipeline_percent ?? 0) * 100) / 100}%`
                                                                            }
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                            lineNumber: 532,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 531,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                lineNumber: 524,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-right",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs uppercase tracking-widest text-muted-foreground",
                                                                        children: "ETA"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 541,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs font-semibold text-yellow-400",
                                                                        children: task.eta || "Estimating"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                        lineNumber: 542,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                                lineNumber: 540,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                                        lineNumber: 523,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 511,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, task.id, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 506,
                                        columnNumber: 17
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground text-center py-8",
                                    children: "No active pipeline tasks detected right now."
                                }, void 0, false, {
                                    fileName: "[project]/components/advanced-process-system-page.tsx",
                                    lineNumber: 549,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 503,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 485,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/50 to-slate-950/50 p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                                className: "w-4 h-4 text-cyan-400"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 558,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold text-foreground",
                                                children: "Integration"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 559,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 557,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-bold text-emerald-400",
                                        children: systemSummary?.integration_status ? "Online" : "Offline"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 561,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 556,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/50 to-slate-950/50 p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                className: "w-4 h-4 text-purple-400"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 565,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold text-foreground",
                                                children: "GPU Status"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 566,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 564,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-bold text-purple-400",
                                        children: [
                                            systemSummary?.metrics?.gpu?.temperature_c ?? "--",
                                            "°C"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 568,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 563,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/50 to-slate-950/50 p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"], {
                                                className: "w-4 h-4 text-teal-400"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 574,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold text-foreground",
                                                children: "Community"
                                            }, void 0, false, {
                                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                                lineNumber: 575,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 573,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-bold text-teal-400",
                                        children: systemSummary?.community ? "Active" : "Idle"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 577,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 572,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 555,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between rounded-2xl border border-slate-700/50 bg-gradient-to-r from-slate-900/50 to-slate-950/50 p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-foreground",
                                        children: "Advanced monitoring active"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 584,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground mt-1",
                                        children: "Real-time metrics and process visualization enabled"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 585,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 583,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        size: "sm",
                                        onClick: ()=>void refreshSystemStatus(),
                                        className: "bg-slate-800 hover:bg-slate-700 text-foreground",
                                        children: "Sync"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 588,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/system",
                                        className: "inline-flex items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/20",
                                        children: "System Brain"
                                    }, void 0, false, {
                                        fileName: "[project]/components/advanced-process-system-page.tsx",
                                        lineNumber: 595,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/advanced-process-system-page.tsx",
                                lineNumber: 587,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/advanced-process-system-page.tsx",
                        lineNumber: 582,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/advanced-process-system-page.tsx",
                lineNumber: 436,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/advanced-process-system-page.tsx",
        lineNumber: 428,
        columnNumber: 5
    }, this);
}
_s3(AdvancedProcessSystemPage, "rYu3M84d0NC+4/LbnQjskcIH1Y8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNexus"]
    ];
});
_c6 = AdvancedProcessSystemPage;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Canvas3DScene");
__turbopack_context__.k.register(_c1, "MetricGauge");
__turbopack_context__.k.register(_c2, "AnimatedFlowVisualization");
__turbopack_context__.k.register(_c3, "AdvancedMetricsGrid");
__turbopack_context__.k.register(_c4, "InteractiveNodeEditor");
__turbopack_context__.k.register(_c5, "AdvancedLogViewer");
__turbopack_context__.k.register(_c6, "AdvancedProcessSystemPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/system/process/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProcessRoute
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$advanced$2d$process$2d$system$2d$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/advanced-process-system-page.tsx [app-client] (ecmascript)");
"use client";
;
;
function ProcessRoute() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "theme-system",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$advanced$2d$process$2d$system$2d$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdvancedProcessSystemPage"], {}, void 0, false, {
            fileName: "[project]/app/system/process/page.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/system/process/page.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = ProcessRoute;
var _c;
__turbopack_context__.k.register(_c, "ProcessRoute");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_31be6750._.js.map