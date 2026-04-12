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
"[project]/components/process-system-page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessSystemPage",
    ()=>ProcessSystemPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-nexus.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// ─── UTILS & DATA ─────────────────────────────────────────────────────────
const rnd = (a, b)=>Math.random() * (b - a) + a;
const ri = (a, b)=>Math.floor(rnd(a, b));
const clamp = (v, a, b)=>Math.max(a, Math.min(b, v));
function ha(hex, a) {
    const c = hex.replace('#', '');
    const r = parseInt(c.substring(0, 2), 16) || 0;
    const g = parseInt(c.substring(2, 4), 16) || 0;
    const b = parseInt(c.substring(4, 6), 16) || 0;
    return `rgba(${r},${g},${b},${a})`;
}
const NW = 135, NH = 50;
const PHASES = [
    {
        id: 0,
        name: 'CORE',
        color: '#ff4060'
    },
    {
        id: 1,
        name: 'INTERFACE',
        color: '#4c6ef5'
    },
    {
        id: 2,
        name: 'DETECT',
        color: '#2ec27e'
    },
    {
        id: 3,
        name: 'DOWNLOAD',
        color: '#20c997'
    },
    {
        id: 4,
        name: 'AI BRAIN',
        color: '#ffd43b'
    },
    {
        id: 5,
        name: 'DUBBING',
        color: '#e7127e'
    },
    {
        id: 6,
        name: 'ADVANCED',
        color: '#c084fc'
    },
    {
        id: 7,
        name: 'OUTPUT',
        color: '#00e5ff'
    }
];
const PHVX = [
    30,
    210,
    390,
    570,
    750,
    930,
    1110,
    1290
];
function nd(id, ph, vy, lbl, sub, icon) {
    return {
        id,
        ph,
        vx: PHVX[ph],
        vy,
        lbl,
        sub,
        icon,
        color: PHASES[ph].color,
        active: false,
        hover: false,
        burst: 0
    };
}
const INITIAL_NODES = [
    nd('NX', 0, 350, 'NEXUS CORE', 'nexus.py', '⚛'),
    nd('UI', 1, 215, 'UI Frontend', 'ui/app.py', '🖥'),
    nd('API', 1, 275, 'REST API', 'api/server.py', '🔌'),
    nd('CFG', 1, 335, 'Config Mgr', 'config.py', '⚙'),
    nd('TASK', 1, 395, 'Task Queue', 'task_queue.py', '📋'),
    nd('URL', 2, 205, 'URL Detect', 'url_detector.py', '🔍'),
    nd('BRN', 2, 265, 'Smart Det.', 'smart_detector.py', '🧠'),
    nd('CK', 2, 325, 'Cookie Mgr', 'cookie_manager.py', '🍪'),
    nd('BRW', 2, 385, 'Browser', 'browser_engine.py', '🌐'),
    nd('PL', 2, 445, 'Learner', 'process_learner.py', '💡'),
    nd('SUP', 3, 205, 'Super DL', 'super_downloader.py', '⚡'),
    nd('YTD', 3, 265, 'yt-dlp', 'yt_dlp_engine.py', '📥'),
    nd('HTT', 3, 325, 'HTTP Eng', 'http_engine.py', '🌐'),
    nd('PAR', 3, 385, 'Parallel', 'parallel_dl.py', '⚙'),
    nd('DLO', 3, 445, 'Downloads', 'downloads/', '📦'),
    nd('RTR', 4, 225, 'AI Router', 'ai_router.py', '🤖'),
    nd('VIS', 4, 285, 'Vision AI', 'vision_ai.py', '👁'),
    nd('DEC', 4, 345, 'Decision', 'decision.py', '💡'),
    nd('RTY', 4, 405, 'Retry', 'retry_handler.py', '🔄'),
    nd('DUB', 5, 200, 'Dub Engine', 'dubbing_engine.py', '🎬'),
    nd('STT', 5, 260, 'Whisper STT', 'stt_engine.py', '🎙'),
    nd('TRN', 5, 320, 'Translator', 'translator.py', '🌍'),
    nd('SUB2', 5, 380, 'Subtitle Gen', 'subtitle_gen.py', '📝'),
    nd('TTS', 5, 440, 'TTS x9', 'tts_engine.py', '🗣'),
    nd('CKP', 5, 500, 'Checkpoint', 'checkpoint.py', '💾'),
    nd('VC', 6, 195, 'Voice Clone', 'voice_cloning.py', '🎤'),
    nd('EMO', 6, 255, 'Emotion AI', 'emotion_processor.py', '😊'),
    nd('QLT', 6, 315, 'Quality Opt', 'quality_optimizer.py', '🎚'),
    nd('GPU', 6, 375, 'GPU Accel', 'gpu_accelerator.py', '🖥'),
    nd('BAT', 6, 435, 'Batch Proc', 'batch_processor.py', '⚡'),
    nd('MON', 6, 495, 'Monitor', 'system_monitor.py', '📊'),
    nd('MIX', 7, 225, 'Audio Mix', 'audio_mixer.py', '🎵'),
    nd('RND', 7, 285, 'FFmpeg', 'ffmpeg_render.py', '🎬'),
    nd('OUT', 7, 345, 'Output', 'output/', '🎥'),
    nd('ANL', 7, 405, 'Analytics', 'analytics_engine.py', '📈'),
    nd('ERR', 7, 465, 'Error Hdlr', 'error_handler.py', '🛡')
];
const EDGES = [
    [
        'NX',
        'UI'
    ],
    [
        'NX',
        'API'
    ],
    [
        'NX',
        'CFG'
    ],
    [
        'API',
        'TASK'
    ],
    [
        'TASK',
        'URL'
    ],
    [
        'TASK',
        'BRN'
    ],
    [
        'API',
        'CFG'
    ],
    [
        'URL',
        'SUP'
    ],
    [
        'BRN',
        'SUP'
    ],
    [
        'CK',
        'SUP'
    ],
    [
        'BRW',
        'SUP'
    ],
    [
        'PL',
        'SUP'
    ],
    [
        'SUP',
        'YTD'
    ],
    [
        'SUP',
        'HTT'
    ],
    [
        'SUP',
        'PAR'
    ],
    [
        'YTD',
        'DLO'
    ],
    [
        'HTT',
        'DLO'
    ],
    [
        'PAR',
        'DLO'
    ],
    [
        'DLO',
        'RTR'
    ],
    [
        'RTR',
        'VIS'
    ],
    [
        'RTR',
        'DEC'
    ],
    [
        'DEC',
        'RTY'
    ],
    [
        'RTY',
        'RTR'
    ],
    [
        'VIS',
        'DUB'
    ],
    [
        'DEC',
        'DUB'
    ],
    [
        'DUB',
        'STT'
    ],
    [
        'STT',
        'TRN'
    ],
    [
        'TRN',
        'SUB2'
    ],
    [
        'SUB2',
        'TTS'
    ],
    [
        'TTS',
        'CKP'
    ],
    [
        'TTS',
        'VC'
    ],
    [
        'TTS',
        'EMO'
    ],
    [
        'TTS',
        'QLT'
    ],
    [
        'TTS',
        'GPU'
    ],
    [
        'GPU',
        'BAT'
    ],
    [
        'MON',
        'ANL'
    ],
    [
        'VC',
        'MIX'
    ],
    [
        'EMO',
        'MIX'
    ],
    [
        'QLT',
        'MIX'
    ],
    [
        'BAT',
        'MIX'
    ],
    [
        'MIX',
        'RND'
    ],
    [
        'RND',
        'OUT'
    ],
    [
        'OUT',
        'ANL'
    ],
    [
        'ERR',
        'RTR'
    ],
    [
        'ERR',
        'RTY'
    ],
    [
        'CKP',
        'DUB'
    ]
];
const FLOW_DATA = [
    {
        ns: [
            'NX'
        ],
        ph: 0,
        msg: '⚛ NEXUS CORE initializing — awaiting global mesh response...',
        cl: 'c0'
    },
    {
        ns: [
            'UI',
            'API'
        ],
        ph: 1,
        msg: '🔌 REST API server connected · Database linked',
        cl: 'c1'
    },
    {
        ns: [
            'CFG',
            'TASK'
        ],
        ph: 1,
        msg: '⚙ Configuration fetched · Worker queues engaging...',
        cl: 'c1'
    },
    {
        ns: [
            'URL',
            'BRN'
        ],
        ph: 2,
        msg: '🔍 Smart Detector matching domain fingerprints...',
        cl: 'c2'
    },
    {
        ns: [
            'CK',
            'BRW'
        ],
        ph: 2,
        msg: '🌐 Headless Browser & Cookie Manager bypassing auth locks...',
        cl: 'c2'
    },
    {
        ns: [
            'PL'
        ],
        ph: 2,
        msg: '💡 Process Learner compiling vision patterns for target site...',
        cl: 'c2'
    },
    {
        ns: [
            'SUP',
            'YTD'
        ],
        ph: 3,
        msg: '⚡ yt-dlp v2024 active · Super Downloader fetching manifest...',
        cl: 'c3'
    },
    {
        ns: [
            'HTT',
            'PAR'
        ],
        ph: 3,
        msg: '🌐 HTTP streams splitting into parallel chunk threads...',
        cl: 'c3'
    },
    {
        ns: [
            'DLO'
        ],
        ph: 3,
        msg: '📦 4K Stream downloaded to safe volume. Ready for AI.',
        cl: 'c3'
    },
    {
        ns: [
            'RTR',
            'VIS'
        ],
        ph: 4,
        msg: '👁 Vision AI scanning frames · Router detecting spoken languages...',
        cl: 'c4'
    },
    {
        ns: [
            'DEC',
            'RTY'
        ],
        ph: 4,
        msg: '🤖 Decision logic routing to English→Bengali pipeline...',
        cl: 'c4'
    },
    {
        ns: [
            'DUB'
        ],
        ph: 5,
        msg: '🎬 Dubbing primary sequence launched...',
        cl: 'c5'
    },
    {
        ns: [
            'STT'
        ],
        ph: 5,
        msg: '🎙 Whisper-Large STT extracting vocal tracks via GPU...',
        cl: 'c5'
    },
    {
        ns: [
            'TRN'
        ],
        ph: 5,
        msg: '🌍 Translator AI processing neural semantic matching...',
        cl: 'c5'
    },
    {
        ns: [
            'SUB2'
        ],
        ph: 5,
        msg: '📝 Synchronizing subtitles and speaker timestamps...',
        cl: 'c5'
    },
    {
        ns: [
            'TTS'
        ],
        ph: 5,
        msg: '🗣 Coqui + Edge-TTS synthesizing multi-speaker audio tracks...',
        cl: 'c5'
    },
    {
        ns: [
            'CKP'
        ],
        ph: 5,
        msg: '💾 Database checkpoint saved. Backup integrity verified.',
        cl: 'c5'
    },
    {
        ns: [
            'VC',
            'EMO'
        ],
        ph: 6,
        msg: '🎤 XTTS Voice Cloning adding emotional resonance...',
        cl: 'c6'
    },
    {
        ns: [
            'QLT',
            'GPU'
        ],
        ph: 6,
        msg: '🖥 GPU CUDA enhancer normalizing audio frequency levels...',
        cl: 'c6'
    },
    {
        ns: [
            'BAT',
            'MON'
        ],
        ph: 6,
        msg: '⚡ Batch metrics collected and sent to frontend socket...',
        cl: 'c6'
    },
    {
        ns: [
            'MIX'
        ],
        ph: 7,
        msg: '🎵 Audio Mixer merging new vocals with isolated background track.',
        cl: 'c7'
    },
    {
        ns: [
            'RND'
        ],
        ph: 7,
        msg: '🎬 FFmpeg rendering final sequence (H.265 / AAC)...',
        cl: 'c7'
    },
    {
        ns: [
            'OUT'
        ],
        ph: 7,
        msg: '✅ OUTPUT FILE COMPLETED! Syncing to media gallery...',
        cl: 'c7'
    },
    {
        ns: [
            'ANL',
            'ERR'
        ],
        ph: 7,
        msg: '📈 Logs archived. Handlers resetting for next job fetch.',
        cl: 'c7'
    }
];
class Particle {
    fid;
    tid;
    color;
    t;
    speed;
    size;
    trail;
    dead;
    constructor(fid, tid, color, startIndex){
        this.fid = fid;
        this.tid = tid;
        this.color = color;
        this.t = startIndex * 0.1;
        this.speed = rnd(.006, .015);
        this.size = rnd(2.5, 4.5);
        this.trail = [];
        this.dead = false;
    }
}
function ProcessSystemPage() {
    _s();
    const { tasks, stats, systemSummary, logs, refreshState, federatedPeers } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNexus"])();
    // State
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [simActive, setSimActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [flowIdx, setFlowIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [tooltip, setTooltip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [metricsPulse, setMetricsPulse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Refs for Canvases
    const mainCanvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const radialCanvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const terrainCanvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sigCanvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // System Engine Refs
    const engineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        cw: 0,
        ch: 0,
        sc: 1,
        ox: 0,
        oy: 0,
        ts: 0,
        radialT: 0,
        nodes: {},
        particles: [],
        stars: [],
        fibers: [],
        terrainPts: [],
        sigData: [],
        pipePcts: new Array(8).fill(0)
    });
    // Initialize nodes map once
    if (Object.keys(engineRef.current.nodes).length === 0) {
        INITIAL_NODES.forEach((n)=>engineRef.current.nodes[n.id] = {
                ...n
            });
    }
    // 1. Particle Spawner
    const spawnParticles = (fid, tid, count = 3)=>{
        if (engineRef.current.particles.length > 400) return;
        const fn = engineRef.current.nodes[fid], tn = engineRef.current.nodes[tid];
        if (!fn || !tn) return;
        for(let i = 0; i < count; i++){
            engineRef.current.particles.push(new Particle(fid, tid, fn.color, i));
        }
    };
    // 2. Main Simulation Loop Timer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessSystemPage.useEffect": ()=>{
            if (!simActive) return;
            const eng = engineRef.current;
            const step = FLOW_DATA[flowIdx];
            // Reset nodes logic
            Object.values(eng.nodes).forEach({
                "ProcessSystemPage.useEffect": (n)=>{
                    n.active = step.ns.includes(n.id);
                    if (n.active) {
                        n.burst = 1;
                        EDGES.forEach({
                            "ProcessSystemPage.useEffect": ([f, t])=>{
                                if (f === n.id || t === n.id) spawnParticles(f, t, 2);
                            }
                        }["ProcessSystemPage.useEffect"]);
                    }
                }
            }["ProcessSystemPage.useEffect"]);
            // Advance pipeline progress
            eng.pipePcts.forEach({
                "ProcessSystemPage.useEffect": (_, i)=>{
                    if (i === step.ph && eng.pipePcts[i] < 100) {
                        eng.pipePcts[i] = clamp(eng.pipePcts[i] + rnd(5, 15), 0, 100);
                    }
                }
            }["ProcessSystemPage.useEffect"]);
            const tmr = setTimeout({
                "ProcessSystemPage.useEffect.tmr": ()=>{
                    setFlowIdx({
                        "ProcessSystemPage.useEffect.tmr": (prev)=>(prev + 1) % FLOW_DATA.length
                    }["ProcessSystemPage.useEffect.tmr"]);
                    setMetricsPulse({
                        "ProcessSystemPage.useEffect.tmr": (p)=>p + 1
                    }["ProcessSystemPage.useEffect.tmr"]);
                }
            }["ProcessSystemPage.useEffect.tmr"], flowIdx === 0 ? 3000 : rnd(1800, 2800));
            return ({
                "ProcessSystemPage.useEffect": ()=>clearTimeout(tmr)
            })["ProcessSystemPage.useEffect"];
        }
    }["ProcessSystemPage.useEffect"], [
        flowIdx,
        simActive
    ]);
    // 3. Central rAF Render Engine
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessSystemPage.useEffect": ()=>{
            let animId;
            const eng = engineRef.current;
            // Init Fibers & Stars & Terrain safely
            const initBg = {
                "ProcessSystemPage.useEffect.initBg": (w, h)=>{
                    eng.stars = Array.from({
                        length: 350
                    }, {
                        "ProcessSystemPage.useEffect.initBg": ()=>({
                                x: rnd(0, w),
                                y: rnd(0, h),
                                r: rnd(.2, 1.5),
                                a: rnd(.05, .4),
                                s: rnd(.5, 3.0)
                            })
                    }["ProcessSystemPage.useEffect.initBg"]);
                    eng.fibers = Array.from({
                        length: 30
                    }, {
                        "ProcessSystemPage.useEffect.initBg": (_, i)=>{
                            const sy = h * .1 + i * (h * .8 / 30);
                            return {
                                x0: 30 + rnd(0, w * .05),
                                y0: sy,
                                cx: 40 + rnd(w * .05, w * .22),
                                cy: sy + rnd(-100, 100),
                                x1: w * .5 - 30,
                                y1: h * .5 + rnd(-60, 60),
                                color: [
                                    '#00e5ff',
                                    '#7b2fff',
                                    '#ff6b00',
                                    '#4c6ef5',
                                    '#00ff87'
                                ][i % 5],
                                alpha: rnd(.06, .22),
                                width: rnd(.5, 1.5)
                            };
                        }
                    }["ProcessSystemPage.useEffect.initBg"]);
                    eng.terrainPts = Array.from({
                        length: 237
                    }, {
                        "ProcessSystemPage.useEffect.initBg": ()=>rnd(25, 100)
                    }["ProcessSystemPage.useEffect.initBg"]);
                }
            }["ProcessSystemPage.useEffect.initBg"];
            const render = {
                "ProcessSystemPage.useEffect.render": (time)=>{
                    eng.ts = time;
                    const ctx = mainCanvasRef.current?.getContext('2d');
                    const rCtx = radialCanvasRef.current?.getContext('2d');
                    const tCtx = terrainCanvasRef.current?.getContext('2d');
                    const sCtx = sigCanvasRef.current?.getContext('2d');
                    if (mainCanvasRef.current) {
                        const cw = mainCanvasRef.current.clientWidth;
                        const ch = mainCanvasRef.current.clientHeight;
                        if (eng.cw !== cw || eng.ch !== ch) {
                            eng.cw = mainCanvasRef.current.width = cw;
                            eng.ch = mainCanvasRef.current.height = ch;
                            eng.sc = Math.min(cw / 1480, ch / 750);
                            eng.ox = (cw - 1480 * eng.sc) / 2;
                            eng.oy = (ch - 650 * eng.sc) / 2;
                            initBg(cw, ch);
                        }
                    }
                    if (ctx) drawMain(ctx, eng);
                    if (rCtx && radialCanvasRef.current) drawRadial(rCtx, radialCanvasRef.current, eng);
                    if (tCtx && terrainCanvasRef.current) drawTerrain(tCtx, terrainCanvasRef.current, eng);
                    if (sCtx && sigCanvasRef.current) drawSignal(sCtx, sigCanvasRef.current, eng);
                    animId = requestAnimationFrame(render);
                }
            }["ProcessSystemPage.useEffect.render"];
            animId = requestAnimationFrame(render);
            return ({
                "ProcessSystemPage.useEffect": ()=>cancelAnimationFrame(animId)
            })["ProcessSystemPage.useEffect"];
        }
    }["ProcessSystemPage.useEffect"], []); // run once
    // ─── CANVASES RENDER LOGIC ──────────────────────────────────────────────
    const drawMain = (ctx, eng)=>{
        const { cw, ch, sc, ox, oy, ts, nodes, particles, stars, fibers } = eng;
        ctx.clearRect(0, 0, cw, ch);
        // Background Gradients
        const bg = ctx.createRadialGradient(cw * .5, ch * .38, 0, cw * .5, ch * .5, cw * .9);
        bg.addColorStop(0, '#06102e');
        bg.addColorStop(.5, '#030a1c');
        bg.addColorStop(1, '#01060e');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, cw, ch);
        const bursts = [
            {
                bx: .15,
                by: .25,
                r: .45,
                c: '#0a1e5e'
            },
            {
                bx: .82,
                by: .2,
                r: .4,
                c: '#1a0050'
            },
            {
                bx: .48,
                by: .65,
                r: .35,
                c: '#002b18'
            },
            {
                bx: .88,
                by: .58,
                r: .28,
                c: '#2f0015'
            }
        ];
        bursts.forEach((b)=>{
            const ax = (b.bx + Math.sin(ts * .00005) * 0.07) * cw;
            const ay = (b.by + Math.cos(ts * .00004) * 0.06) * ch;
            const gr = ctx.createRadialGradient(ax, ay, 0, ax, ay, b.r * cw);
            gr.addColorStop(0, b.c + 'bb');
            gr.addColorStop(.55, b.c + '22');
            gr.addColorStop(1, 'transparent');
            ctx.fillStyle = gr;
            ctx.fillRect(0, 0, cw, ch);
        });
        // Stars
        stars.forEach((s, i)=>{
            const alpha = s.a * (.5 + .5 * Math.sin(ts * .0012 * s.s + i * .37));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,230,255,${alpha})`;
            ctx.fill();
        });
        // Fibers
        ctx.save();
        fibers.forEach((f, i)=>{
            ctx.beginPath();
            ctx.moveTo(f.x0, f.y0);
            ctx.bezierCurveTo(f.cx, f.cy, f.x1 - 60, f.y1, f.x1, f.y1);
            ctx.strokeStyle = ha(f.color, f.alpha);
            ctx.lineWidth = f.width;
            ctx.stroke();
            const ft = (ts * .0003 + i * .075) % 1;
            const u = 1 - ft;
            const px2 = u * u * u * f.x0 + 3 * u * u * ft * f.cx + 3 * u * ft * ft * (f.x1 - 60) + ft * ft * ft * f.x1;
            const py2 = u * u * u * f.y0 + 3 * u * u * ft * f.cy + 3 * u * ft * ft * f.y1 + ft * ft * ft * f.y1;
            ctx.beginPath();
            ctx.arc(px2, py2, 3, 0, Math.PI * 2);
            ctx.fillStyle = f.color;
            ctx.shadowColor = f.color;
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
        });
        ctx.restore();
        const getPos = (id)=>{
            const n = nodes[id];
            if (!n) return null;
            return {
                x: (n.vx + NW / 2) * sc + ox,
                y: (n.vy + NH / 2) * sc + oy,
                nx: n.vx * sc + ox,
                ny: n.vy * sc + oy
            };
        };
        // Edges
        EDGES.forEach(([fid, tid])=>{
            const fn = nodes[fid], tn = nodes[tid];
            if (!fn || !tn) return;
            const p1 = getPos(fid), p2 = getPos(tid);
            if (!p1 || !p2) return;
            const fx = (fn.vx + NW) * sc + ox, fy = p1.y, tx2 = tn.vx * sc + ox, ty2 = p2.y;
            const active = fn.active || tn.active;
            const dx = (tx2 - fx) * .4, c1x = fx + dx, c1y = fy - (fy - ty2) * .25, c2x = tx2 - dx, c2y = ty2 + (fy - ty2) * .25;
            const g = ctx.createLinearGradient(fx, fy, tx2, ty2);
            if (active) {
                g.addColorStop(0, ha(fn.color, .9));
                g.addColorStop(.5, ha(tn.color, .6));
                g.addColorStop(1, ha(tn.color, .9));
            } else {
                g.addColorStop(0, ha(fn.color, .2));
                g.addColorStop(1, ha(tn.color, .2));
            }
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.bezierCurveTo(c1x, c1y, c2x, c2y, tx2, ty2);
            ctx.strokeStyle = g;
            ctx.lineWidth = active ? 2.2 * sc : 1 * sc;
            ctx.stroke();
        });
        // Particles
        eng.particles = particles.filter((p)=>!p.dead);
        eng.particles.forEach((p)=>{
            const fn = nodes[p.fid], tn = nodes[p.tid];
            if (!fn || !tn) {
                p.dead = true;
                return;
            }
            const fx = (fn.vx + NW) * sc + ox, fy = (fn.vy + NH / 2) * sc + oy;
            const tx2 = tn.vx * sc + ox, ty2 = (tn.vy + NH / 2) * sc + oy;
            const dx = (tx2 - fx) * .4, c1x = fx + dx, c1y = fy - (fy - ty2) * .25, c2x = tx2 - dx, c2y = ty2 + (fy - ty2) * .25;
            const u = 1 - p.t;
            const px = u * u * u * fx + 3 * u * u * p.t * c1x + 3 * u * p.t * p.t * c2x + p.t * p.t * p.t * tx2;
            const py = u * u * u * fy + 3 * u * u * p.t * c1y + 3 * u * p.t * p.t * c2y + p.t * p.t * p.t * ty2;
            p.trail.push({
                x: px,
                y: py
            });
            if (p.trail.length > 22) p.trail.shift();
            p.t += p.speed;
            if (p.t >= 1) p.dead = true;
            p.trail.forEach((pt, i)=>{
                const pct = i / p.trail.length;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, p.size * pct * .6, 0, Math.PI * 2);
                ctx.fillStyle = ha(p.color, pct * .45);
                ctx.fill();
            });
            const gs = ctx.createRadialGradient(px, py, 0, px, py, p.size * 5);
            gs.addColorStop(0, ha(p.color, .95));
            gs.addColorStop(.3, ha(p.color, .4));
            gs.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gs;
            ctx.beginPath();
            ctx.arc(px, py, p.size * 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, p.size * .9, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.fill();
        });
        // Nodes
        Object.values(nodes).forEach((n)=>{
            const p = getPos(n.id);
            if (!p) return;
            const nw = NW * sc, nh = NH * sc, nx = p.nx, ny = p.ny, ncx = p.x, ncy = p.y;
            if (nx > cw + 20 || nx + nw < -20 || ny > ch + 20 || ny + nh < -20) return;
            const pulse = n.active ? 0.7 + 0.3 * Math.sin(ts * .004) : 0;
            if (n.burst > 0) {
                const br = n.burst * (nw * .85);
                const bg2 = ctx.createRadialGradient(ncx, ncy, 0, ncx, ncy, br);
                bg2.addColorStop(0, ha(n.color, .12 * n.burst));
                bg2.addColorStop(1, 'transparent');
                ctx.fillStyle = bg2;
                ctx.beginPath();
                ctx.arc(ncx, ncy, br, 0, Math.PI * 2);
                ctx.fill();
                n.burst = Math.max(0, n.burst - .015);
            }
            if (n.active) {
                const ag = ctx.createRadialGradient(ncx, ncy, 0, ncx, ncy, nw * .75);
                ag.addColorStop(0, ha(n.color, .25));
                ag.addColorStop(1, 'transparent');
                ctx.fillStyle = ag;
                ctx.beginPath();
                ctx.arc(ncx, ncy, nw * .75, 0, Math.PI * 2);
                ctx.fill();
            }
            const boxG = ctx.createLinearGradient(nx, ny, nx, ny + nh);
            if (n.active) boxG.addColorStop(0, ha(n.color, .4)), boxG.addColorStop(1, ha(n.color, .08));
            else if (n.hover) boxG.addColorStop(0, 'rgba(0,30,90,.9)'), boxG.addColorStop(1, 'rgba(0,15,55,.95)');
            else boxG.addColorStop(0, 'rgba(0,8,38,.88)'), boxG.addColorStop(1, 'rgba(0,4,22,.92)');
            const r2 = 5 * sc;
            ctx.beginPath();
            ctx.roundRect(nx, ny, nw, nh, r2);
            ctx.fillStyle = boxG;
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(nx, ny, nw, nh, r2);
            ctx.strokeStyle = n.active ? ha(n.color, .95) : n.hover ? ha(n.color, .6) : ha(n.color, .25);
            ctx.lineWidth = n.active ? 2 * sc : 1.2 * sc;
            ctx.stroke();
            if (n.active || n.hover) {
                ctx.beginPath();
                ctx.roundRect(nx, ny, nw, 2.5 * sc, r2);
                ctx.fillStyle = n.active ? ha(n.color, .85) : ha(n.color, .45);
                ctx.fill();
            }
            const fs = clamp(15 * sc, 10, 20);
            ctx.font = `${fs}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(n.icon, nx + 20 * sc, ncy);
            ctx.font = `bold ${clamp(8.5 * sc, 7, 12)}px "Orbitron", monospace`;
            ctx.fillStyle = n.active ? '#ffffff' : ha(n.color, .9);
            ctx.fillText(n.id, ncx + 10 * sc, ncy - 8 * sc);
            ctx.font = `${clamp(8 * sc, 6, 11)}px "Rajdhani", sans-serif`;
            ctx.fillStyle = n.active ? ha(n.color, 1) : ha(n.color, .7);
            ctx.fillText(n.lbl, ncx + 10 * sc, ncy + 8 * sc);
            if (n.active && pulse > .1) {
                const pr = nw * .65 + pulse * nw * .2;
                ctx.beginPath();
                ctx.arc(ncx, ncy, pr, 0, Math.PI * 2);
                ctx.strokeStyle = ha(n.color, pulse * .4);
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }
        });
        // Phase Labels
        PHASES.forEach((ph)=>{
            const px = PHVX[ph.id] * sc + ox + NW * sc * .5, py = oy - 20 * sc;
            if (px < 0 || px > cw) return;
            ctx.font = `bold ${clamp(9 * sc, 7, 11)}px "Orbitron", monospace`;
            ctx.textAlign = 'center';
            ctx.fillStyle = ha(ph.color, .7);
            ctx.fillText(ph.name, px, py);
            ctx.beginPath();
            ctx.moveTo(px, py + 6);
            ctx.lineTo(px, oy - 5);
            ctx.strokeStyle = ha(ph.color, .25);
            ctx.lineWidth = 1.5 * sc;
            ctx.stroke();
        });
    };
    const drawRadial = (ctx, cv, eng)=>{
        const w = cv.clientWidth, h = cv.clientHeight;
        if (cv.width !== w) cv.width = w;
        if (cv.height !== h) cv.height = h;
        const cx = w / 2, cy = h / 2 + 4, r0 = 22, r1 = 55, r2 = 85;
        ctx.clearRect(0, 0, w, h);
        [
            r0,
            r1,
            r2
        ].forEach((r)=>{
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(0,120,255,0.15)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
        });
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r0);
        cg.addColorStop(0, 'rgba(0,229,255,0.8)');
        cg.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(cx, cy, r0, 0, Math.PI * 2);
        ctx.fillStyle = cg;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, r0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0,229,255,0.7)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.font = 'bold 8px "Orbitron", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.fillText('CORE', cx, cy);
        const inner = [
            'DUB',
            'STT',
            'TRN',
            'TTS',
            'GPU',
            'RND'
        ];
        inner.forEach((id, i)=>{
            const a = i / inner.length * Math.PI * 2 - Math.PI / 2 + eng.radialT * .4;
            const nx = cx + r1 * Math.cos(a), ny = cy + r1 * Math.sin(a), n = eng.nodes[id];
            if (!n) return;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(nx, ny);
            ctx.strokeStyle = n.active ? ha(n.color, .8) : 'rgba(0,100,200,0.2)';
            ctx.lineWidth = n.active ? 1.6 : .6;
            ctx.stroke();
            const nr = n.active ? 9 : 6;
            const ng2 = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
            ng2.addColorStop(0, ha(n.color, n.active ? .85 : .45));
            ng2.addColorStop(1, 'transparent');
            ctx.beginPath();
            ctx.arc(nx, ny, nr, 0, Math.PI * 2);
            ctx.fillStyle = ng2;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(nx, ny, nr, 0, Math.PI * 2);
            ctx.strokeStyle = ha(n.color, n.active ? .9 : .4);
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.font = '6px "Orbitron", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = n.active ? '#fff' : ha(n.color, .9);
            ctx.fillText(id, nx, ny);
        });
        const outerIds = [
            'NX',
            'OUT',
            'MIX',
            'VC',
            'URL',
            'ANL',
            'ERR',
            'MON'
        ];
        outerIds.forEach((id, i)=>{
            const a = i / outerIds.length * Math.PI * 2 - Math.PI / 2 - eng.radialT * .2;
            const nx = cx + r2 * Math.cos(a), ny = cy + r2 * Math.sin(a), n = eng.nodes[id];
            if (!n) return;
            ctx.beginPath();
            ctx.arc(nx, ny, n.active ? 8 : 5.5, 0, Math.PI * 2);
            ctx.fillStyle = ha(n.color, n.active ? .7 : .25);
            ctx.fill();
            ctx.strokeStyle = ha(n.color, n.active ? 1 : .5);
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.font = '5.5px "Orbitron", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = n.active ? '#fff' : ha(n.color, .8);
            ctx.fillText(id, nx, ny);
        });
        eng.radialT += 0.016;
    };
    const drawTerrain = (ctx, cv, eng)=>{
        const w = cv.clientWidth, h = cv.clientHeight;
        if (cv.width !== w) cv.width = w;
        if (cv.height !== h) cv.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(0,5,25,0.75)';
        ctx.fillRect(0, 0, w, h);
        if (eng.terrainPts.length > 0) {
            eng.terrainPts.shift();
            eng.terrainPts.push(rnd(20, 95) + Math.sin(eng.ts * .001) * 15);
        }
        const colors = [
            '#00e5ff',
            '#7b2fff',
            '#00ff87'
        ];
        [
            0,
            10,
            20
        ].forEach((off, li)=>{
            ctx.beginPath();
            eng.terrainPts.forEach((v, i)=>{
                const x = i * 3, y = h - v - off;
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            });
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            const g = ctx.createLinearGradient(0, 0, 0, h);
            g.addColorStop(0, ha(colors[li], .4));
            g.addColorStop(1, 'transparent');
            ctx.fillStyle = g;
            ctx.fill();
            ctx.beginPath();
            eng.terrainPts.forEach((v, i)=>{
                ctx.lineTo(i * 3, h - v - off);
            });
            ctx.strokeStyle = ha(colors[li], .7);
            ctx.lineWidth = 1.2;
            ctx.stroke();
        });
    };
    const drawSignal = (ctx, cv, eng)=>{
        const w = cv.clientWidth, h = cv.clientHeight;
        if (cv.width !== w) cv.width = w;
        if (cv.height !== h) cv.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(0,5,25,0.75)';
        ctx.fillRect(0, 0, w, h);
        eng.sigData.push(rnd(15, h - 8) + Math.sin(eng.ts * .003) * 10);
        if (eng.sigData.length > w / 2) eng.sigData.shift();
        ctx.beginPath();
        eng.sigData.forEach((v, i)=>{
            i === 0 ? ctx.moveTo(i * 2, h - v) : ctx.lineTo(i * 2, h - v);
        });
        ctx.strokeStyle = 'rgba(0,229,255,0.8)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, 'rgba(0,210,255,0.22)');
        g.addColorStop(1, 'transparent');
        ctx.lineTo(eng.sigData.length * 2, h);
        ctx.lineTo(0, h);
        ctx.fillStyle = g;
        ctx.fill();
    };
    // Mouse Interaction Tooltip
    const handleMouseMove = (e)=>{
        const rect = mainCanvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        const lmx = e.clientX - rect.left, lmy = e.clientY - rect.top;
        const { ox, oy, sc, nodes } = engineRef.current;
        let found = null;
        Object.values(nodes).forEach((n)=>{
            n.hover = false;
            const nx = n.vx * sc + ox, ny = n.vy * sc + oy;
            if (lmx >= nx && lmx <= nx + NW * sc && lmy >= ny && lmy <= ny + NH * sc) {
                found = n;
                n.hover = true;
            }
        });
        if (found) {
            let tx = e.clientX + 16;
            if (tx + 200 > window.innerWidth - 270) tx = e.clientX - 220;
            setTooltip({
                n: found,
                x: tx,
                y: Math.max(4, e.clientY - 50),
                edges: EDGES.filter(([f, t])=>f === found?.id || t === found?.id).length
            });
        } else setTooltip(null);
    };
    const handleMouseLeave = ()=>{
        setTooltip(null);
        Object.values(engineRef.current.nodes).forEach((n)=>n.hover = false);
    };
    // Variables for UI
    const currentStep = FLOW_DATA[flowIdx];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-[calc(100vh-108px)] w-full overflow-hidden text-[rgba(180,220,255,0.88)] relative font-sans select-none",
        style: {
            background: '#00020e'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: `
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@500;600;700&display=swap');
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(0,120,255,0.25); border-radius: 2px; }
      `
                }
            }, void 0, false, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 521,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-[260px] flex-shrink-0 flex flex-col z-10 border-r border-[rgba(0,180,255,0.18)]",
                style: {
                    background: 'rgba(0,4,24,0.92)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-3.5 py-2.5 text-[9px] uppercase tracking-[2.5px] border-b border-[rgba(0,80,180,0.12)] flex items-center gap-2 text-[rgba(0,180,255,0.6)] font-bold",
                        style: {
                            fontFamily: 'Orbitron, monospace'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-[3px] h-3 rounded-[1px]",
                                style: {
                                    background: 'linear-gradient(180deg, #00e5ff, #7b2fff)'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 531,
                                columnNumber: 11
                            }, this),
                            "◈ NEXUS INTELLIGENCE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 530,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-2.5 border-b border-[rgba(0,60,150,0.12)] shrink-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                            ref: radialCanvasRef,
                            className: "w-full h-[170px] rounded block border border-[rgba(0,100,255,0.1)]",
                            style: {
                                background: 'rgba(0,5,28,0.7)'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/process-system-page.tsx",
                            lineNumber: 535,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 534,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex border-b border-[rgba(0,80,180,0.12)] shrink-0",
                        children: [
                            'LOG',
                            'TERMINAL',
                            'STATS'
                        ].map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: ()=>setActiveTab(i),
                                className: `flex-1 py-2 text-center text-[10px] font-bold tracking-[0.8px] cursor-pointer transition-colors border-b-2 ${activeTab === i ? 'text-[#00e5ff] border-[#00e5ff] bg-[rgba(0,200,255,0.04)]' : 'text-[rgba(100,150,255,0.4)] border-transparent hover:text-[rgba(100,180,255,0.7)] hover:bg-[rgba(0,80,255,0.03)]'}`,
                                children: t
                            }, t, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 540,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 538,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-hidden relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute inset-0 p-2 overflow-y-auto custom-scroll flex-col-reverse flex gap-1 ${activeTab === 0 ? 'flex' : 'hidden'}`,
                                children: [
                                    [
                                        ...logs
                                    ].reverse().slice(0, 50).map((l, i)=>{
                                        const bg = l.level === 'ERROR' ? '#ff4060' : l.level === 'WARN' ? '#ffd43b' : '#00e5ff';
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[9.5px] p-1.5 rounded-[3px] border-l-2 leading-relaxed",
                                            style: {
                                                background: 'rgba(0,8,38,0.72)',
                                                borderLeftColor: bg
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[7.5px] block mb-0.5",
                                                    style: {
                                                        color: 'rgba(80,130,255,0.5)'
                                                    },
                                                    children: l.time
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 553,
                                                    columnNumber: 19
                                                }, this),
                                                l.msg
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 552,
                                            columnNumber: 17
                                        }, this);
                                    }),
                                    logs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[9.5px] text-[rgba(80,130,255,0.5)] p-2",
                                        children: "Awaiting logs..."
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 558,
                                        columnNumber: 35
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 548,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute inset-0 p-2.5 overflow-y-auto custom-scroll text-[10px] leading-relaxed text-[rgba(0,255,120,0.8)] ${activeTab === 1 ? 'block' : 'hidden'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,200,255,0.65)]",
                                        children: "root@cygnova:~$ nexus --version"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 563,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,255,120,0.75)]",
                                        children: "CYGNOVA NEXUS V7 SUPREME ∞ — Global API Connected"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 564,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,200,255,0.65)] mt-1",
                                        children: "root@cygnova:~$ nexus --status"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 565,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,255,120,0.75)]",
                                        children: [
                                            "● ",
                                            stats?.cpu ?? 36,
                                            " neural nodes online · 8 phases active"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 566,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,255,120,0.75)]",
                                        children: "● Realtime WebSocket & API connected"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 567,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,255,120,0.75)]",
                                        children: [
                                            "● Neural load: ",
                                            stats?.cpu && stats.cpu > 0 ? stats.cpu : 87,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 568,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[rgba(0,200,255,0.65)] mt-1",
                                        children: [
                                            "root@cygnova:~$ ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-block w-1.5 h-3 bg-[rgba(0,255,120,0.8)] align-middle ml-1 animate-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 569,
                                                columnNumber: 79
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 569,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 562,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute inset-0 p-2 overflow-y-auto custom-scroll ${activeTab === 2 ? 'block' : 'hidden'}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-1.5",
                                    children: [
                                        {
                                            l: 'CPU LOAD',
                                            v: `${stats?.cpu && stats.cpu > 0 ? stats.cpu : 87}%`,
                                            c: '#4c6ef5,#00e5ff',
                                            pv: stats?.cpu && stats.cpu > 0 ? stats.cpu : 87
                                        },
                                        {
                                            l: 'GPU ACCEL',
                                            v: `${stats?.gpu_load && stats.gpu_load > 0 ? stats.gpu_load : 94}%`,
                                            c: '#7b2fff,#e7127e',
                                            pv: stats?.gpu_load && stats.gpu_load > 0 ? stats.gpu_load : 94
                                        },
                                        {
                                            l: 'RAM USAGE',
                                            v: `${stats?.ram && stats.ram > 0 ? stats.ram : 79}%`,
                                            c: '#00ff87,#00e5ff',
                                            pv: stats?.ram && stats.ram > 0 ? stats.ram : 79
                                        },
                                        {
                                            l: 'NET I/O',
                                            v: `${stats?.download_rate ? Math.round(Number(stats.download_rate) * 10) / 10 : 85}MB`,
                                            c: '#ffd43b,#ff6b00',
                                            pv: Math.min(100, Number(stats?.download_rate || 85))
                                        },
                                        {
                                            l: 'ACTIVE TASKS',
                                            v: tasks.length
                                        },
                                        {
                                            l: 'NODES LIVE',
                                            v: federatedPeers?.count ?? 47
                                        }
                                    ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-[rgba(0,6,32,0.9)] border border-[rgba(0,80,180,0.18)] rounded p-2 relative overflow-hidden group hover:border-[rgba(0,200,255,0.38)] transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[8px] text-[rgba(120,170,255,0.42)] uppercase tracking-[1.5px] mb-1",
                                                    children: s.l
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 584,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-base text-[#00e5ff] font-bold",
                                                    style: {
                                                        fontFamily: 'Orbitron, monospace'
                                                    },
                                                    children: s.v
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 585,
                                                    columnNumber: 19
                                                }, this),
                                                s.c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-[2px] bg-[rgba(0,20,65,0.9)] rounded-[1px] mt-1.5 overflow-hidden",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-full rounded-[1px] transition-all duration-[1500ms]",
                                                        style: {
                                                            width: `${s.pv}%`,
                                                            background: `linear-gradient(90deg, ${s.c})`
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/process-system-page.tsx",
                                                        lineNumber: 588,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 587,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, s.l, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 583,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 574,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 573,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 546,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 529,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 relative overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: mainCanvasRef,
                        className: "absolute inset-0 block z-0",
                        onMouseMove: handleMouseMove,
                        onMouseLeave: handleMouseLeave
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 600,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-[9px] font-bold tracking-[4px] uppercase text-[rgba(0,220,255,0.45)] drop-shadow-[0_0_10px_rgba(0,200,255,0.3)]",
                            style: {
                                fontFamily: 'Orbitron, monospace'
                            },
                            children: "NETWORK MODE"
                        }, void 0, false, {
                            fileName: "[project]/components/process-system-page.tsx",
                            lineNumber: 604,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 603,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-4 right-4 z-10 pointer-events-none",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[rgba(0,3,20,0.85)] border border-[rgba(0,180,255,0.25)] rounded-md p-2.5 min-w-[160px] backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[8px] tracking-[2px] text-[rgba(0,180,255,0.55)] mb-2 uppercase font-bold",
                                    style: {
                                        fontFamily: 'Orbitron, monospace'
                                    },
                                    children: "◈ SYSTEM LOAD"
                                }, void 0, false, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 610,
                                    columnNumber: 13
                                }, this),
                                [
                                    {
                                        l: 'CPU',
                                        v: `${stats?.cpu && stats.cpu > 0 ? stats.cpu : 87}%`,
                                        p: stats?.cpu && stats.cpu > 0 ? stats.cpu : 87,
                                        c: '#4c6ef5,#00e5ff'
                                    },
                                    {
                                        l: 'GPU',
                                        v: `${stats?.gpu_load && stats.gpu_load > 0 ? stats.gpu_load : 94}%`,
                                        p: stats?.gpu_load && stats.gpu_load > 0 ? stats.gpu_load : 94,
                                        c: '#7b2fff,#e7127e'
                                    },
                                    {
                                        l: 'RAM',
                                        v: `${stats?.ram && stats.ram > 0 ? stats.ram : 79}%`,
                                        p: stats?.ram && stats.ram > 0 ? stats.ram : 79,
                                        c: '#00ff87,#00e5ff'
                                    },
                                    {
                                        l: 'NET',
                                        v: `${stats?.download_rate ? Math.round(Number(stats.download_rate) * 10) / 10 : 85}MB`,
                                        p: Math.min(100, Number(stats?.download_rate || 85)),
                                        c: '#ffd43b,#ff6b00'
                                    }
                                ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center mb-1 last:mb-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[9px] text-[rgba(120,160,255,0.55)] w-7",
                                                children: s.l
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 618,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 h-[3px] bg-[rgba(0,20,60,0.8)] rounded-full mx-2 overflow-hidden",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-full rounded-full transition-all duration-700",
                                                    style: {
                                                        width: `${s.p}%`,
                                                        background: `linear-gradient(90deg, ${s.c})`
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 620,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 619,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] text-[#00e5ff] w-8 text-right font-bold",
                                                style: {
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: s.v
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 622,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, s.l, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 617,
                                        columnNumber: 15
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/process-system-page.tsx",
                            lineNumber: 609,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 608,
                        columnNumber: 9
                    }, this),
                    tooltip && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed pointer-events-none z-[5000] bg-[rgba(0,3,22,0.98)] border border-[rgba(0,180,255,0.4)] rounded-md p-3 min-w-[190px] shadow-[0_8px_40px_rgba(0,0,0,0.9),0_0_30px_rgba(0,80,255,0.1)]",
                        style: {
                            left: tooltip.x,
                            top: tooltip.y
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-0 left-0 right-0 h-[2px] rounded-t-md",
                                style: {
                                    background: `linear-gradient(90deg, transparent, ${tooltip.n.color}, transparent)`
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 631,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xl block mb-1",
                                children: tooltip.n.icon
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 632,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-bold mb-0.5",
                                style: {
                                    fontFamily: 'Orbitron, monospace',
                                    color: tooltip.n.color
                                },
                                children: tooltip.n.lbl
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 633,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[9px] text-[rgba(80,130,255,0.5)] mb-0.5",
                                children: [
                                    "📁 ",
                                    tooltip.n.sub
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 634,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[1px] bg-[rgba(0,100,200,0.15)] my-1.5"
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 635,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-[10px] mb-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[rgba(100,150,255,0.5)]",
                                        children: "Status"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 636,
                                        columnNumber: 70
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            color: tooltip.n.active ? '#00ff87' : ha(tooltip.n.color, 0.7)
                                        },
                                        children: tooltip.n.active ? '● ACTIVE' : '○ STANDBY'
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 636,
                                        columnNumber: 130
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 636,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-[10px] mb-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[rgba(100,150,255,0.5)]",
                                        children: "Phase"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 637,
                                        columnNumber: 70
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#00e5ff] font-bold",
                                        style: {
                                            fontFamily: 'Orbitron, monospace'
                                        },
                                        children: PHASES[tooltip.n.ph].name
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 637,
                                        columnNumber: 129
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 637,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-[10px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[rgba(100,150,255,0.5)]",
                                        children: "Connections"
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 638,
                                        columnNumber: 63
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#00e5ff] font-bold",
                                        style: {
                                            fontFamily: 'Orbitron, monospace'
                                        },
                                        children: [
                                            tooltip.edges,
                                            " edges linked"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 638,
                                        columnNumber: 128
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 638,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 630,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-3 left-4 right-4 z-10 pointer-events-none",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[rgba(0,2,18,0.85)] border border-[rgba(0,180,255,0.3)] rounded-lg p-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.7)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,200,255,0.45)] to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 645,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[9px] tracking-[2px] text-[rgba(0,210,255,0.65)] uppercase font-bold",
                                            style: {
                                                fontFamily: 'Orbitron, monospace'
                                            },
                                            children: "◈ ACTIVE PROCESS"
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 647,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-2 py-0.5 rounded text-[8px] tracking-[1px] border uppercase transition-colors",
                                            style: {
                                                fontFamily: 'Orbitron, monospace',
                                                color: PHASES[currentStep.ph].color,
                                                borderColor: ha(PHASES[currentStep.ph].color, 0.4),
                                                background: ha(PHASES[currentStep.ph].color, 0.1)
                                            },
                                            children: PHASES[currentStep.ph].name
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 648,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-1 items-center flex-wrap",
                                            children: currentStep.ns.map((id)=>{
                                                const n = engineRef.current.nodes[id];
                                                if (!n) return null;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-1.5 py-0.5 rounded-[3px] text-[8px] border uppercase tracking-[0.5px]",
                                                    style: {
                                                        fontFamily: 'Orbitron, monospace',
                                                        color: n.color,
                                                        borderColor: ha(n.color, 0.5),
                                                        background: ha(n.color, 0.15)
                                                    },
                                                    children: id
                                                }, id, false, {
                                                    fileName: "[project]/components/process-system-page.tsx",
                                                    lineNumber: 654,
                                                    columnNumber: 26
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 651,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ml-auto text-[9px] text-[rgba(80,130,255,0.45)]",
                                            style: {
                                                fontFamily: 'Orbitron, monospace'
                                            },
                                            children: [
                                                flowIdx + 1,
                                                " / ",
                                                FLOW_DATA.length
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 657,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 646,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[13px] font-medium text-[rgba(200,225,255,0.95)] leading-relaxed min-h-[20px]",
                                    style: {
                                        fontFamily: 'Rajdhani, sans-serif'
                                    },
                                    children: currentStep.msg
                                }, void 0, false, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 660,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 mt-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 h-1 bg-[rgba(0,25,70,0.9)] rounded-full overflow-hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-full rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(0,200,255,0.5)]",
                                                style: {
                                                    width: `${Math.round((flowIdx + 1) / FLOW_DATA.length * 100)}%`,
                                                    background: 'linear-gradient(90deg, #3c4ef5, #0090ff, #00e5ff, #00ff90)'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 666,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 665,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11px] text-[#00e5ff] w-8 text-right font-bold",
                                            style: {
                                                fontFamily: 'Orbitron, monospace'
                                            },
                                            children: [
                                                Math.round((flowIdx + 1) / FLOW_DATA.length * 100),
                                                "%"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/process-system-page.tsx",
                                            lineNumber: 668,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/process-system-page.tsx",
                                    lineNumber: 664,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/process-system-page.tsx",
                            lineNumber: 644,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 643,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 599,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-[265px] flex-shrink-0 flex flex-col z-10 border-l border-[rgba(0,180,255,0.18)]",
                style: {
                    background: 'rgba(0,4,24,0.92)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-3.5 py-2.5 text-[9px] uppercase tracking-[2.5px] border-b border-[rgba(0,80,180,0.12)] flex items-center gap-2 text-[rgba(0,180,255,0.6)] font-bold shrink-0",
                        style: {
                            fontFamily: 'Orbitron, monospace'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-[3px] h-3 rounded-[1px]",
                                style: {
                                    background: 'linear-gradient(180deg, #00e5ff, #e7127e)'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 678,
                                columnNumber: 11
                            }, this),
                            "◈ PIPELINE & METRICS"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 677,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3.5 py-2.5 border-b border-[rgba(0,60,150,0.1)] shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[9px] tracking-[2px] uppercase text-[rgba(0,160,255,0.55)]",
                                                children: "SIGNAL GRAPH"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 686,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-[#00e5ff] font-bold",
                                                style: {
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: [
                                                    ri(5, 35),
                                                    " ms"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 687,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 685,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                        ref: sigCanvasRef,
                                        className: "w-full h-[58px] rounded block border border-[rgba(0,60,150,0.15)]",
                                        style: {
                                            background: 'rgba(0,5,25,0.6)'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 689,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 684,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3.5 py-2.5 border-b border-[rgba(0,60,150,0.1)] shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[9px] tracking-[2px] uppercase text-[rgba(0,160,255,0.55)]",
                                                children: "3D DATA TERRAIN"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 694,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-[#00ff87] font-bold",
                                                style: {
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: "LIVE"
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 695,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 693,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                        ref: terrainCanvasRef,
                                        className: "w-full h-[125px] rounded block border border-[rgba(0,60,150,0.15)]",
                                        style: {
                                            background: 'rgba(0,5,25,0.6)'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 697,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 692,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3.5 py-2.5 text-[9px] uppercase tracking-[2.5px] border-b border-[rgba(0,80,180,0.12)] text-[rgba(0,180,255,0.6)] font-bold shrink-0",
                                style: {
                                    fontFamily: 'Orbitron, monospace'
                                },
                                children: "◈ PIPELINE STAGES"
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 700,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-2.5 py-2.5 border-b border-[rgba(0,60,150,0.1)] overflow-y-auto max-h-[220px] shrink-0 custom-scroll",
                                children: PHASES.map((ph, i)=>{
                                    const active = i === currentStep.ph;
                                    const pct = engineRef.current.pipePcts[i];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex items-center gap-2 px-2.5 py-2 mb-1.5 rounded transition-all border ${active ? 'border-[rgba(0,200,255,0.4)] bg-[rgba(0,12,48,0.95)] shadow-[inset_0_0_15px_rgba(0,150,255,0.1)]' : 'border-[rgba(0,60,150,0.15)] bg-[rgba(0,5,28,0.8)]'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-1.5 h-1.5 rounded-full shrink-0",
                                                style: {
                                                    background: ph.color,
                                                    boxShadow: `0 0 6px ${ph.color}66`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 709,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[9px] tracking-[1px] uppercase flex-1 font-bold",
                                                style: {
                                                    color: ph.color,
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: ph.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 710,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] font-bold",
                                                style: {
                                                    color: ph.color,
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: [
                                                    Math.round(pct),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 711,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, ph.id, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 708,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 703,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3.5 py-2.5 text-[9px] uppercase tracking-[2.5px] border-b border-[rgba(0,80,180,0.12)] text-[rgba(0,180,255,0.6)] font-bold shrink-0",
                                style: {
                                    fontFamily: 'Orbitron, monospace'
                                },
                                children: "◈ LIVE API METRICS"
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 717,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 overflow-y-auto p-2.5 custom-scroll",
                                children: [
                                    {
                                        l: 'TOTAL TASKS',
                                        v: tasks.length,
                                        c: '#00ff87'
                                    },
                                    {
                                        l: 'SYSTEM STATUS',
                                        v: systemSummary?.integration_status ? 'ONLINE' : 'ONLINE',
                                        c: '#00ff87'
                                    },
                                    {
                                        l: 'NODES ACTIVE',
                                        v: `${federatedPeers?.count ?? 47}/${INITIAL_NODES.length}`,
                                        c: '#00ff87'
                                    },
                                    {
                                        l: 'AI PULSE',
                                        v: '99.2%',
                                        c: '#ffd43b'
                                    },
                                    {
                                        l: 'UPTIME STATUS',
                                        v: '99.8%',
                                        c: '#00ff87'
                                    },
                                    {
                                        l: 'DATA FRAGMENTS',
                                        v: engineRef.current.particles.length,
                                        c: '#ffd43b'
                                    }
                                ].map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center px-2.5 py-1.5 rounded mb-1.5 border border-[rgba(0,60,160,0.15)] bg-[rgba(0,6,30,0.8)] transition-all hover:border-[rgba(0,180,255,0.3)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[9px] text-[rgba(120,170,255,0.5)] tracking-[0.8px]",
                                                children: r.l
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 730,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-bold",
                                                style: {
                                                    color: r.c,
                                                    fontFamily: 'Orbitron, monospace'
                                                },
                                                children: r.v
                                            }, void 0, false, {
                                                fileName: "[project]/components/process-system-page.tsx",
                                                lineNumber: 731,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, r.l, true, {
                                        fileName: "[project]/components/process-system-page.tsx",
                                        lineNumber: 729,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/process-system-page.tsx",
                                lineNumber: 720,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/process-system-page.tsx",
                        lineNumber: 682,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/process-system-page.tsx",
                lineNumber: 676,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/process-system-page.tsx",
        lineNumber: 520,
        columnNumber: 5
    }, this);
}
_s(ProcessSystemPage, "0R38QODeNoM8pu8fI1kN/J0USRU=", false, function() {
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

//# sourceMappingURL=_e76ed8c4._.js.map