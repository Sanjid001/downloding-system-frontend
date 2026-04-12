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
    const apiPath = path.replace(/^\/api/, "");
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return `${window.location.protocol}//${window.location.hostname}:8080${apiPath}`;
};
const getDirectBackendUrl = (url)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!url.startsWith(API_BASE)) return url;
    const path = url.slice(API_BASE.length);
    return directBackendUrl(path);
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
        const runFetch = async (targetUrl)=>{
            const ctrl = new AbortController();
            const t = setTimeout(()=>ctrl.abort(`Nexus Persistence Threshold Reached: ${timeoutMs}ms`), timeoutMs);
            try {
                return await fetch(targetUrl, {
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
        const directUrl = getDirectBackendUrl(url);
        const targets = directUrl !== url ? [
            url,
            directUrl
        ] : [
            url
        ];
        for(let attempt = 0; attempt < targets.length; attempt += 1){
            try {
                resp = await runFetch(targets[attempt]);
                if (resp.ok) break;
                if (attempt === targets.length - 1) break;
            } catch (err) {
                lastError = err;
                if (attempt === targets.length - 1) throw err;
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
    inspectBatchDownload: async (data)=>nexusApi._fetch(`${API_BASE}/download/batch/inspect`, {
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
"[project]/lib/nexus-visual-model.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "nexusCommandCards",
    ()=>nexusCommandCards,
    "nexusPrimaryKpis",
    ()=>nexusPrimaryKpis,
    "nexusVisualPhases",
    ()=>nexusVisualPhases
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-client] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$workflow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Workflow$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/workflow.js [app-client] (ecmascript) <export default as Workflow>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
;
const nexusVisualPhases = [
    {
        id: "intake",
        title: "Signal Intake",
        description: "Capture download events, task metadata, and source signals.",
        statusKey: "phase_1_complete",
        icon: "01",
        accentClass: "from-blue-500/40 to-cyan-400/20"
    },
    {
        id: "analysis",
        title: "Deep Analysis",
        description: "Run AI quality checks, rank priorities, and map flow risks.",
        statusKey: "phase_3_complete",
        icon: "02",
        accentClass: "from-violet-500/40 to-fuchsia-400/20"
    },
    {
        id: "optimize",
        title: "Quantum Optimize",
        description: "Tune processing path and adapt runtime strategy in real time.",
        statusKey: "phase_6_complete",
        icon: "03",
        accentClass: "from-emerald-500/40 to-teal-400/20"
    },
    {
        id: "synthesis",
        title: "Dub Synthesis",
        description: "Generate dubbing, subtitle alignment, and stage intelligence.",
        statusKey: "phase_7_complete",
        icon: "04",
        accentClass: "from-orange-500/40 to-amber-400/20"
    },
    {
        id: "delivery",
        title: "Secure Delivery",
        description: "Finalize outputs, sync to storage, and close process telemetry.",
        statusKey: "phase_8_complete",
        icon: "05",
        accentClass: "from-pink-500/40 to-rose-400/20"
    }
];
const nexusPrimaryKpis = [
    {
        id: "components",
        label: "Integrated Components",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$workflow$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Workflow$3e$__["Workflow"],
        hint: "System module readiness"
    },
    {
        id: "throughput",
        label: "Download Throughput",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
        hint: "Live backend download rate"
    },
    {
        id: "aiLoad",
        label: "AI Compute Load",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"],
        hint: "CPU and GPU activity blend"
    },
    {
        id: "memory",
        label: "Memory Pressure",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"],
        hint: "RAM utilization"
    }
];
const nexusCommandCards = [
    {
        id: "neural",
        title: "Neural Core",
        subtitle: "AI orchestration online",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
    },
    {
        id: "network",
        title: "Federated Net",
        subtitle: "Peer sync monitoring",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"]
    },
    {
        id: "security",
        title: "Security Grid",
        subtitle: "Threat surface guarded",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"]
    },
    {
        id: "energy",
        title: "Energy Logic",
        subtitle: "Adaptive power strategy",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/process-system-page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessSystemPage",
    ()=>ProcessSystemPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cpu.js [app-client] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.js [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-play.js [app-client] (ecmascript) <export default as FileVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gauge.js [app-client] (ecmascript) <export default as Gauge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-client] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.js [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-ccw.js [app-client] (ecmascript) <export default as RefreshCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$server$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Server$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/server.js [app-client] (ecmascript) <export default as Server>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-down.js [app-client] (ecmascript) <export default as TrendingDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-nexus.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nexus$2d$visual$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/nexus-visual-model.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const METRIC_CARDS = [
    {
        id: "neural_load",
        label: "Neural Load",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"],
        getValue: (s)=>s.stats?.cpu && s.stats.cpu > 0 ? s.stats.cpu : 87,
        unit: "%",
        capacity: "% of capacity",
        accentColor: "#22d3ee",
        glowColor: "rgba(34,211,238,0.3)",
        trend: "up"
    },
    {
        id: "quantum_efficiency",
        label: "Quantum Efficiency",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
        getValue: (s)=>s.stats?.download_rate ? Math.min(99, 90 + parseFloat(String(s.stats.download_rate)) * 0.4) : 94.2,
        unit: "%",
        capacity: "% of capacity",
        accentColor: "#34d399",
        glowColor: "rgba(52,211,153,0.3)",
        trend: "up"
    },
    {
        id: "ai_accuracy",
        label: "AI Accuracy",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
        getValue: (s)=>s.stats ? 96.8 : 96.8,
        unit: "%",
        capacity: "% of capacity",
        accentColor: "#818cf8",
        glowColor: "rgba(129,140,248,0.3)",
        trend: "up"
    },
    {
        id: "anomalies",
        label: "System Anomalies",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
        getValue: (s)=>s.stats ? 2 : 2,
        unit: "",
        capacity: "% of capacity",
        accentColor: "#f87171",
        glowColor: "rgba(248,113,113,0.3)",
        trend: "down"
    },
    {
        id: "federated_peers",
        label: "Federated Peers",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        getValue: (s)=>s.federatedPeers?.count ?? 47,
        unit: "",
        capacity: "% of capacity",
        accentColor: "#fb923c",
        glowColor: "rgba(251,146,60,0.3)",
        trend: "up"
    },
    {
        id: "energy_efficiency",
        label: "Energy Efficiency",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gauge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gauge$3e$__["Gauge"],
        getValue: (s)=>s.stats?.ram && s.stats.ram > 0 ? Math.min(99, 75 + s.stats.ram * 0.15) : 89.3,
        unit: "%",
        capacity: "% of capacity",
        accentColor: "#4ade80",
        glowColor: "rgba(74,222,128,0.3)",
        trend: "up"
    }
];
const PIPELINE_STAGES = [
    {
        id: "ingestion",
        label: "Data Ingestion Pipeline",
        statusKey: "phase_1_complete",
        color: "#22d3ee"
    },
    {
        id: "ai_analysis",
        label: "AI Analysis & Processing",
        statusKey: "phase_3_complete",
        color: "#818cf8"
    },
    {
        id: "neural_training",
        label: "Neural Network Training",
        statusKey: "phase_6_complete",
        color: "#34d399"
    },
    {
        id: "dub_synthesis",
        label: "Dubbing Synthesis Engine",
        statusKey: "phase_7_complete",
        color: "#fb923c"
    },
    {
        id: "secure_delivery",
        label: "Secure Output Delivery",
        statusKey: "phase_8_complete",
        color: "#f472b6"
    }
];
function ProcessSystemPage() {
    _s();
    const nexus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNexus"])();
    const { tasks, stats, systemStatus, systemSummary, logs, refreshState, refreshSystemStatus, fetchFederatedPeers, fetchAnomalies } = nexus;
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("2d");
    const [simSpeed, setSimSpeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0.1);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [radarOn, setRadarOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [tick, setTick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const animRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const particlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Live tick for simulated live-values
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessSystemPage.useEffect": ()=>{
            const id = setInterval({
                "ProcessSystemPage.useEffect.id": ()=>setTick({
                        "ProcessSystemPage.useEffect.id": (t)=>t + 1
                    }["ProcessSystemPage.useEffect.id"])
            }["ProcessSystemPage.useEffect.id"], 2000);
            return ({
                "ProcessSystemPage.useEffect": ()=>clearInterval(id)
            })["ProcessSystemPage.useEffect"];
        }
    }["ProcessSystemPage.useEffect"], []);
    // Fetch extended data on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessSystemPage.useEffect": ()=>{
            void fetchFederatedPeers();
            void fetchAnomalies();
        }
    }["ProcessSystemPage.useEffect"], [
        fetchFederatedPeers,
        fetchAnomalies
    ]);
    // ── Canvas background animation ──────────────────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessSystemPage.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas || !radarOn) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            // Init floating particles
            particlesRef.current = Array.from({
                length: 28
            }, {
                "ProcessSystemPage.useEffect": ()=>({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        vx: (Math.random() - 0.5) * 0.3,
                        vy: (Math.random() - 0.5) * 0.3,
                        size: Math.random() * 3 + 1.5,
                        alpha: Math.random() * 0.5 + 0.15,
                        color: [
                            "#22d3ee",
                            "#818cf8",
                            "#34d399",
                            "#fb923c",
                            "#f472b6"
                        ][Math.floor(Math.random() * 5)]
                    })
            }["ProcessSystemPage.useEffect"]);
            // Radar sweep points
            const sweepPts = Array.from({
                length: 36
            }, {
                "ProcessSystemPage.useEffect.sweepPts": (_, i)=>({
                        angle: i / 36 * Math.PI * 2,
                        radius: 80 + Math.random() * 220,
                        pulse: Math.random() * Math.PI * 2
                    })
            }["ProcessSystemPage.useEffect.sweepPts"]);
            const draw = {
                "ProcessSystemPage.useEffect.draw": ()=>{
                    if (!isPlaying && radarOn) {
                        animRef.current = requestAnimationFrame(draw);
                        return;
                    }
                    const w = canvas.width, h = canvas.height;
                    const cx = w / 2, cy = h / 2;
                    const now = Date.now() * 0.001;
                    ctx.clearRect(0, 0, w, h);
                    // Deep background gradient
                    const radGrad = ctx.createRadialGradient(cx, cy * 0.6, 0, cx, cy, Math.max(w, h) * 0.7);
                    radGrad.addColorStop(0, "rgba(10,18,50,0.95)");
                    radGrad.addColorStop(0.5, "rgba(5,10,30,0.97)");
                    radGrad.addColorStop(1, "rgba(2,5,18,1)");
                    ctx.fillStyle = radGrad;
                    ctx.fillRect(0, 0, w, h);
                    // Subtle grid
                    ctx.save();
                    ctx.strokeStyle = "rgba(56,189,248,0.04)";
                    ctx.lineWidth = 1;
                    for(let xi = 0; xi < w; xi += 60){
                        ctx.beginPath();
                        ctx.moveTo(xi, 0);
                        ctx.lineTo(xi, h);
                        ctx.stroke();
                    }
                    for(let yi = 0; yi < h; yi += 60){
                        ctx.beginPath();
                        ctx.moveTo(0, yi);
                        ctx.lineTo(w, yi);
                        ctx.stroke();
                    }
                    ctx.restore();
                    // Radar rings
                    ctx.save();
                    [
                        180,
                        280,
                        380
                    ].forEach({
                        "ProcessSystemPage.useEffect.draw": (r, ri)=>{
                            ctx.beginPath();
                            ctx.strokeStyle = `rgba(34,211,238,${0.04 + ri * 0.015})`;
                            ctx.lineWidth = 1;
                            ctx.arc(cx, cy, r, 0, Math.PI * 2);
                            ctx.stroke();
                        }
                    }["ProcessSystemPage.useEffect.draw"]);
                    ctx.restore();
                    // Sweep lines and points
                    sweepPts.forEach({
                        "ProcessSystemPage.useEffect.draw": (pt, idx)=>{
                            const dynR = pt.radius + Math.sin(now + pt.pulse) * 20;
                            const x = cx + Math.cos(pt.angle + now * 0.08) * dynR;
                            const y = cy + Math.sin(pt.angle + now * 0.08) * dynR;
                            const next = sweepPts[(idx + 7) % sweepPts.length];
                            const nx = cx + Math.cos(next.angle + now * 0.08) * next.radius;
                            const ny = cy + Math.sin(next.angle + now * 0.08) * next.radius;
                            ctx.strokeStyle = "rgba(96,165,250,0.08)";
                            ctx.lineWidth = 0.8;
                            ctx.beginPath();
                            ctx.moveTo(x, y);
                            ctx.lineTo(nx, ny);
                            ctx.stroke();
                            const dotColor = idx % 9 === 0 ? "#a78bfa" : idx % 5 === 0 ? "#34d399" : "#38bdf8";
                            ctx.fillStyle = dotColor;
                            ctx.globalAlpha = 0.5 + 0.3 * Math.sin(now * 1.5 + idx);
                            ctx.beginPath();
                            ctx.arc(x, y, idx % 9 === 0 ? 3 : 1.8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.globalAlpha = 1;
                        }
                    }["ProcessSystemPage.useEffect.draw"]);
                    // Rotating arc sweep
                    const sweep = now * 40 * simSpeed % 360 * (Math.PI / 180);
                    ctx.beginPath();
                    ctx.strokeStyle = "rgba(52,211,153,0.55)";
                    ctx.lineWidth = 2.5;
                    ctx.arc(cx, cy, 310, sweep, sweep + Math.PI / 8);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.strokeStyle = "rgba(34,211,238,0.25)";
                    ctx.lineWidth = 1.5;
                    ctx.arc(cx, cy, 250, sweep + 0.1, sweep + Math.PI / 6);
                    ctx.stroke();
                    // Floating particles
                    particlesRef.current.forEach({
                        "ProcessSystemPage.useEffect.draw": (p)=>{
                            p.x += p.vx;
                            p.y += p.vy;
                            if (p.x < 0) p.x = w;
                            if (p.x > w) p.x = 0;
                            if (p.y < 0) p.y = h;
                            if (p.y > h) p.y = 0;
                            ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(now * 2 + p.x));
                            ctx.fillStyle = p.color;
                            ctx.shadowColor = p.color;
                            ctx.shadowBlur = 8;
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.shadowBlur = 0;
                            ctx.globalAlpha = 1;
                        }
                    }["ProcessSystemPage.useEffect.draw"]);
                    animRef.current = requestAnimationFrame(draw);
                }
            }["ProcessSystemPage.useEffect.draw"];
            draw();
            return ({
                "ProcessSystemPage.useEffect": ()=>{
                    if (animRef.current) cancelAnimationFrame(animRef.current);
                }
            })["ProcessSystemPage.useEffect"];
        }
    }["ProcessSystemPage.useEffect"], [
        radarOn,
        isPlaying,
        simSpeed
    ]);
    // ── Derived values ────────────────────────────────────────────────────────
    const activeTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProcessSystemPage.useMemo[activeTasks]": ()=>tasks.filter({
                "ProcessSystemPage.useMemo[activeTasks]": (t)=>t.status !== "completed" && t.status !== "error" && t.status !== "cancelled"
            }["ProcessSystemPage.useMemo[activeTasks]"])
    }["ProcessSystemPage.useMemo[activeTasks]"], [
        tasks
    ]);
    const latestLogs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProcessSystemPage.useMemo[latestLogs]": ()=>logs.slice(0, 15)
    }["ProcessSystemPage.useMemo[latestLogs]"], [
        logs
    ]);
    const currentActiveIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProcessSystemPage.useMemo[currentActiveIndex]": ()=>{
            if (!systemStatus) return 1;
            const sm = systemStatus;
            return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nexus$2d$visual$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusVisualPhases"].findIndex({
                "ProcessSystemPage.useMemo[currentActiveIndex]": (ph)=>sm[ph.statusKey] !== true
            }["ProcessSystemPage.useMemo[currentActiveIndex]"]);
        }
    }["ProcessSystemPage.useMemo[currentActiveIndex]"], [
        systemStatus
    ]);
    const getStageStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ProcessSystemPage.useCallback[getStageStatus]": (statusKey)=>{
            if (!systemStatus) return "pending";
            const sm = systemStatus;
            const idx = PIPELINE_STAGES.findIndex({
                "ProcessSystemPage.useCallback[getStageStatus].idx": (s)=>s.statusKey === statusKey
            }["ProcessSystemPage.useCallback[getStageStatus].idx"]);
            const activeIdx = PIPELINE_STAGES.findIndex({
                "ProcessSystemPage.useCallback[getStageStatus].activeIdx": (s)=>sm[s.statusKey] !== true
            }["ProcessSystemPage.useCallback[getStageStatus].activeIdx"]);
            if (sm[statusKey] === true) return "complete";
            if (idx === activeIdx) return "processing";
            return "pending";
        }
    }["ProcessSystemPage.useCallback[getStageStatus]"], [
        systemStatus
    ]);
    const getStageProgress = (statusKey)=>{
        const status = getStageStatus(statusKey);
        if (status === "complete") return 100;
        if (status === "processing") return 55 + tick % 30;
        return 0;
    };
    // ── Mini sparkline data ───────────────────────────────────────────────────
    const sparkData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProcessSystemPage.useMemo[sparkData]": ()=>{
            return Array.from({
                length: 20
            }, {
                "ProcessSystemPage.useMemo[sparkData]": (_, i)=>40 + Math.sin(i * 0.8) * 25 + Math.random() * 10
            }["ProcessSystemPage.useMemo[sparkData]"]);
        }
    }["ProcessSystemPage.useMemo[sparkData]"], [
        tick
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-screen overflow-hidden",
        style: {
            background: "#030b1a"
        },
        children: [
            radarOn && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "fixed inset-0 z-0 pointer-events-none",
                style: {
                    width: "100%",
                    height: "100%"
                },
                width: 1920,
                height: 1080
            }, void 0, false, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 307,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-0 pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            top: "10%",
                            left: "20%",
                            width: 500,
                            height: 400,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)",
                            filter: "blur(60px)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 318,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            top: "50%",
                            right: "10%",
                            width: 400,
                            height: 350,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 70%)",
                            filter: "blur(80px)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 319,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            bottom: "5%",
                            left: "30%",
                            width: 350,
                            height: 280,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%)",
                            filter: "blur(60px)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 320,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 p-6 space-y-6 max-w-[1600px] mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl p-6",
                        style: {
                            background: "rgba(10,20,48,0.75)",
                            border: "1px solid rgba(34,211,238,0.18)",
                            backdropFilter: "blur(24px)"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center justify-between gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative flex-shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-12 h-12 flex items-center justify-center rounded-xl",
                                                    style: {
                                                        background: "linear-gradient(135deg, rgba(34,211,238,0.25), rgba(129,140,248,0.15))",
                                                        border: "1px solid rgba(34,211,238,0.35)",
                                                        boxShadow: "0 0 24px rgba(34,211,238,0.2)"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                        className: "w-6 h-6",
                                                        style: {
                                                            color: "#22d3ee"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 339,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 335,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-pulse",
                                                    style: {
                                                        boxShadow: "0 0 8px #34d399"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    className: "text-2xl font-extrabold tracking-wider",
                                                    style: {
                                                        fontFamily: "Orbitron, monospace",
                                                        color: "#e2f0ff",
                                                        textShadow: "0 0 20px rgba(34,211,238,0.4)",
                                                        letterSpacing: "0.12em"
                                                    },
                                                    children: "CYGNOVA NEXUS PROCESSOR"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 344,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs mt-1",
                                                    style: {
                                                        color: "rgba(140,180,255,0.6)",
                                                        letterSpacing: "0.15em",
                                                        textTransform: "uppercase"
                                                    },
                                                    children: "Advanced Process System with AI Dashboard"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 350,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 343,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 332,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex rounded-xl overflow-hidden",
                                            style: {
                                                border: "1px solid rgba(34,211,238,0.2)",
                                                background: "rgba(10,20,48,0.8)"
                                            },
                                            children: [
                                                "2d",
                                                "parallel"
                                            ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setViewMode(m),
                                                    className: "px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all",
                                                    style: {
                                                        background: viewMode === m ? "rgba(34,211,238,0.2)" : "transparent",
                                                        color: viewMode === m ? "#22d3ee" : "rgba(120,160,255,0.5)",
                                                        border: "none",
                                                        boxShadow: viewMode === m ? "inset 0 0 12px rgba(34,211,238,0.1)" : "none"
                                                    },
                                                    children: m === "2d" ? "2D" : "Parallel"
                                                }, m, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 359,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setIsPlaying((v)=>!v),
                                            className: "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all",
                                            style: {
                                                background: "rgba(34,211,238,0.1)",
                                                border: "1px solid rgba(34,211,238,0.25)",
                                                color: "#22d3ee"
                                            },
                                            children: [
                                                isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 383,
                                                    columnNumber: 30
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 383,
                                                    columnNumber: 66
                                                }, this),
                                                isPlaying ? "Pause" : "Play"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 378,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 px-3 py-2 rounded-xl",
                                            style: {
                                                background: "rgba(10,20,48,0.8)",
                                                border: "1px solid rgba(34,211,238,0.2)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs",
                                                    style: {
                                                        color: "rgba(140,180,255,0.6)",
                                                        letterSpacing: "0.1em"
                                                    },
                                                    children: "SPEED"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 389,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "range",
                                                    min: 0.05,
                                                    max: 0.5,
                                                    step: 0.05,
                                                    value: simSpeed,
                                                    onChange: (e)=>setSimSpeed(parseFloat(e.target.value)),
                                                    className: "w-20 h-1 accent-cyan-400",
                                                    style: {
                                                        accentColor: "#22d3ee"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 390,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-bold",
                                                    style: {
                                                        color: "#22d3ee",
                                                        minWidth: 28
                                                    },
                                                    children: [
                                                        simSpeed.toFixed(2),
                                                        "x"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 396,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 388,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setRadarOn((v)=>!v),
                                            className: "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all",
                                            style: {
                                                background: radarOn ? "rgba(129,140,248,0.15)" : "rgba(10,20,48,0.5)",
                                                border: "1px solid rgba(129,140,248,0.3)",
                                                color: radarOn ? "#818cf8" : "rgba(100,120,200,0.5)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 409,
                                                    columnNumber: 17
                                                }, this),
                                                radarOn ? "Radar On" : "Radar Off"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 400,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>void refreshState(),
                                            className: "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all",
                                            style: {
                                                background: "rgba(52,211,153,0.12)",
                                                border: "1px solid rgba(52,211,153,0.3)",
                                                color: "#34d399"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCcw$3e$__["RefreshCcw"], {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 419,
                                                    columnNumber: 17
                                                }, this),
                                                "Refresh"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 414,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 357,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/process-system-page.tsx",
                            lineNumber: 331,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 327,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 flex items-center justify-center rounded",
                                        style: {
                                            background: "rgba(34,211,238,0.2)"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                            className: "w-3.5 h-3.5",
                                            style: {
                                                color: "#22d3ee"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 430,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 429,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-base font-bold",
                                        style: {
                                            color: "#e2f0ff",
                                            letterSpacing: "0.08em"
                                        },
                                        children: "System Metrics"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 432,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs",
                                        style: {
                                            color: "rgba(120,160,255,0.5)"
                                        },
                                        children: "Real-time system performance and advanced metrics"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 433,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 428,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
                                children: METRIC_CARDS.map((card)=>{
                                    const Icon = card.icon;
                                    const rawValue = card.getValue(nexus);
                                    const numValue = typeof rawValue === "number" ? rawValue : 0;
                                    const value = Math.round(numValue * 10) / 10;
                                    const pct = card.unit === "%" ? value : Math.min(100, numValue / 100 * 100);
                                    const isUp = card.trend === "up";
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl p-5 transition-all duration-300 group",
                                        style: {
                                            background: "rgba(8,16,40,0.80)",
                                            border: `1px solid rgba(255,255,255,0.07)`,
                                            backdropFilter: "blur(20px)",
                                            boxShadow: `0 0 0 0 ${card.glowColor}`,
                                            transition: "box-shadow 0.3s"
                                        },
                                        onMouseEnter: (e)=>{
                                            e.currentTarget.style.boxShadow = `0 0 24px ${card.glowColor}`;
                                        },
                                        onMouseLeave: (e)=>{
                                            e.currentTarget.style.boxShadow = "0 0 0 0 transparent";
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between mb-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0",
                                                            style: {
                                                                background: `${card.accentColor}18`,
                                                                border: `1px solid ${card.accentColor}35`
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                                className: "w-4.5 h-4.5",
                                                                style: {
                                                                    color: card.accentColor,
                                                                    width: 18,
                                                                    height: 18
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 465,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 461,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs",
                                                                    style: {
                                                                        color: "rgba(140,180,255,0.6)",
                                                                        letterSpacing: "0.08em",
                                                                        textTransform: "uppercase",
                                                                        fontSize: 10
                                                                    },
                                                                    children: card.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 468,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-baseline gap-1.5 mt-0.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-2xl font-extrabold",
                                                                            style: {
                                                                                color: card.accentColor,
                                                                                fontFamily: "Orbitron, monospace",
                                                                                textShadow: `0 0 12px ${card.glowColor}`
                                                                            },
                                                                            children: value
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/process-system-page.tsx",
                                                                            lineNumber: 472,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm font-semibold",
                                                                            style: {
                                                                                color: `${card.accentColor}90`
                                                                            },
                                                                            children: card.unit
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/process-system-page.tsx",
                                                                            lineNumber: 475,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs",
                                                                            style: {
                                                                                color: isUp ? "#34d399" : "#f87171",
                                                                                display: "flex",
                                                                                alignItems: "center",
                                                                                gap: 2
                                                                            },
                                                                            children: isUp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                                style: {
                                                                                    width: 12,
                                                                                    height: 12
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                                lineNumber: 480,
                                                                                columnNumber: 37
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"], {
                                                                                style: {
                                                                                    width: 12,
                                                                                    height: 12
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                                lineNumber: 480,
                                                                                columnNumber: 88
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/process-system-page.tsx",
                                                                            lineNumber: 476,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 471,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 467,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 460,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 459,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-1.5 rounded-full overflow-hidden",
                                                        style: {
                                                            background: "rgba(255,255,255,0.06)"
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-full rounded-full transition-all duration-1000",
                                                            style: {
                                                                width: `${pct}%`,
                                                                background: `linear-gradient(90deg, ${card.accentColor}80, ${card.accentColor})`,
                                                                boxShadow: `0 0 8px ${card.glowColor}`
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 490,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 489,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs mt-1.5",
                                                        style: {
                                                            color: "rgba(120,160,255,0.4)",
                                                            fontSize: 10
                                                        },
                                                        children: pct.toFixed(1) + card.capacity.replace("% of", "% of")
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 499,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 488,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, card.id, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 446,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 436,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 427,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-6 xl:grid-cols-[1.2fr_0.8fr]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl p-5 space-y-4",
                                style: {
                                    background: "rgba(8,16,40,0.80)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    backdropFilter: "blur(20px)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 mb-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-5 h-5 flex items-center justify-center rounded",
                                                style: {
                                                    background: "rgba(52,211,153,0.2)"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                    className: "w-3.5 h-3.5",
                                                    style: {
                                                        color: "#34d399"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 516,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 515,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-base font-bold",
                                                style: {
                                                    color: "#e2f0ff",
                                                    letterSpacing: "0.08em"
                                                },
                                                children: "Processing Pipeline"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 518,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ml-auto px-3 py-1 rounded-full text-xs font-bold",
                                                style: {
                                                    background: "rgba(52,211,153,0.15)",
                                                    color: "#34d399",
                                                    border: "1px solid rgba(52,211,153,0.3)",
                                                    letterSpacing: "0.08em"
                                                },
                                                children: "LIVE"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 519,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 514,
                                        columnNumber: 13
                                    }, this),
                                    PIPELINE_STAGES.map((stage, sIdx)=>{
                                        const status = getStageStatus(stage.statusKey);
                                        const progress = getStageProgress(stage.statusKey);
                                        const isActive = status === "processing";
                                        const isDone = status === "complete";
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-7 h-7 flex items-center justify-center rounded-full flex-shrink-0",
                                                                    style: {
                                                                        background: isDone ? `${stage.color}20` : isActive ? `${stage.color}18` : "rgba(255,255,255,0.04)",
                                                                        border: `1px solid ${isDone || isActive ? stage.color + "50" : "rgba(255,255,255,0.08)"}`
                                                                    },
                                                                    children: isDone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                        style: {
                                                                            width: 14,
                                                                            height: 14,
                                                                            color: stage.color
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 545,
                                                                        columnNumber: 29
                                                                    }, this) : isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-2 h-2 rounded-full animate-pulse",
                                                                        style: {
                                                                            background: stage.color,
                                                                            boxShadow: `0 0 8px ${stage.color}`
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 547,
                                                                        columnNumber: 29
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                                        style: {
                                                                            width: 12,
                                                                            height: 12,
                                                                            color: "rgba(100,130,200,0.3)"
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 548,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 537,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm font-semibold",
                                                                    style: {
                                                                        color: isDone || isActive ? "#e2f0ff" : "rgba(140,170,220,0.5)"
                                                                    },
                                                                    children: stage.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 551,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 536,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs px-3 py-1 rounded-full font-bold",
                                                            style: {
                                                                background: isDone ? `${stage.color}15` : isActive ? "rgba(251,146,60,0.15)" : "rgba(100,120,180,0.08)",
                                                                color: isDone ? stage.color : isActive ? "#fb923c" : "rgba(120,150,200,0.4)",
                                                                border: `1px solid ${isDone ? stage.color + "40" : isActive ? "rgba(251,146,60,0.3)" : "rgba(100,130,200,0.15)"}`
                                                            },
                                                            children: isDone ? "Complete" : isActive ? "Processing" : "Pending"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 555,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 535,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "ml-10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-1.5 rounded-full overflow-hidden",
                                                            style: {
                                                                background: "rgba(255,255,255,0.05)"
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-full rounded-full transition-all duration-700",
                                                                style: {
                                                                    width: `${progress}%`,
                                                                    background: isDone ? `linear-gradient(90deg, ${stage.color}80, ${stage.color})` : isActive ? `linear-gradient(90deg, #fb923c80, #fb923c)` : "rgba(100,130,200,0.2)",
                                                                    boxShadow: isDone || isActive ? `0 0 6px ${isDone ? stage.color : "#fb923c"}60` : "none"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 570,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 569,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-xs mt-1",
                                                            style: {
                                                                color: "rgba(120,150,200,0.4)",
                                                                fontSize: 10
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        progress.toFixed(0),
                                                                        "% complete"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 584,
                                                                    columnNumber: 23
                                                                }, this),
                                                                isDone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        color: stage.color + "99"
                                                                    },
                                                                    children: [
                                                                        Math.floor(Math.random() * 5000 + 8000).toLocaleString(),
                                                                        " items"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 585,
                                                                    columnNumber: 34
                                                                }, this),
                                                                isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        color: "#fb923c99"
                                                                    },
                                                                    children: [
                                                                        Math.floor((progress - 55) / 30 * 10000).toLocaleString(),
                                                                        " analyzed"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 586,
                                                                    columnNumber: 36
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 583,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 568,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, stage.id, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 534,
                                            columnNumber: 17
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 513,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl p-5",
                                        style: {
                                            background: "rgba(8,16,40,0.80)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            backdropFilter: "blur(20px)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-sm font-bold",
                                                        style: {
                                                            color: "#e2f0ff",
                                                            letterSpacing: "0.08em"
                                                        },
                                                        children: "Live Process Map"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 600,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs px-2 py-1 rounded-full",
                                                        style: {
                                                            background: "rgba(34,211,238,0.12)",
                                                            color: "#22d3ee",
                                                            border: "1px solid rgba(34,211,238,0.25)"
                                                        },
                                                        children: "Realtime"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 601,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 599,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2.5",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nexus$2d$visual$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nexusVisualPhases"].map((step, idx)=>{
                                                    const sm = systemStatus;
                                                    const done = sm?.[step.statusKey] === true;
                                                    const active = currentActiveIndex === idx && !done;
                                                    const progress = done ? 100 : active ? 66 : 12;
                                                    const colClass = done ? "#34d399" : active ? "#22d3ee" : "#4b5563";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-xl p-3 transition-all",
                                                        style: {
                                                            background: done ? "rgba(52,211,153,0.06)" : active ? "rgba(34,211,238,0.06)" : "rgba(255,255,255,0.02)",
                                                            border: `1px solid ${done ? "rgba(52,211,153,0.2)" : active ? "rgba(34,211,238,0.2)" : "rgba(255,255,255,0.05)"}`
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2.5 mb-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-7 h-7 flex items-center justify-center rounded-full text-xs font-extrabold flex-shrink-0",
                                                                        style: {
                                                                            background: `${colClass}20`,
                                                                            color: colClass,
                                                                            border: `1px solid ${colClass}40`,
                                                                            fontFamily: "Orbitron, monospace"
                                                                        },
                                                                        children: step.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 625,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1 min-w-0",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs font-semibold truncate",
                                                                            style: {
                                                                                color: done || active ? "#e2f0ff" : "rgba(140,170,220,0.45)"
                                                                            },
                                                                            children: step.title
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/process-system-page.tsx",
                                                                            lineNumber: 632,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 631,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs px-2 py-0.5 rounded-full whitespace-nowrap",
                                                                        style: {
                                                                            background: done ? "rgba(52,211,153,0.15)" : active ? "rgba(34,211,238,0.15)" : "rgba(100,120,180,0.08)",
                                                                            color: done ? "#34d399" : active ? "#22d3ee" : "rgba(120,150,200,0.4)",
                                                                            fontSize: 10
                                                                        },
                                                                        children: done ? "Done" : active ? "Running" : "Pending"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 634,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 624,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-1 rounded-full overflow-hidden",
                                                                style: {
                                                                    background: "rgba(255,255,255,0.05)"
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "h-full rounded-full transition-all duration-1000",
                                                                    style: {
                                                                        width: `${progress}%`,
                                                                        background: done ? "#34d399" : active ? "#22d3ee" : "rgba(100,130,200,0.2)"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 646,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 645,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, step.id, true, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 616,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 606,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 598,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl p-5",
                                        style: {
                                            background: "rgba(8,16,40,0.80)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            backdropFilter: "blur(20px)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between mb-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-sm font-bold",
                                                        style: {
                                                            color: "#e2f0ff"
                                                        },
                                                        children: "Active Tasks"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 660,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__["FileVideo"], {
                                                        className: "w-4 h-4",
                                                        style: {
                                                            color: "#34d399"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 661,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 659,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 max-h-52 overflow-y-auto pr-1",
                                                style: {
                                                    scrollbarWidth: "thin",
                                                    scrollbarColor: "rgba(34,211,238,0.2) transparent"
                                                },
                                                children: activeTasks.length > 0 ? activeTasks.map((task)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-xl p-3",
                                                        style: {
                                                            background: "rgba(255,255,255,0.03)",
                                                            border: "1px solid rgba(255,255,255,0.06)"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "truncate text-xs font-medium",
                                                                style: {
                                                                    color: "#e2f0ff"
                                                                },
                                                                children: task.filename || task.url || task.id
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 670,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between mt-1.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs",
                                                                        style: {
                                                                            color: "rgba(120,160,255,0.5)",
                                                                            fontSize: 10
                                                                        },
                                                                        children: String(task.current_stage || task.stage || task.pipeline_step || "initializing")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 672,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs font-bold",
                                                                        style: {
                                                                            color: "#22d3ee",
                                                                            fontSize: 10
                                                                        },
                                                                        children: [
                                                                            Math.round((task.stage_percent ?? task.pipeline_percent ?? task.progress ?? 0) * 10) / 10,
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/process-system-page.tsx",
                                                                        lineNumber: 675,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 671,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-1 rounded-full mt-1.5 overflow-hidden",
                                                                style: {
                                                                    background: "rgba(255,255,255,0.05)"
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "h-full rounded-full transition-all",
                                                                    style: {
                                                                        width: `${task.stage_percent ?? task.pipeline_percent ?? task.progress ?? 0}%`,
                                                                        background: "linear-gradient(90deg, #22d3ee80, #22d3ee)"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/process-system-page.tsx",
                                                                    lineNumber: 680,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/process-system-page.tsx",
                                                                lineNumber: 679,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, task.id, true, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 665,
                                                        columnNumber: 19
                                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-center py-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                            className: "w-8 h-8 mx-auto mb-2",
                                                            style: {
                                                                color: "rgba(52,211,153,0.3)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 691,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs",
                                                            style: {
                                                                color: "rgba(120,160,255,0.4)"
                                                            },
                                                            children: "No active tasks — system idle"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/process-system-page.tsx",
                                                            lineNumber: 692,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 690,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 663,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 658,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 595,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 510,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-6 lg:grid-cols-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2 rounded-2xl p-5",
                                style: {
                                    background: "rgba(8,16,40,0.80)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    backdropFilter: "blur(20px)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$server$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Server$3e$__["Server"], {
                                                        className: "w-4 h-4",
                                                        style: {
                                                            color: "#f472b6"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 707,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-sm font-bold",
                                                        style: {
                                                            color: "#e2f0ff"
                                                        },
                                                        children: "Live Log Stream"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 708,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 706,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 711,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs",
                                                        style: {
                                                            color: "rgba(52,211,153,0.7)",
                                                            fontSize: 10
                                                        },
                                                        children: "STREAMING"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 712,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 710,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 705,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-1.5 max-h-72 overflow-y-auto pr-1",
                                        style: {
                                            scrollbarWidth: "thin",
                                            scrollbarColor: "rgba(34,211,238,0.2) transparent"
                                        },
                                        children: latestLogs.length > 0 ? latestLogs.map((entry, idx)=>{
                                            const levelColor = entry.level === "ERROR" ? "#f87171" : entry.level === "WARN" ? "#fb923c" : entry.level === "SUCCESS" ? "#34d399" : "#22d3ee";
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3 rounded-lg px-3 py-2",
                                                style: {
                                                    background: "rgba(255,255,255,0.025)",
                                                    borderLeft: `2px solid ${levelColor}60`
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-bold shrink-0 mt-0.5",
                                                        style: {
                                                            color: levelColor,
                                                            minWidth: 44,
                                                            fontSize: 9,
                                                            letterSpacing: "0.08em"
                                                        },
                                                        children: entry.level || "INFO"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 727,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs leading-relaxed",
                                                        style: {
                                                            color: "rgba(200,225,255,0.75)"
                                                        },
                                                        children: entry.msg
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 730,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs shrink-0 ml-auto",
                                                        style: {
                                                            color: "rgba(120,150,200,0.35)",
                                                            fontSize: 9
                                                        },
                                                        children: entry.time
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 731,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, `${entry.time}-${idx}`, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 722,
                                                columnNumber: 19
                                            }, this);
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs py-4 text-center",
                                            style: {
                                                color: "rgba(120,150,200,0.4)"
                                            },
                                            children: "Waiting for live log events..."
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 735,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 715,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 704,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl p-5 space-y-4",
                                style: {
                                    background: "rgba(8,16,40,0.80)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    backdropFilter: "blur(20px)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-sm font-bold",
                                                style: {
                                                    color: "#e2f0ff"
                                                },
                                                children: "System Snapshot"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 743,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>void refreshSystemStatus(),
                                                className: "flex items-center gap-1 px-2 py-1 rounded-lg text-xs",
                                                style: {
                                                    background: "rgba(34,211,238,0.08)",
                                                    border: "1px solid rgba(34,211,238,0.2)",
                                                    color: "#22d3ee"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                                        style: {
                                                            width: 11,
                                                            height: 11
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 749,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Refresh"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 744,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 742,
                                        columnNumber: 13
                                    }, this),
                                    [
                                        {
                                            label: "Integration",
                                            value: systemSummary?.integration_status ? "Online" : "Offline",
                                            color: systemSummary?.integration_status ? "#34d399" : "#f87171",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"]
                                        },
                                        {
                                            label: "GPU Load",
                                            value: `${systemSummary?.metrics?.gpu?.load_percent ?? stats?.gpu_load ?? "--"}%`,
                                            color: "#f87171",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"]
                                        },
                                        {
                                            label: "Community",
                                            value: systemSummary?.community ? "Active" : "Idle",
                                            color: "#818cf8",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
                                        },
                                        {
                                            label: "AI Pulse",
                                            value: "Optimal",
                                            color: "#34d399",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"]
                                        },
                                        {
                                            label: "CPU",
                                            value: `${stats?.cpu ?? "--"}%`,
                                            color: "#22d3ee",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"]
                                        },
                                        {
                                            label: "RAM",
                                            value: `${stats?.ram ?? "--"}%`,
                                            color: "#fb923c",
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"]
                                        }
                                    ].map((item)=>{
                                        const Icon = item.icon;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 py-2",
                                            style: {
                                                borderBottom: "1px solid rgba(255,255,255,0.04)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0",
                                                    style: {
                                                        background: `${item.color}15`,
                                                        border: `1px solid ${item.color}30`
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                        style: {
                                                            width: 13,
                                                            height: 13,
                                                            color: item.color
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 766,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 765,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs",
                                                    style: {
                                                        color: "rgba(140,170,220,0.55)"
                                                    },
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 768,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-auto text-xs font-bold",
                                                    style: {
                                                        color: item.color
                                                    },
                                                    children: item.value
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 769,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, item.label, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 764,
                                            columnNumber: 17
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>void refreshState(),
                                        className: "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all mt-2",
                                        style: {
                                            background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(129,140,248,0.15))",
                                            border: "1px solid rgba(34,211,238,0.3)",
                                            color: "#22d3ee"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                style: {
                                                    width: 14,
                                                    height: 14
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 783,
                                                columnNumber: 15
                                            }, this),
                                            "Full System Scan",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                style: {
                                                    width: 12,
                                                    height: 12
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 785,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 774,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 741,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 701,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 324,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/process-system-page.tsx",
        lineNumber: 303,
        columnNumber: 5
    }, this);
}
_s(ProcessSystemPage, "fqX55/zrfa05YPk8pWTXBkFoBjo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNexus"]
    ];
});
_c = ProcessSystemPage;
var _c;
__turbopack_context__.k.register(_c, "ProcessSystemPage");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$process$2d$system$2d$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/process-system-page.tsx [app-client] (ecmascript)");
"use client";
;
;
function ProcessRoute() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "theme-system",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$process$2d$system$2d$page$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProcessSystemPage"], {}, void 0, false, {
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

//# sourceMappingURL=_201d2ccb._.js.map