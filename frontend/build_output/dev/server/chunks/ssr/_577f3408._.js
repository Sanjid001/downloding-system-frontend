module.exports = [
"[project]/components/ui/slider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Slider",
    ()=>Slider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slider$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slider/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }) {
    const _values = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [
            min,
            max
        ], [
        value,
        defaultValue,
        min,
        max
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slider$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "slider",
        defaultValue: defaultValue,
        value: value,
        min: min,
        max: max,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col', className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slider$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Track"], {
                "data-slot": "slider-track",
                className: 'bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slider$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Range"], {
                    "data-slot": "slider-range",
                    className: 'bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full'
                }, void 0, false, {
                    fileName: "[project]/components/ui/slider.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/slider.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            Array.from({
                length: _values.length
            }, (_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slider$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Thumb"], {
                    "data-slot": "slider-thumb",
                    className: "border-primary ring-ring/50 block size-4 shrink-0 rounded-full border bg-white shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
                }, index, false, {
                    fileName: "[project]/components/ui/slider.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/slider.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/page-header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageHeader",
    ()=>PageHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.js [app-ssr] (ecmascript) <export default as Settings>");
"use client";
;
;
function PageHeader({ title, description, icon: Icon }) {
    const IconComp = Icon || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 mb-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 border border-primary/20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComp, {
                        className: "h-5 w-5 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/components/page-header.tsx",
                        lineNumber: 11,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/page-header.tsx",
                    lineNumber: 10,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl font-semibold tracking-wide text-foreground text-balance",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/components/page-header.tsx",
                            lineNumber: 14,
                            columnNumber: 11
                        }, this),
                        description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground leading-relaxed",
                            children: description
                        }, void 0, false, {
                            fileName: "[project]/components/page-header.tsx",
                            lineNumber: 16,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/page-header.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/page-header.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/page-header.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time truthy", 1) return `http://127.0.0.1:8080${apiPath}`;
    //TURBOPACK unreachable
    ;
};
const getDirectBackendUrl = (url)=>{
    if ("TURBOPACK compile-time truthy", 1) return url;
    //TURBOPACK unreachable
    ;
    const path = undefined;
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
        if ("TURBOPACK compile-time truthy", 1) return "";
        //TURBOPACK unreachable
        ;
    },
    _getUserEmail: ()=>{
        if ("TURBOPACK compile-time truthy", 1) return "";
        //TURBOPACK unreachable
        ;
    },
    _getAccessToken: ()=>{
        if ("TURBOPACK compile-time truthy", 1) return "";
        //TURBOPACK unreachable
        ;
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
        if ("TURBOPACK compile-time truthy", 1) return "";
        //TURBOPACK unreachable
        ;
        const protocol = undefined;
        const params = undefined;
        const token = undefined;
        const userEmail = undefined;
    },
    getDubbingWsUrl: (jobId)=>{
        if ("TURBOPACK compile-time truthy", 1) return "";
        //TURBOPACK unreachable
        ;
        const protocol = undefined;
        const params = undefined;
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
}),
"[project]/hooks/use-debounced-config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDebouncedConfigUpdate",
    ()=>useDebouncedConfigUpdate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-ssr] (ecmascript)");
;
;
function useDebouncedConfigUpdate(delayMs = 250) {
    const pendingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((patch)=>{
        pendingRef.current = {
            ...pendingRef.current,
            ...patch
        };
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(()=>{
            const payload = {
                ...pendingRef.current
            };
            pendingRef.current = {};
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].updateConfig(payload).catch(()=>{});
        }, delayMs);
    }, [
        delayMs
    ]);
}
}),
"[project]/hooks/use-nexus.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useNexus",
    ()=>useNexus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-ssr] (ecmascript)");
;
;
function useNexus() {
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [systemStatus, setSystemStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [systemSummary, setSystemSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uiRecommendation, setUiRecommendation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [communitySyncStatus, setCommunitySyncStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isConnected, setIsConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [logs, setLogs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [logsPaused, setLogsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Advanced Phase 7+ states
    const [predictions, setPredictions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [telemetry, setTelemetry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [autonomousStatus, setAutonomousStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [neuralStatus, setNeuralStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [federatedPeers, setFederatedPeers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sourceBenchmarks, setSourceBenchmarks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [securityStatus, setSecurityStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [energyMetrics, setEnergyMetrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [anomalies, setAnomalies] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const logsPausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const speedSampleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const pendingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        logEvents: [],
        taskUpdates: []
    });
    const dubbingSocketsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const dubbingRetryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const closedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const coalesceTasks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((list)=>{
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
    }, []);
    const applyDerivedTaskMetrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((list)=>{
        const normalized = coalesceTasks(list);
        const now = Date.now();
        const samples = speedSampleRef.current;
        const ids = new Set();
        const next = normalized.map((task)=>{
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
        });
        for (const key of Object.keys(samples)){
            if (!ids.has(key)) delete samples[key];
        }
        return next;
    }, [
        coalesceTasks
    ]);
    // Fetch initial state
    const refreshState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getTasks();
            const combined = [
                ...data.active || []
            ];
            setTasks(applyDerivedTaskMetrics(combined));
            const s = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getStats();
            setStats(s);
            try {
                const status = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getSystemStatus();
                setSystemStatus(status);
            } catch (err) {
                console.warn("Failed to fetch integrated system status:", err);
            }
            try {
                const summary = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getSystemSummary();
                setSystemSummary(summary);
            } catch (err) {
                console.warn("Failed to fetch integrated system summary:", err);
            }
            try {
                const syncStatus = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getCommunitySyncStatus();
                setCommunitySyncStatus(syncStatus);
            } catch (err) {
                console.warn("Failed to fetch community sync status:", err);
            }
        } catch (err) {
            console.warn("Failed to fetch Nexus state:", err);
        }
    }, [
        applyDerivedTaskMetrics
    ]);
    const refreshSystemStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const status = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getSystemStatus();
            setSystemStatus(status);
        } catch (err) {
            console.warn("Failed to refresh system status:", err);
        }
        try {
            const summary = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getSystemSummary();
            setSystemSummary(summary);
        } catch (err) {
            console.warn("Failed to refresh system summary:", err);
        }
        try {
            const syncStatus = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getCommunitySyncStatus();
            setCommunitySyncStatus(syncStatus);
        } catch (err) {
            console.warn("Failed to refresh community sync status:", err);
        }
    }, []);
    const requestUiRecommendation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (userId = "guest")=>{
        try {
            const recommendation = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getUiRecommendation(userId);
            setUiRecommendation(recommendation);
            return recommendation;
        } catch (err) {
            console.warn("Failed to request UI recommendation:", err);
            return null;
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        closedRef.current = false;
        logsPausedRef.current = logsPaused;
    }, [
        logsPaused
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshState();
        const statsInterval = setInterval(async ()=>{
            if (typeof document !== "undefined" && document.hidden) {
                return;
            }
            try {
                const s = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getStats();
                setStats(s);
            } catch  {}
        }, 5000);
        // WebSocket Setup
        let socket = null;
        let reconnectTimer = null;
        let intentionalClose = false;
        let reconnectAttempt = 0;
        const scheduleFlush = ()=>{
            if (rafRef.current) return;
            rafRef.current = window.requestAnimationFrame(()=>{
                rafRef.current = null;
                const pending = pendingRef.current;
                pendingRef.current = {
                    logEvents: [],
                    taskUpdates: []
                };
                if (pending.logEvents.length) {
                    setLogs((prev)=>{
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
                    });
                }
                if (pending.systemMetrics) {
                    const data = pending.systemMetrics;
                    setStats((prev)=>{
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
                    });
                }
                if (pending.taskUpdates.length) {
                    setTasks((prev)=>{
                        let next = [
                            ...prev
                        ];
                        for (const data of pending.taskUpdates){
                            if (data.deleted) {
                                next = next.filter((t)=>t.id !== data.id);
                                continue;
                            }
                            const index = next.findIndex((t)=>{
                                if (data.id && t.id === data.id) return true;
                                if (!data.id && data.dubbing_job_id && t.dubbing_job_id === data.dubbing_job_id) return true;
                                return false;
                            });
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
                    });
                }
            });
        };
        const pushDubbingEvent = (evt)=>{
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
        };
        const connectDubbingStream = (jobId)=>{
            if (!jobId || closedRef.current) return;
            if (dubbingSocketsRef.current[jobId]) return;
            const ws = new WebSocket(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getDubbingWsUrl(jobId));
            dubbingSocketsRef.current[jobId] = ws;
            ws.onmessage = (event)=>{
                try {
                    const data = JSON.parse(event.data);
                    if (data?.type === "dubbing_event") {
                        pushDubbingEvent(data);
                    }
                } catch  {
                    return;
                }
            };
            ws.onclose = ()=>{
                delete dubbingSocketsRef.current[jobId];
                if (closedRef.current) return;
                const attempt = (dubbingRetryRef.current[jobId] || 0) + 1;
                dubbingRetryRef.current[jobId] = attempt;
                const wait = Math.min(12000, 1000 * Math.pow(1.7, attempt)) + Math.floor(Math.random() * 250);
                window.setTimeout(()=>connectDubbingStream(jobId), wait);
            };
            ws.onerror = ()=>{
                try {
                    ws.close();
                } catch  {}
            };
        };
        const connectWs = ()=>{
            if (intentionalClose) return;
            socket = new WebSocket(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getWsUrl());
            socket.onopen = ()=>{
                reconnectAttempt = 0;
                setIsConnected(true);
            };
            socket.onclose = ()=>{
                setIsConnected(false);
                if (intentionalClose) return;
                const base = Math.min(12000, 1000 * Math.pow(1.8, reconnectAttempt));
                const jitter = Math.floor(Math.random() * 300);
                reconnectAttempt += 1;
                reconnectTimer = window.setTimeout(connectWs, base + jitter);
            };
            socket.onmessage = (event)=>{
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
            };
        };
        connectWs();
        return ()=>{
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
        };
    }, [
        refreshState,
        applyDerivedTaskMetrics
    ]);
    const addDownload = async (url, options)=>{
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].startDownload({
            url,
            ...options
        });
        return res;
    };
    const pauseTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].pauseTask(id);
        } catch (err) {
            console.warn("Pause failed:", err);
        }
    };
    const resumeTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].resumeTask(id);
        } catch (err) {
            console.warn("Resume failed:", err);
        }
    };
    const cancelTask = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].cancelTask(id);
            setTasks((prev)=>prev.filter((t)=>t.id !== id));
        } catch (err) {
            console.warn("Cancel failed:", err);
        }
    };
    const openFolder = async (path)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].openFolder(path);
        } catch (err) {
            console.warn("Open folder failed:", err);
        }
    };
    const selectFolder = async (startDir)=>{
        try {
            return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].selectFolder(startDir || "");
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
            return await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].selectFile(startDir || "");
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].openFile(filePath);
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
    const fetchPredictions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/predictions');
            if (response.ok) {
                const data = await response.json();
                setPredictions(data);
            }
        } catch (error) {
            console.error('Failed to fetch predictions:', error);
        }
    }, []);
    const fetchTelemetry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/telemetry');
            if (response.ok) {
                const data = await response.json();
                setTelemetry(data);
            }
        } catch (error) {
            console.error('Failed to fetch telemetry:', error);
        }
    }, []);
    const fetchAutonomousStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/autonomous/status');
            if (response.ok) {
                const data = await response.json();
                setAutonomousStatus(data);
            }
        } catch (error) {
            console.error('Failed to fetch autonomous status:', error);
        }
    }, []);
    const toggleAutonomousMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (enabled)=>{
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
    }, []);
    const fetchNeuralStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/neural/dubbing/status');
            if (response.ok) {
                const data = await response.json();
                setNeuralStatus(data);
            }
        } catch (error) {
            console.error('Failed to fetch neural status:', error);
        }
    }, []);
    const fetchFederatedPeers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/federated/peers');
            if (response.ok) {
                const data = await response.json();
                setFederatedPeers(data);
            }
        } catch (error) {
            console.error('Failed to fetch federated peers:', error);
        }
    }, []);
    const fetchSourceBenchmarks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/sources/benchmark');
            if (response.ok) {
                const data = await response.json();
                setSourceBenchmarks(data);
            }
        } catch (error) {
            console.error('Failed to fetch source benchmarks:', error);
        }
    }, []);
    const fetchSecurityStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/security/status');
            if (response.ok) {
                const data = await response.json();
                setSecurityStatus(data);
            }
        } catch (error) {
            console.error('Failed to fetch security status:', error);
        }
    }, []);
    const fetchEnergyMetrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/energy/metrics');
            if (response.ok) {
                const data = await response.json();
                setEnergyMetrics(data);
            }
        } catch (error) {
            console.error('Failed to fetch energy metrics:', error);
        }
    }, []);
    const fetchAnomalies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const response = await fetch('/api/system/anomalies');
            if (response.ok) {
                const data = await response.json();
                setAnomalies(data);
            }
        } catch (error) {
            console.error('Failed to fetch anomalies:', error);
        }
    }, []);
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
}),
"[project]/components/ui/textarea.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Textarea({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        "data-slot": "textarea",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/textarea.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ai-tools/process-learning-lab.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessLearningLab",
    ()=>ProcessLearningLab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain-circuit.js [app-ssr] (ecmascript) <export default as BrainCircuit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-play.js [app-ssr] (ecmascript) <export default as FileVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/history.js [app-ssr] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/link-2.js [app-ssr] (ecmascript) <export default as Link2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-ssr] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-ssr] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/textarea.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function looksLikeVisionModel(modelName) {
    const lower = String(modelName || "").toLowerCase();
    return [
        "vl",
        "vision",
        "llava",
        "moondream",
        "minicpm-v",
        "minicpmv",
        "qwen25vl",
        "qwen2.5-vl",
        "qwen2-vl",
        "internvl",
        "ovis"
    ].some((token)=>lower.includes(token));
}
function ProcessLearningLab() {
    const uploadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [videoFiles, setVideoFiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [sourceUrl, setSourceUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Upload screen recordings and files - the system will learn from all of them to become smarter.");
    const [workflow, setWorkflow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [history, setHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ollamaRuntime, setOllamaRuntime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [runtimeBusy, setRuntimeBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [preferredModel, setPreferredModel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const loadHistory = async ()=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].listProcessLearningWorkflows(12);
            setHistory(Array.isArray(res?.items) ? res.items : []);
            setStats(res?.stats || null);
        } catch (err) {
            console.warn("Process learning history load failed", err);
        }
    };
    const loadRuntime = async ()=>{
        setRuntimeBusy(true);
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getOllamaStatus();
            const models = Array.isArray(res?.models) ? res.models.map((item)=>String(item || "")) : [];
            const visionModels = models.filter(looksLikeVisionModel);
            setOllamaRuntime({
                ...res,
                models
            });
            setPreferredModel((current)=>current || visionModels[0] || "");
        } catch (err) {
            console.warn("Ollama runtime load failed", err);
            setOllamaRuntime({
                status: "error",
                models: [],
                message: "Ollama runtime probe failed"
            });
        } finally{
            setRuntimeBusy(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        void loadHistory();
        void loadRuntime();
    }, []);
    const hintCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!workflow?.domain_hints) return 0;
        return Object.keys(workflow.domain_hints).length;
    }, [
        workflow
    ]);
    const availableVisionModels = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const models = Array.isArray(ollamaRuntime?.models) ? ollamaRuntime.models : [];
        return models.filter(looksLikeVisionModel);
    }, [
        ollamaRuntime
    ]);
    const runAnalysis = async ()=>{
        if (!videoFiles.length || busy) return;
        setBusy(true);
        setMessage("Analyzing multiple videos and files, extracting reusable workflow hints, and saving domain memory...");
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].analyzeProcessLearningVideos({
                files: videoFiles,
                source_url: sourceUrl,
                notes,
                preferred_model: preferredModel || undefined
            });
            const items = res?.workflows || [];
            if (items.length > 0) {
                setWorkflow(items[0]); // Show first workflow
            }
            setStats(res?.stats || null);
            setMessage(`Learned from ${items.length} workflow${items.length === 1 ? '' : 's'} successfully.`);
            await loadHistory();
        } catch (err) {
            const detail = String(err?.message || err || "Unknown analysis failure");
            setMessage(detail);
        } finally{
            setBusy(false);
        }
    };
    const openWorkflow = async (workflowId)=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProcessLearningWorkflow(workflowId);
            if (res?.workflow) {
                setWorkflow(res.workflow);
                if (res.workflow.vision_model_used) {
                    setPreferredModel((current)=>current || String(res.workflow.vision_model_used || ""));
                }
                setMessage(res.workflow.summary || "Workflow loaded.");
            }
        } catch (err) {
            console.warn("Workflow load failed", err);
        }
    };
    const openReport = async (path)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].openFile(path);
        } catch (err) {
            console.warn("Open file failed", err);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 text-primary",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__["BrainCircuit"], {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 150,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[11px] font-semibold tracking-[0.24em] uppercase",
                                                        children: "Learning Resources"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 151,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 149,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "mt-3 text-xl font-semibold text-foreground",
                                                children: "Teach the system from your videos and files"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 153,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm leading-6 text-muted-foreground",
                                                children: "Upload multiple screen recordings, documents, and resources. The AI will analyze everything to learn site behaviors, workflows, and become smarter at downloading."
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 154,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-right",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-primary",
                                                children: "RESOURCES LEARNED"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 159,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-lg font-mono font-bold text-foreground",
                                                children: stats?.workflow_count || 0
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 160,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] text-muted-foreground",
                                                children: "workflows"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 161,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border-2 border-dashed border-white/10 bg-black/20 px-6 py-10 text-center transition-all hover:border-primary/35 hover:bg-primary/[0.03] cursor-pointer",
                                onClick: ()=>uploadRef.current?.click(),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                        className: "mx-auto h-8 w-8 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 text-sm font-semibold tracking-wide text-foreground",
                                        children: videoFiles.length > 0 ? `${videoFiles.length} file${videoFiles.length === 1 ? '' : 's'} selected` : "Upload videos and learning resources"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-[11px] tracking-wide text-muted-foreground",
                                        children: "Supported: `.mp4`, `.mov`, `.mkv`, `.webm`, `.avi`, `.txt`, `.json`, `.pdf`, `.docx`"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 173,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                ref: uploadRef,
                                type: "file",
                                accept: ".mp4,.mov,.mkv,.webm,.avi,.m4v,.txt,.json,.pdf,.docx,video/*,text/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                                multiple: true,
                                className: "hidden",
                                onChange: (e)=>setVideoFiles(Array.from(e.target.files || []))
                            }, void 0, false, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            videoFiles.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                        children: "Selected Files"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 188,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-h-32 overflow-auto space-y-1",
                                        children: videoFiles.map((file, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between bg-black/20 rounded-lg px-3 py-2 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "truncate",
                                                        children: file.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 192,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-muted-foreground ml-2",
                                                        children: [
                                                            (file.size / 1024 / 1024).toFixed(1),
                                                            "MB"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 193,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 191,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 187,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                children: "Source URL Hint"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 202,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                        value: sourceUrl,
                                                        onChange: (e)=>setSourceUrl(e.target.value),
                                                        placeholder: "https://example.com/post-or-folder",
                                                        className: "h-11 bg-black/40 border-white/10 pr-10"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 204,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__["Link2"], {
                                                        className: "absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/60"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 210,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 203,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 201,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                children: "Learned Site Knowledge"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 214,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex h-11 items-center rounded-xl border border-white/10 bg-black/40 px-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-mono text-foreground",
                                                        children: stats?.domain_count || 0
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2 text-[11px] tracking-wide text-muted-foreground",
                                                        children: "sites with learned behaviors"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 215,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/5 bg-white/[0.03] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start justify-between gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                        children: "VISION RUNTIME"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 225,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-sm text-foreground",
                                                        children: ollamaRuntime?.status === "connected" ? `${availableVisionModels.length} vision model${availableVisionModels.length === 1 ? "" : "s"} detected from ${ollamaRuntime?.endpoint || "Ollama"}` : ollamaRuntime?.message || "Ollama runtime not connected yet."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 226,
                                                        columnNumber: 17
                                                    }, this),
                                                    (ollamaRuntime?.stale || ollamaRuntime?.cache_hit) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-[11px] text-amber-300/90",
                                                        children: "Using cached runtime status."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 224,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                onClick: ()=>void loadRuntime(),
                                                className: "border-white/10 hover:bg-white/5",
                                                disabled: runtimeBusy,
                                                children: [
                                                    runtimeBusy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "mr-2 h-4 w-4 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 236,
                                                        columnNumber: 32
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                        className: "mr-2 h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 236,
                                                        columnNumber: 84
                                                    }, this),
                                                    "Probe"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 235,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 223,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                        children: "Preferred Vision Model"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: preferredModel,
                                                        onChange: (e)=>setPreferredModel(e.target.value),
                                                        className: "w-full h-11 rounded-xl border border-white/10 bg-black/40 px-4 text-sm text-foreground outline-none",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                children: "Auto-best available"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                lineNumber: 249,
                                                                columnNumber: 19
                                                            }, this),
                                                            availableVisionModels.map((model)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: model,
                                                                    children: model
                                                                }, model, false, {
                                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                    lineNumber: 251,
                                                                    columnNumber: 21
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 242,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center rounded-xl border border-white/10 bg-black/30 px-4 text-[11px] tracking-wide text-muted-foreground",
                                                children: [
                                                    "Live models: ",
                                                    Array.isArray(ollamaRuntime?.models) ? ollamaRuntime?.models?.length || 0 : 0
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 257,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 241,
                                        columnNumber: 13
                                    }, this),
                                    availableVisionModels.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-xs leading-5 text-primary/80",
                                        children: [
                                            "Detected vision models: ",
                                            availableVisionModels.join(", ")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 263,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-xs leading-5 text-amber-200/90",
                                        children: "No vision-capable model is visible from the current Ollama runtime probe. Learner will stay in bootstrap mode."
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 267,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 222,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                        children: "Operator Notes"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 274,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                                        value: notes,
                                        onChange: (e)=>setNotes(e.target.value),
                                        placeholder: "Optional: describe what the system should learn from these resources - site behaviors, download patterns, UI workflows, etc.",
                                        className: "min-h-[120px] resize-none bg-black/40 border-white/10"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 275,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: runAnalysis,
                                        disabled: !videoFiles.length || busy,
                                        className: "bg-primary hover:bg-primary/90 text-white font-semibold tracking-wide",
                                        children: [
                                            busy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "mr-2 h-4 w-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 289,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                className: "mr-2 h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 289,
                                                columnNumber: 75
                                            }, this),
                                            "Learn from Resources"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: ()=>void loadHistory(),
                                        className: "border-white/10 hover:bg-white/5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: "mr-2 h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 293,
                                                columnNumber: 15
                                            }, this),
                                            "Refresh Memory"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 292,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 283,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                        children: "Learning Status"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 299,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-sm leading-6 text-foreground",
                                        children: message
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 300,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 298,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4 rounded-3xl border border-white/5 bg-white/[0.02] p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                                                className: "h-4 w-4 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 307,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground",
                                                children: "Learning History"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 308,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 306,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] font-mono text-muted-foreground",
                                        children: [
                                            history.length,
                                            " learned"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 310,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 305,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3 max-h-[460px] overflow-auto pr-1",
                                children: [
                                    history.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>void openWorkflow(item.id),
                                            className: "w-full rounded-2xl border border-white/5 bg-black/20 p-4 text-left transition-all hover:border-primary/20 hover:bg-primary/[0.04]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start justify-between gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold text-foreground",
                                                                    children: item.video_name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                    lineNumber: 322,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-1 text-[11px] tracking-wide text-muted-foreground",
                                                                    children: item.created_at
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                    lineNumber: 323,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 321,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__["FileVideo"], {
                                                            className: "h-4 w-4 text-primary"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 325,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                    lineNumber: 320,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-3 text-xs leading-5 text-muted-foreground",
                                                    children: item.summary
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                    lineNumber: 327,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, item.id, true, {
                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                            lineNumber: 314,
                                            columnNumber: 15
                                        }, this)),
                                    history.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground",
                                        children: "No learned workflow yet."
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 331,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 312,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                        lineNumber: 304,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            workflow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] font-semibold tracking-[0.2em] uppercase text-primary",
                                                children: "Workflow Digest"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 344,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                className: "mt-3 text-xl font-semibold",
                                                children: workflow.video_name
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 345,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 343,
                                        columnNumber: 15
                                    }, this),
                                    workflow.report_path ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: ()=>void openReport(workflow.report_path),
                                        className: "border-white/10 hover:bg-white/5",
                                        children: "Open Report"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 348,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 342,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "READINESS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 356,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: workflow.automation_readiness || "bootstrap"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 357,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 355,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "DURATION"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 360,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: [
                                                    workflow.duration_sec || 0,
                                                    "s"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 361,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 359,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "DOMAINS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 364,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: workflow.domains?.length || 0
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 365,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 363,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "HINT SETS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 368,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: hintCount
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 369,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 367,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 354,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "VISION MODEL USED"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 375,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: workflow.vision_model_used || "bootstrap only"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 376,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 374,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                children: "VISION MODELS SEEN"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 379,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm font-bold text-foreground",
                                                children: workflow.available_vision_models?.length || 0
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 380,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 378,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 373,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/5 bg-white/[0.03] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                        children: "SUMMARY"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 385,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-sm leading-6 text-foreground",
                                        children: workflow.summary
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 386,
                                        columnNumber: 15
                                    }, this),
                                    !!workflow.available_vision_models?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 text-xs leading-5 text-primary/80",
                                        children: [
                                            "Runtime vision models for this run: ",
                                            workflow.available_vision_models.join(", ")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 388,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 384,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl border border-white/5 bg-white/[0.03] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                                className: "h-4 w-4 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 396,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                children: "SAFETY / BLOCKERS"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 397,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 395,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 space-y-2",
                                        children: (workflow.blockers || []).length > 0 ? (workflow.blockers || []).map((blocker, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-xl border border-amber-500/15 bg-amber-500/[0.04] px-3 py-2 text-xs text-amber-200/90",
                                                children: blocker
                                            }, `${blocker}-${idx}`, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 402,
                                                columnNumber: 21
                                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] px-3 py-2 text-xs text-emerald-300",
                                            children: "No blocker was extracted from the workflow evidence."
                                        }, void 0, false, {
                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                            lineNumber: 407,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 399,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 394,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                        lineNumber: 341,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-[0.2em] uppercase text-primary",
                                        children: "Extracted Steps"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 417,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-5 space-y-3",
                                        children: [
                                            (workflow.steps || []).map((step, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                    className: "h-4 w-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                    lineNumber: 423,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                lineNumber: 422,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex flex-wrap items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-sm font-semibold text-foreground",
                                                                                children: step.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                                lineNumber: 427,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-[10px] font-mono text-muted-foreground",
                                                                                children: [
                                                                                    step.timestamp_sec,
                                                                                    "s"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                                lineNumber: 428,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                        lineNumber: 426,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    !!step.domain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 text-[11px] text-primary/80",
                                                                        children: step.domain
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                        lineNumber: 430,
                                                                        columnNumber: 43
                                                                    }, this),
                                                                    !!step.details && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-2 text-xs leading-5 text-muted-foreground",
                                                                        children: step.details
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                        lineNumber: 431,
                                                                        columnNumber: 44
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                                lineNumber: 425,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                        lineNumber: 421,
                                                        columnNumber: 21
                                                    }, this)
                                                }, `${step.kind}-${idx}`, false, {
                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                    lineNumber: 420,
                                                    columnNumber: 19
                                                }, this)),
                                            (workflow.steps || []).length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground",
                                                children: "No step timeline yet. Add a cleaner recording or install a vision-capable model like `qwen2.5vl`."
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 437,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 418,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 416,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-[0.2em] uppercase text-primary",
                                        children: "Reusable Domain Hints"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 445,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-5 space-y-4",
                                        children: [
                                            Object.entries(workflow.domain_hints || {}).map(([domain, hint])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-white/5 bg-black/20 p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-semibold text-foreground",
                                                            children: domain
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 449,
                                                            columnNumber: 21
                                                        }, this),
                                                        !!hint.click_texts?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 text-xs leading-5 text-muted-foreground",
                                                            children: [
                                                                "Click texts: ",
                                                                hint.click_texts.join(" | ")
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 451,
                                                            columnNumber: 23
                                                        }, this),
                                                        !!hint.keyword_hints?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 text-xs leading-5 text-primary/80",
                                                            children: [
                                                                "Keywords: ",
                                                                hint.keyword_hints.join(", ")
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 456,
                                                            columnNumber: 23
                                                        }, this),
                                                        !!hint.linked_domains?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 text-xs leading-5 text-muted-foreground",
                                                            children: [
                                                                "Linked domains: ",
                                                                hint.linked_domains.join(", ")
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                            lineNumber: 461,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, domain, true, {
                                                    fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                    lineNumber: 448,
                                                    columnNumber: 19
                                                }, this)),
                                            Object.keys(workflow.domain_hints || {}).length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground",
                                                children: "Domain hints will appear here after the learner can confidently read frame actions."
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                                lineNumber: 468,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                        lineNumber: 446,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                                lineNumber: 444,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                        lineNumber: 415,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
                lineNumber: 340,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools/process-learning-lab.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ai-tools-page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AIToolsPage",
    ()=>AIToolsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$server$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Server$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/server.js [app-ssr] (ecmascript) <export default as Server>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-ssr] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.js [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cpu.js [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hard$2d$drive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HardDrive$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/hard-drive.js [app-ssr] (ecmascript) <export default as HardDrive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$memory$2d$stick$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MemoryStick$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/memory-stick.js [app-ssr] (ecmascript) <export default as MemoryStick>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wifi$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wifi.js [app-ssr] (ecmascript) <export default as Wifi>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wifi-off.js [app-ssr] (ecmascript) <export default as WifiOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.js [app-ssr] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.js [app-ssr] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/history.js [app-ssr] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$slider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/slider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)"); // Added from new list
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/page-header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$debounced$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-debounced-config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-nexus.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ai$2d$tools$2f$process$2d$learning$2d$lab$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ai-tools/process-learning-lab.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
/* â”€â”€â”€â”€â”€ Reusable Select â”€â”€â”€â”€â”€ */ function Select({ value, onChange, options, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("relative", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: value,
                onChange: (e)=>onChange(e.target.value),
                className: "w-full appearance-none h-11 rounded-xl bg-black/40 border border-white/10 text-sm text-foreground pl-4 pr-10 focus:outline-none focus:border-primary/50 transition-all font-medium",
                children: options.map((opt, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: opt.value,
                        className: "bg-neutral-900",
                        children: opt.label
                    }, `${opt.value}-${idx}`, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                className: "absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
/* â”€â”€â”€â”€â”€ Toggle Switch â”€â”€â”€â”€â”€ */ function Toggle({ enabled, onChange, size = "default" }) {
    const h = size === "sm" ? "h-4 w-7" : "h-6 w-11";
    const dot = size === "sm" ? "h-3 w-3" : "h-5 w-5";
    const translate = size === "sm" ? "translate-x-3" : "translate-x-5";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        role: "switch",
        "aria-checked": enabled,
        onClick: ()=>onChange(!enabled),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("relative inline-flex shrink-0 items-center rounded-full transition-all duration-300 focus-visible:outline-none", h, enabled ? "bg-primary shadow-[0_0_12px_oklch(0.80_0.16_85_/_0.3)]" : "bg-white/10"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("inline-block rounded-full bg-white shadow-sm transition-all duration-300", dot, enabled ? translate : "translate-x-0.5")
        }, void 0, false, {
            fileName: "[project]/components/ai-tools-page.tsx",
            lineNumber: 109,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
/* â”€â”€â”€â”€â”€ Section Card â”€â”€â”€â”€â”€ */ function SectionCard({ title, icon, children, action, statusDot, collapsible = false, defaultOpen = true }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultOpen);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: collapsible ? "button" : undefined,
                tabIndex: collapsible ? 0 : undefined,
                onClick: collapsible ? ()=>setOpen(!open) : undefined,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex w-full items-center justify-between px-6 py-5 border-b border-white/5", collapsible && "cursor-pointer select-none", !open && "border-b-0"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20",
                                children: icon
                            }, void 0, false, {
                                fileName: "[project]/components/ai-tools-page.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-sm font-semibold tracking-wide text-foreground",
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 156,
                                        columnNumber: 13
                                    }, this),
                                    statusDot
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools-page.tsx",
                                lineNumber: 155,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            action,
                            collapsible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("h-5 w-5 text-muted-foreground transition-all duration-300", open && "rotate-90 text-primary")
                            }, void 0, false, {
                                fileName: "[project]/components/ai-tools-page.tsx",
                                lineNumber: 163,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-8 space-y-8 animate-in slide-in-from-top-2 duration-500",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 172,
                columnNumber: 16
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
/* â”€â”€â”€â”€â”€ Status Indicator â”€â”€â”€â”€â”€ */ function StatusBadge({ status, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 mt-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("h-1.5 w-1.5 rounded-full", status === "connected" || status === "ready" ? "bg-emerald-400 animate-pulse shadow-[0_0_8px_oklch(0.8_0.2_150)]" : status === "error" ? "bg-destructive shadow-[0_0_8px_oklch(0.6_0.2_20)]" : "bg-muted-foreground/30")
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-[11px] font-semibold tracking-wide", status === "connected" || status === "ready" ? "text-emerald-400" : status === "error" ? "text-destructive" : "text-muted-foreground"),
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 186,
        columnNumber: 5
    }, this);
}
/* â”€â”€â”€â”€â”€ Stat Card â”€â”€â”€â”€â”€ */ function StatMini({ icon, label, value, subtext }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/5 px-5 py-4 transition-all hover:bg-white/[0.05] hover:border-primary/20 group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform",
                children: icon
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 213,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl font-bold text-foreground font-mono tabular-nums leading-tight",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 214,
                        columnNumber: 9
                    }, this),
                    subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-muted-foreground/70 font-medium tracking-wide mt-0.5",
                        children: subtext
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 215,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 208,
        columnNumber: 5
    }, this);
}
function ToggleCard({ label, sub, enabled, toggle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: toggle,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("cursor-pointer p-4 rounded-xl border transition-all flex flex-col justify-between h-24 select-none", enabled ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_oklch(0.80_0.16_85_/_0.05)]" : "bg-white/[0.02] border-white/5 hover:border-white/20"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-[11px] font-semibold tracking-wide", enabled ? "text-primary" : "text-muted-foreground"),
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 231,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("h-1.5 w-1.5 rounded-full", enabled ? "bg-primary animate-pulse shadow-[0_0_8px_oklch(0.8_0.16_85)]" : "bg-white/10")
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-muted-foreground font-medium tracking-wide",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("h-0.5 w-6 mt-2 transition-all duration-500", enabled ? "bg-primary w-12" : "bg-white/10")
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 223,
        columnNumber: 5
    }, this);
}
function AIToolsPage() {
    const { stats } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$nexus$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNexus"])();
    const sampleInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [s, setS] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        // Ollama
        ollamaModel: "llama3:latest",
        ollamaStatus: "offline",
        ollamaModelsCount: 0,
        ollamaEndpoint: "http://localhost:11434",
        ollamaAutoStart: true,
        ollamaGPULayers: "auto",
        ollamaCtxLength: "4096",
        ollamaKeepAlive: "15m",
        ollamaModels: [],
        // Local TTS
        ttsStatus: "loading",
        ttsEngines: [
            "Microsoft Edge TTS"
        ],
        ttsEngine: "kokoro-tts",
        ttsEngineVoice: "af_sarah",
        profileName: "",
        profileLang: "en",
        sampleFile: "",
        sampleBlob: null,
        customVoice: "",
        ttsSpeed: [
            1.0
        ],
        ttsPitch: [
            1.0
        ],
        voiceProfiles: [],
        // Whisper STT
        whisperStatus: "offline",
        whisperModel: "base",
        whisperModels: [],
        whisperDevice: "cuda",
        whisperQuantization: "float16",
        whisperBatchSize: "16",
        whisperVadFilter: true,
        whisperWordTimestamps: true,
        whisperDiarization: false,
        whisperMaxSegmentLen: "30",
        // Cloud AI + Cloud TTS
        cloudAIEnabled: false,
        cloudTTSEnabled: false,
        cloudAIProvider: "auto",
        cloudTTSProvider: "auto",
        cloudAIProviderPreference: "auto",
        cloudTTSProviderPreference: "auto",
        cloudAIApiKey: "",
        cloudTTSApiKey: "",
        cloudAIMaskedKey: "",
        cloudTTSMaskedKey: "",
        cloudAIKeyRef: "",
        cloudTTSKeyRef: "",
        cloudVoiceId: "",
        localAIFallbackEnabled: true,
        cloudAIStatusLabel: "Not Tested",
        cloudTTSStatusLabel: "Not Tested",
        cloudAIFallbackReason: "",
        cloudTTSFallbackReason: "",
        quotaAIRequestsRemaining: 0,
        quotaAICharsRemaining: 0,
        quotaTTSRequestsRemaining: 0,
        quotaTtsSecondsRemaining: 0,
        limitAIRequestsPerDay: 1000,
        limitAICharsPerDay: 2000000,
        limitTTSRequestsPerDay: 1000,
        limitTtsSecondsPerDay: 36000,
        analyticsProviders: [],
        analyticsTasks: [],
        // System Settings
        gpuAcceleration: true,
        vramLimit: "auto",
        cacheModels: true,
        autoDownloadModels: false
    });
    const [checking, setChecking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const scheduleConfigUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$debounced$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDebouncedConfigUpdate"])(250);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Initial Sync
        const syncAll = async ()=>{
            try {
                const [voices, ollama, tts, whisper, whisperModels, config, providerConfig, providerStatus, providerQuota, providerAnalytics] = await Promise.allSettled([
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getVoices(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getOllamaStatus(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getTtsStatus(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getWhisperStatus(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getWhisperModels(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getConfig(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersConfig(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersStatus(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersQuota(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersAnalytics(200)
                ]);
                const providerCfg = providerConfig.status === "fulfilled" ? providerConfig.value : {};
                const providerStat = providerStatus.status === "fulfilled" ? providerStatus.value : {};
                const providerQ = providerQuota.status === "fulfilled" ? providerQuota.value : {};
                const providerA = providerAnalytics.status === "fulfilled" ? providerAnalytics.value : {};
                const aiLimits = providerCfg?.ai?.limits || providerCfg?.cloud_ai_limits || {};
                const ttsLimits = providerCfg?.tts?.limits || providerCfg?.cloud_tts_limits || {};
                const aiRemaining = providerQ?.ai?.remaining || providerStat?.ai?.quota?.remaining || {};
                const ttsRemaining = providerQ?.tts?.remaining || providerStat?.tts?.quota?.remaining || {};
                const aiMasked = providerCfg?.keys_masked?.ai_api_key || providerCfg?.keys_masked?.openai_api_key || "";
                const ttsMasked = providerCfg?.keys_masked?.tts_api_key || providerCfg?.keys_masked?.elevenlabs_api_key || "";
                setS((prev)=>({
                        ...prev,
                        voiceProfiles: voices.status === 'fulfilled' ? voices.value.profiles || [] : [],
                        ollamaStatus: ollama.status === 'fulfilled' ? ollama.value.status === "connected" ? "connected" : "offline" : "error",
                        ollamaModels: ollama.status === 'fulfilled' ? ollama.value.models || [] : [],
                        ollamaModelsCount: ollama.status === 'fulfilled' ? ollama.value.models?.length || 0 : 0,
                        ttsStatus: tts.status === 'fulfilled' ? tts.value.status === "Ready" ? "ready" : "offline" : "error",
                        ttsEngines: tts.status === 'fulfilled' ? tts.value.engines || [
                            "Microsoft Edge TTS"
                        ] : [
                            "Microsoft Edge TTS"
                        ],
                        whisperStatus: whisper.status === 'fulfilled' ? whisper.value.status === "Available" ? "ready" : "offline" : "error",
                        whisperModels: whisperModels.status === 'fulfilled' ? (Array.isArray(whisperModels.value?.installed_models) ? whisperModels.value.installed_models : []).map((m)=>({
                                value: String(m),
                                label: String(m)
                            })) : prev.whisperModels,
                        ollamaModel: config.status === 'fulfilled' ? config.value.ollama_model || prev.ollamaModel : prev.ollamaModel,
                        ollamaEndpoint: config.status === 'fulfilled' ? config.value.ollama_endpoint || prev.ollamaEndpoint : prev.ollamaEndpoint,
                        whisperModel: config.status === 'fulfilled' ? config.value.whisper_model || prev.whisperModel : prev.whisperModel,
                        ttsEngine: config.status === 'fulfilled' ? String(config.value.tts_engine || prev.ttsEngine) : prev.ttsEngine,
                        ttsEngineVoice: config.status === 'fulfilled' ? String(config.value.dubbing_voice || prev.ttsEngineVoice) : prev.ttsEngineVoice,
                        cloudAIEnabled: providerConfig.status === "fulfilled" ? Boolean(providerCfg?.cloud_ai_enabled) : prev.cloudAIEnabled,
                        cloudTTSEnabled: providerConfig.status === "fulfilled" ? Boolean(providerCfg?.cloud_tts_enabled ?? providerCfg?.cloud_ai_enabled) : prev.cloudTTSEnabled,
                        cloudAIProvider: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_ai_provider || providerCfg?.cloud_provider || "auto") : prev.cloudAIProvider,
                        cloudTTSProvider: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_tts_provider || providerCfg?.cloud_provider || "auto") : prev.cloudTTSProvider,
                        cloudAIProviderPreference: providerConfig.status === "fulfilled" ? String(providerCfg?.ai_provider_preference || providerCfg?.ai?.provider_preference || "auto") : prev.cloudAIProviderPreference,
                        cloudTTSProviderPreference: providerConfig.status === "fulfilled" ? String(providerCfg?.tts_provider_preference || providerCfg?.tts?.provider_preference || "auto") : prev.cloudTTSProviderPreference,
                        cloudAIApiKey: aiMasked || prev.cloudAIApiKey,
                        cloudTTSApiKey: ttsMasked || prev.cloudTTSApiKey,
                        cloudAIMaskedKey: aiMasked || prev.cloudAIMaskedKey,
                        cloudTTSMaskedKey: ttsMasked || prev.cloudTTSMaskedKey,
                        cloudAIKeyRef: providerConfig.status === "fulfilled" ? String(providerCfg?.ai_key_ref || providerCfg?.cloud_key_ref || "") : prev.cloudAIKeyRef,
                        cloudTTSKeyRef: providerConfig.status === "fulfilled" ? String(providerCfg?.tts_key_ref || providerCfg?.cloud_key_ref || "") : prev.cloudTTSKeyRef,
                        cloudVoiceId: providerConfig.status === "fulfilled" ? String(providerCfg?.cloud_voice_id || "") : prev.cloudVoiceId,
                        localAIFallbackEnabled: providerConfig.status === "fulfilled" ? Boolean(providerCfg?.local_ai_fallback_enabled ?? true) : prev.localAIFallbackEnabled,
                        cloudAIStatusLabel: providerStatus.status === "fulfilled" ? `Active: ${String(providerStat?.ai?.active_provider || providerStat?.active_provider_ai || "local")}` : prev.cloudAIStatusLabel,
                        cloudTTSStatusLabel: providerStatus.status === "fulfilled" ? `Active: ${String(providerStat?.tts?.active_provider || providerStat?.active_provider_tts || "local")}` : prev.cloudTTSStatusLabel,
                        cloudAIFallbackReason: providerStatus.status === "fulfilled" ? String(providerStat?.ai?.fallback_reason || providerStat?.fallback_reason_ai || "") : prev.cloudAIFallbackReason,
                        cloudTTSFallbackReason: providerStatus.status === "fulfilled" ? String(providerStat?.tts?.fallback_reason || providerStat?.fallback_reason_tts || "") : prev.cloudTTSFallbackReason,
                        quotaAIRequestsRemaining: Number(aiRemaining?.requests ?? prev.quotaAIRequestsRemaining),
                        quotaAICharsRemaining: Number(aiRemaining?.chars ?? prev.quotaAICharsRemaining),
                        quotaTTSRequestsRemaining: Number(ttsRemaining?.requests ?? prev.quotaTTSRequestsRemaining),
                        quotaTtsSecondsRemaining: Number(ttsRemaining?.tts_seconds ?? prev.quotaTtsSecondsRemaining),
                        limitAIRequestsPerDay: Number(aiLimits?.requests_per_day ?? prev.limitAIRequestsPerDay),
                        limitAICharsPerDay: Number(aiLimits?.chars_per_day ?? prev.limitAICharsPerDay),
                        limitTTSRequestsPerDay: Number(ttsLimits?.requests_per_day ?? prev.limitTTSRequestsPerDay),
                        limitTtsSecondsPerDay: Number(ttsLimits?.tts_seconds_per_day ?? prev.limitTtsSecondsPerDay),
                        analyticsProviders: Array.isArray(providerA?.providers) ? providerA.providers : prev.analyticsProviders,
                        analyticsTasks: Array.isArray(providerA?.tasks) ? providerA.tasks : prev.analyticsTasks
                    }));
            } catch (err) {
                console.warn("AI Sync failed", err);
            }
        };
        syncAll();
    }, []);
    const CONFIG_MAP = {
        ollamaModel: "ollama_model",
        ollamaEndpoint: "ollama_endpoint",
        ttsEngine: "tts_engine",
        ttsEngineVoice: "dubbing_voice",
        ttsSpeed: "tts_speed",
        ttsPitch: "tts_pitch",
        whisperModel: "whisper_model",
        whisperDevice: "whisper_device",
        whisperQuantization: "whisper_quantization",
        whisperBatchSize: "whisper_batch_size",
        whisperVadFilter: "whisper_vad_filter",
        whisperWordTimestamps: "whisper_word_timestamps",
        whisperDiarization: "whisper_diarization",
        whisperMaxSegmentLen: "whisper_max_segment_len",
        gpuAcceleration: "gpu_acceleration"
    };
    const u = (key, value)=>{
        setS((p)=>({
                ...p,
                [key]: value
            }));
        const mapped = CONFIG_MAP[key];
        if (mapped) {
            if (key === "ttsSpeed" || key === "ttsPitch") {
                scheduleConfigUpdate({
                    [mapped]: value
                });
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].updateConfig({
                    [mapped]: value
                }).catch(()=>{});
            }
        }
    };
    const performCheck = async (type)=>{
        setChecking((prev)=>({
                ...prev,
                [type]: true
            }));
        try {
            if (type === "ollama") {
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getOllamaStatus();
                u("ollamaStatus", data.status === "connected" ? "connected" : "offline");
                u("ollamaModels", data.models || []);
                u("ollamaModelsCount", data.models?.length || 0);
            } else if (type === "tts") {
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getTtsStatus();
                u("ttsStatus", data.status === "Ready" ? "ready" : "offline");
                u("ttsEngines", data.engines || [
                    "Microsoft Edge TTS"
                ]);
            } else if (type === "whisper") {
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getWhisperStatus();
                u("whisperStatus", data.status === "Available" ? "ready" : "offline");
                const models = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getWhisperModels();
                const installed = Array.isArray(models?.installed_models) ? models.installed_models : [];
                u("whisperModels", installed.map((m)=>({
                        value: String(m),
                        label: String(m)
                    })));
            }
        } catch (e) {
            u(`${type}Status`, "error");
        }
        setChecking((prev)=>({
                ...prev,
                [type]: false
            }));
    };
    const handleInitiateCloning = async ()=>{
        try {
            if (!s.sampleBlob) {
                throw new Error("Please upload a voice sample first.");
            }
            const upload = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].uploadVoiceProfile({
                engine: s.ttsEngine,
                profile_name: s.profileName || "custom_voice",
                language: s.profileLang,
                file: s.sampleBlob
            });
            if (Array.isArray(upload?.profiles) && upload.profiles.length > 0) {
                u("voiceProfiles", upload.profiles);
            }
            if (upload?.voice_id) {
                u("ttsEngineVoice", String(upload.voice_id));
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].updateConfig({
                profile_name: s.profileName,
                profile_lang: s.profileLang,
                tts_engine: s.ttsEngine,
                dubbing_voice: s.ttsEngineVoice
            });
            await performCheck("tts");
        } catch (err) {
            console.warn("Voice cloning init failed:", err);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const engine = String(s.ttsEngine || "");
        if (!engine) return;
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getVoices(engine).then((res)=>{
            const rows = Array.isArray(res?.profiles) ? res.profiles : Array.isArray(res?.voices) ? res.voices : [];
            const mapped = rows.map((v)=>({
                    id: String(v?.id || ""),
                    name: String(v?.name || v?.id || "voice")
                })).filter((v)=>v.id);
            if (mapped.length > 0) {
                u("voiceProfiles", mapped);
                if (!mapped.some((m)=>m.id === s.ttsEngineVoice)) {
                    u("ttsEngineVoice", mapped[0].id);
                }
            }
        }).catch(()=>{});
    }, [
        s.ttsEngine
    ]);
    const handlePreviewVoice = async ()=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].ttsPreview(String(s.ttsEngine || ""), String(s.ttsEngineVoice || ""), "This is CYGNOVA neural preview.");
            if (res?.status === "ok" && res.audio_base64) {
                const audio = new Audio(`data:${res.mime || "audio/wav"};base64,${res.audio_base64}`);
                await audio.play();
            }
        } catch (err) {
            console.warn("TTS preview failed", err);
        }
    };
    const refreshProviderTelemetry = async ()=>{
        const [cfg, stat, quota, analytics] = await Promise.allSettled([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersConfig(),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersStatus(),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersQuota(),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].getProvidersAnalytics(200)
        ]);
        const cfgValue = cfg.status === "fulfilled" ? cfg.value : {};
        const statValue = stat.status === "fulfilled" ? stat.value : {};
        const quotaValue = quota.status === "fulfilled" ? quota.value : {};
        const analyticsValue = analytics.status === "fulfilled" ? analytics.value : {};
        const aiLimits = cfgValue?.ai?.limits || cfgValue?.cloud_ai_limits || {};
        const ttsLimits = cfgValue?.tts?.limits || cfgValue?.cloud_tts_limits || {};
        const aiRemaining = quotaValue?.ai?.remaining || statValue?.ai?.quota?.remaining || {};
        const ttsRemaining = quotaValue?.tts?.remaining || statValue?.tts?.quota?.remaining || {};
        const aiMasked = cfgValue?.keys_masked?.ai_api_key || cfgValue?.keys_masked?.openai_api_key || "";
        const ttsMasked = cfgValue?.keys_masked?.tts_api_key || cfgValue?.keys_masked?.elevenlabs_api_key || "";
        setS((prev)=>({
                ...prev,
                cloudAIEnabled: cfg.status === "fulfilled" ? Boolean(cfgValue?.cloud_ai_enabled) : prev.cloudAIEnabled,
                cloudTTSEnabled: cfg.status === "fulfilled" ? Boolean(cfgValue?.cloud_tts_enabled ?? cfgValue?.cloud_ai_enabled) : prev.cloudTTSEnabled,
                cloudAIProvider: cfg.status === "fulfilled" ? String(cfgValue?.cloud_ai_provider || cfgValue?.cloud_provider || prev.cloudAIProvider) : prev.cloudAIProvider,
                cloudTTSProvider: cfg.status === "fulfilled" ? String(cfgValue?.cloud_tts_provider || cfgValue?.cloud_provider || prev.cloudTTSProvider) : prev.cloudTTSProvider,
                cloudAIProviderPreference: cfg.status === "fulfilled" ? String(cfgValue?.ai_provider_preference || cfgValue?.ai?.provider_preference || prev.cloudAIProviderPreference) : prev.cloudAIProviderPreference,
                cloudTTSProviderPreference: cfg.status === "fulfilled" ? String(cfgValue?.tts_provider_preference || cfgValue?.tts?.provider_preference || prev.cloudTTSProviderPreference) : prev.cloudTTSProviderPreference,
                cloudAIApiKey: aiMasked || prev.cloudAIApiKey,
                cloudTTSApiKey: ttsMasked || prev.cloudTTSApiKey,
                cloudAIMaskedKey: aiMasked || prev.cloudAIMaskedKey,
                cloudTTSMaskedKey: ttsMasked || prev.cloudTTSMaskedKey,
                cloudAIKeyRef: cfg.status === "fulfilled" ? String(cfgValue?.ai_key_ref || cfgValue?.cloud_key_ref || "") : prev.cloudAIKeyRef,
                cloudTTSKeyRef: cfg.status === "fulfilled" ? String(cfgValue?.tts_key_ref || cfgValue?.cloud_key_ref || "") : prev.cloudTTSKeyRef,
                cloudVoiceId: cfg.status === "fulfilled" ? String(cfgValue?.cloud_voice_id || prev.cloudVoiceId) : prev.cloudVoiceId,
                localAIFallbackEnabled: cfg.status === "fulfilled" ? Boolean(cfgValue?.local_ai_fallback_enabled ?? prev.localAIFallbackEnabled) : prev.localAIFallbackEnabled,
                cloudAIStatusLabel: stat.status === "fulfilled" ? `Active: ${String(statValue?.ai?.active_provider || statValue?.active_provider_ai || "local")}` : prev.cloudAIStatusLabel,
                cloudTTSStatusLabel: stat.status === "fulfilled" ? `Active: ${String(statValue?.tts?.active_provider || statValue?.active_provider_tts || "local")}` : prev.cloudTTSStatusLabel,
                cloudAIFallbackReason: stat.status === "fulfilled" ? String(statValue?.ai?.fallback_reason || statValue?.fallback_reason_ai || "") : prev.cloudAIFallbackReason,
                cloudTTSFallbackReason: stat.status === "fulfilled" ? String(statValue?.tts?.fallback_reason || statValue?.fallback_reason_tts || "") : prev.cloudTTSFallbackReason,
                quotaAIRequestsRemaining: Number(aiRemaining?.requests ?? prev.quotaAIRequestsRemaining),
                quotaAICharsRemaining: Number(aiRemaining?.chars ?? prev.quotaAICharsRemaining),
                quotaTTSRequestsRemaining: Number(ttsRemaining?.requests ?? prev.quotaTTSRequestsRemaining),
                quotaTtsSecondsRemaining: Number(ttsRemaining?.tts_seconds ?? prev.quotaTtsSecondsRemaining),
                limitAIRequestsPerDay: Number(aiLimits?.requests_per_day ?? prev.limitAIRequestsPerDay),
                limitAICharsPerDay: Number(aiLimits?.chars_per_day ?? prev.limitAICharsPerDay),
                limitTTSRequestsPerDay: Number(ttsLimits?.requests_per_day ?? prev.limitTTSRequestsPerDay),
                limitTtsSecondsPerDay: Number(ttsLimits?.tts_seconds_per_day ?? prev.limitTtsSecondsPerDay),
                analyticsProviders: Array.isArray(analyticsValue?.providers) ? analyticsValue.providers : prev.analyticsProviders,
                analyticsTasks: Array.isArray(analyticsValue?.tasks) ? analyticsValue.tasks : prev.analyticsTasks
            }));
    };
    const handleValidateCloudLink = async ()=>{
        try {
            const payload = {
                cloud_ai_enabled: s.cloudAIEnabled,
                cloud_tts_enabled: s.cloudTTSEnabled,
                cloud_ai_provider: s.cloudAIProvider,
                cloud_tts_provider: s.cloudTTSProvider,
                cloud_voice_id: s.cloudVoiceId,
                local_ai_fallback_enabled: s.localAIFallbackEnabled,
                ai_provider_preference: s.cloudAIProviderPreference,
                tts_provider_preference: s.cloudTTSProviderPreference,
                cloud_ai_limits: {
                    requests_per_day: Number(s.limitAIRequestsPerDay || 1000),
                    chars_per_day: Number(s.limitAICharsPerDay || 2000000)
                },
                cloud_tts_limits: {
                    requests_per_day: Number(s.limitTTSRequestsPerDay || 1000),
                    tts_seconds_per_day: Number(s.limitTtsSecondsPerDay || 36000)
                }
            };
            const aiKey = String(s.cloudAIApiKey || "").trim();
            const ttsKey = String(s.cloudTTSApiKey || "").trim();
            if (aiKey && !aiKey.includes("*")) {
                payload.ai_api_key = aiKey;
            }
            if (ttsKey && !ttsKey.includes("*")) {
                payload.tts_api_key = ttsKey;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].updateProvidersConfig(payload);
            const aiProviderToTest = s.cloudAIProviderPreference === "auto" ? s.cloudAIProvider : s.cloudAIProviderPreference;
            const ttsProviderToTest = s.cloudTTSProviderPreference === "auto" ? s.cloudTTSProvider : s.cloudTTSProviderPreference;
            const [aiTestResp, ttsTestResp] = await Promise.all([
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].testProviderByOperation(aiProviderToTest, "ai"),
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nexusApi"].testProviderByOperation(ttsProviderToTest, "tts")
            ]);
            await refreshProviderTelemetry();
            setS((prev)=>({
                    ...prev,
                    cloudAIStatusLabel: aiTestResp?.ok ? `Provider ${String(aiTestResp?.provider || aiProviderToTest)} reachable` : `Provider ${String(aiTestResp?.provider || aiProviderToTest)} test failed`,
                    cloudTTSStatusLabel: ttsTestResp?.ok ? `Provider ${String(ttsTestResp?.provider || ttsProviderToTest)} reachable` : `Provider ${String(ttsTestResp?.provider || ttsProviderToTest)} test failed`,
                    cloudAIFallbackReason: String(aiTestResp?.health?.detail || prev.cloudAIFallbackReason || ""),
                    cloudTTSFallbackReason: String(ttsTestResp?.health?.detail || prev.cloudTTSFallbackReason || "")
                }));
        } catch (err) {
            console.warn("Cloud auth validation failed:", err);
            setS((prev)=>({
                    ...prev,
                    cloudAIStatusLabel: "Provider test failed",
                    cloudTTSStatusLabel: "Provider test failed"
                }));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-8 lg:p-12 max-w-[1500px] animate-in fade-in duration-700",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$page$2d$header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: "Neural Foundry",
                description: "Architect the cognitive core of your studio environment."
            }, void 0, false, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 656,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 md:grid-cols-4 gap-5 mb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatMini, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 664,
                            columnNumber: 17
                        }, void 0),
                        label: "Neural Core",
                        value: (stats?.cpu || 0) + "%",
                        subtext: "Vector Optimization"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 663,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatMini, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$memory$2d$stick$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MemoryStick$3e$__["MemoryStick"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 670,
                            columnNumber: 17
                        }, void 0),
                        label: "Memory Fabric",
                        value: (stats?.ram || 0) + "%",
                        subtext: "Active Model Pools"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 669,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatMini, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hard$2d$drive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HardDrive$3e$__["HardDrive"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 676,
                            columnNumber: 17
                        }, void 0),
                        label: "VRAM Matrix",
                        value: (stats?.gpu?.load ? stats.gpu.load.toFixed(0) : 0) + "%",
                        subtext: stats?.gpu?.name || "CUDA Context Missing"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 675,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatMini, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 682,
                            columnNumber: 17
                        }, void 0),
                        label: "Sync Cycles",
                        value: String(stats?.tasks_active || 0),
                        subtext: "System Heartbeat"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 681,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 662,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Cognitive Matrix (Ollama)",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$server$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Server$3e$__["Server"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 693,
                            columnNumber: 17
                        }, void 0),
                        statusDot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                            status: s.ollamaStatus,
                            label: s.ollamaStatus === "connected" ? `Linked: ${s.ollamaModel}` : "Connection Cut"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 694,
                            columnNumber: 22
                        }, void 0),
                        action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "sm",
                            variant: "outline",
                            onClick: ()=>performCheck("ollama"),
                            disabled: checking.ollama,
                            className: "border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]",
                            children: [
                                checking.ollama ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "h-3.5 w-3.5 animate-spin"
                                }, void 0, false, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 703,
                                    columnNumber: 34
                                }, void 0) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                    className: "h-3.5 w-3.5 mr-2"
                                }, void 0, false, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 703,
                                    columnNumber: 85
                                }, void 0),
                                "Refresh Nexus"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 696,
                            columnNumber: 13
                        }, void 0),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 xl:grid-cols-2 gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "Identity Vector (Model)"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 711,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.ollamaModel,
                                                    onChange: (v)=>u("ollamaModel", v),
                                                    options: s.ollamaModels.length > 0 ? s.ollamaModels.map((m)=>({
                                                            value: m.name,
                                                            label: m.name
                                                        })) : [
                                                        {
                                                            value: "llama3:latest",
                                                            label: "llama3:latest (Default)"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 712,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 710,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "Synaptic Node (API Endpoint)"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 722,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative group",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "text",
                                                            value: s.ollamaEndpoint,
                                                            onChange: (e)=>u("ollamaEndpoint", e.target.value),
                                                            className: "w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none transition-all group-hover:border-white/10"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 724,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wifi$3e$__["Wifi"], {
                                                            className: "absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 730,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 723,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 721,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 709,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "GPU Layering"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 737,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.ollamaGPULayers,
                                                    onChange: (v)=>u("ollamaGPULayers", v),
                                                    options: [
                                                        {
                                                            value: "auto",
                                                            label: "Auto-Balance"
                                                        },
                                                        {
                                                            value: "0",
                                                            label: "CPU Only"
                                                        },
                                                        {
                                                            value: "32",
                                                            label: "32 Layers"
                                                        },
                                                        {
                                                            value: "99",
                                                            label: "Pure GPU"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 738,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 736,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "Context Matrix"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 746,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.ollamaCtxLength,
                                                    onChange: (v)=>u("ollamaCtxLength", v),
                                                    options: [
                                                        {
                                                            value: "4096",
                                                            label: "4096 (Standard)"
                                                        },
                                                        {
                                                            value: "8192",
                                                            label: "8192 (Deep)"
                                                        },
                                                        {
                                                            value: "16384",
                                                            label: "16k (Pro)"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 747,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 745,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "col-span-2 mt-2 flex items-center justify-between p-5 bg-primary/5 border border-primary/10 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_primary]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[11px] font-semibold tracking-wide",
                                                            children: "Automated Neural Startup"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 756,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 754,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                    enabled: s.ollamaAutoStart,
                                                    onChange: (v)=>u("ollamaAutoStart", v)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 758,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 753,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 735,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 708,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 691,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Vocal Synthesis (Neural TTS)",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 767,
                            columnNumber: 17
                        }, void 0),
                        statusDot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                            status: s.ttsStatus,
                            label: s.ttsStatus === "ready" ? "Voice Matrix Online" : "Disconnected"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 768,
                            columnNumber: 22
                        }, void 0),
                        action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "sm",
                            variant: "outline",
                            onClick: ()=>performCheck("tts"),
                            className: "border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]",
                            children: "Scan Engines"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 770,
                            columnNumber: 13
                        }, void 0),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 xl:grid-cols-2 gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                            children: "Synthesis Engine"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 784,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                            value: s.ttsEngine,
                                                            onChange: (v)=>u("ttsEngine", v),
                                                            options: s.ttsEngines.map((e)=>({
                                                                    value: e,
                                                                    label: e
                                                                }))
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 785,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 783,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                            children: "Voice Profile"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 790,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                            value: s.ttsEngineVoice,
                                                            onChange: (v)=>u("ttsEngineVoice", v),
                                                            options: s.voiceProfiles.length > 0 ? s.voiceProfiles.map((vp)=>({
                                                                    value: vp.id,
                                                                    label: vp.name
                                                                })) : [
                                                                {
                                                                    value: "af_sarah",
                                                                    label: "Sarah (US)"
                                                                },
                                                                {
                                                                    value: "bn-BD-Priya",
                                                                    label: "Priya (BD)"
                                                                }
                                                            ]
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 791,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 789,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 782,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-8 p-6 bg-white/[0.02] border border-white/5 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center mb-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                                    children: "Speech Velocity"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 802,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-mono text-primary font-bold",
                                                                    children: [
                                                                        s.ttsSpeed[0],
                                                                        "x"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 803,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 801,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$slider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slider"], {
                                                            value: s.ttsSpeed,
                                                            onValueChange: (v)=>u("ttsSpeed", v),
                                                            min: 0.5,
                                                            max: 2.0,
                                                            step: 0.1
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 805,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 800,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-center mb-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                                    children: "Pitch resonance"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 809,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-mono text-primary font-bold",
                                                                    children: [
                                                                        Math.round(s.ttsPitch[0] * 100),
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 810,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 808,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$slider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slider"], {
                                                            value: s.ttsPitch,
                                                            onValueChange: (v)=>u("ttsPitch", v),
                                                            min: 0.5,
                                                            max: 1.5,
                                                            step: 0.05
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 812,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 807,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 799,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-end",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                size: "sm",
                                                variant: "outline",
                                                onClick: handlePreviewVoice,
                                                className: "border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                        className: "h-3.5 w-3.5 mr-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ai-tools-page.tsx",
                                                        lineNumber: 822,
                                                        columnNumber: 19
                                                    }, this),
                                                    "Preview Voice"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 816,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 815,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 781,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "glass-morphism rounded-3xl border border-white/5 bg-white/[0.02] p-8 space-y-6 relative overflow-hidden group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                className: "h-24 w-24 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 830,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 829,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "text-xs font-semibold tracking-wide flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                    className: "h-4 w-4 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 833,
                                                    columnNumber: 17
                                                }, this),
                                                " Vocal Cloning Lab"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 832,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    placeholder: "Identity Name",
                                                    className: "h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-xs font-bold outline-none focus:border-primary/50",
                                                    value: s.profileName,
                                                    onChange: (e)=>u("profileName", e.target.value)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 836,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.profileLang,
                                                    onChange: (v)=>u("profileLang", v),
                                                    options: [
                                                        {
                                                            value: "en",
                                                            label: "English"
                                                        },
                                                        {
                                                            value: "bn",
                                                            label: "Bengali"
                                                        },
                                                        {
                                                            value: "hi",
                                                            label: "Hindi"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 842,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 835,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-32 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center group/drop hover:border-primary/40 hover:bg-primary/[0.02] transition-all cursor-pointer",
                                            onClick: ()=>sampleInputRef.current?.click(),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                    className: "h-7 w-7 text-muted-foreground group-hover/drop:text-primary mb-3 group-hover/drop:scale-110 transition-all"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 850,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] text-muted-foreground font-semibold tracking-wide",
                                                    children: s.sampleFile ? `Sample: ${s.sampleFile}` : "Inject Neural Sample (HQ Audio)"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 851,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 846,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            ref: sampleInputRef,
                                            type: "file",
                                            accept: ".wav,.mp3,.flac,.m4a,.ogg,.safetensors",
                                            className: "hidden",
                                            onChange: (e)=>{
                                                const file = e.target.files?.[0] || null;
                                                u("sampleBlob", file);
                                                u("sampleFile", file ? file.name : "");
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 855,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            className: "w-full bg-primary hover:bg-primary/90 text-white font-black tracking-[0.2em] h-12 rounded-xl shadow-[0_0_20px_oklch(0.8_0.16_85_/_0.2)]",
                                            onClick: handleInitiateCloning,
                                            children: "INITIATE CLONING"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 866,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 828,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 780,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 765,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Cognitive Perception (Whisper)",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 879,
                            columnNumber: 17
                        }, void 0),
                        statusDot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                            status: s.whisperStatus,
                            label: s.whisperStatus === "ready" ? "Neural Sensors Active" : "Inert"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 880,
                            columnNumber: 22
                        }, void 0),
                        action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "sm",
                            variant: "outline",
                            onClick: ()=>performCheck("whisper"),
                            className: "border-primary/20 hover:bg-primary/10 h-10 px-5 rounded-xl font-semibold tracking-wide text-[11px]",
                            children: "Probe Sensors"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 882,
                            columnNumber: 13
                        }, void 0),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 xl:grid-cols-3 gap-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "Model Complexity"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 895,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.whisperModel,
                                                    onChange: (v)=>u("whisperModel", v),
                                                    options: s.whisperModels.length > 0 ? s.whisperModels : [
                                                        {
                                                            value: "turbo",
                                                            label: "Turbo"
                                                        },
                                                        {
                                                            value: "large-v3",
                                                            label: "Large-v3 (Studio)"
                                                        },
                                                        {
                                                            value: "base",
                                                            label: "Base (Balanced)"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 896,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 894,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                    children: "Neural Hardware"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 907,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                    value: s.whisperDevice,
                                                    onChange: (v)=>u("whisperDevice", v),
                                                    options: [
                                                        {
                                                            value: "cuda",
                                                            label: "NVIDIA CUDA Matrix"
                                                        },
                                                        {
                                                            value: "cpu",
                                                            label: "System Processor"
                                                        }
                                                    ]
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 908,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 906,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 893,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "xl:col-span-2 space-y-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 md:grid-cols-3 gap-5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                                    label: "VAD Filter",
                                                    sub: "Silence Purge",
                                                    enabled: s.whisperVadFilter,
                                                    toggle: ()=>u("whisperVadFilter", !s.whisperVadFilter)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 917,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                                    label: "Word Clock",
                                                    sub: "Precision Marks",
                                                    enabled: s.whisperWordTimestamps,
                                                    toggle: ()=>u("whisperWordTimestamps", !s.whisperWordTimestamps)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 918,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                                    label: "Diarization",
                                                    sub: "Speaker ID",
                                                    enabled: s.whisperDiarization,
                                                    toggle: ()=>u("whisperDiarization", !s.whisperDiarization)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 919,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 916,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-white/5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                            children: "Quantization"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 924,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                            value: s.whisperQuantization,
                                                            onChange: (v)=>u("whisperQuantization", v),
                                                            options: [
                                                                {
                                                                    value: "float16",
                                                                    label: "float16"
                                                                },
                                                                {
                                                                    value: "int8",
                                                                    label: "int8"
                                                                }
                                                            ]
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 925,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 923,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                            children: "Flux Rate"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 930,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                            value: s.whisperBatchSize,
                                                            onChange: (v)=>u("whisperBatchSize", v),
                                                            options: [
                                                                {
                                                                    value: "16",
                                                                    label: "16 (Mid)"
                                                                },
                                                                {
                                                                    value: "32",
                                                                    label: "32 (High)"
                                                                }
                                                            ]
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 931,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 929,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                            children: "Segment Limit"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 936,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                            value: s.whisperMaxSegmentLen,
                                                            onChange: (v)=>u("whisperMaxSegmentLen", v),
                                                            options: [
                                                                {
                                                                    value: "30",
                                                                    label: "30s"
                                                                },
                                                                {
                                                                    value: "60",
                                                                    label: "60s"
                                                                }
                                                            ]
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 937,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 935,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 922,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 915,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 892,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 877,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Process Learning Studio",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 948,
                            columnNumber: 17
                        }, void 0),
                        collapsible: true,
                        defaultOpen: false,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ai$2d$tools$2f$process$2d$learning$2d$lab$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProcessLearningLab"], {}, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 952,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 946,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Cloud Bridge (AI + TTS Split)",
                        icon: s.cloudAIEnabled || s.cloudTTSEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wifi$3e$__["Wifi"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 958,
                            columnNumber: 57
                        }, void 0) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__["WifiOff"], {
                            className: "h-5 w-5 text-muted-foreground"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 958,
                            columnNumber: 101
                        }, void 0),
                        collapsible: true,
                        defaultOpen: false,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                            enabled: s.cloudAIEnabled,
                                                            onChange: (v)=>u("cloudAIEnabled", v)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 966,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "text-xs font-semibold tracking-wide",
                                                                    children: "Cloud AI Path"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 968,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] text-muted-foreground mt-0.5 tracking-wide",
                                                                    children: "Translation / reasoning operations"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 969,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 967,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 965,
                                                    columnNumber: 17
                                                }, this),
                                                s.cloudAIEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                                                    status: "connected",
                                                    label: "Enabled"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 972,
                                                    columnNumber: 37
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                                                    status: "offline",
                                                    label: "Disabled"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 972,
                                                    columnNumber: 90
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 964,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                            enabled: s.cloudTTSEnabled,
                                                            onChange: (v)=>u("cloudTTSEnabled", v)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 976,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "text-xs font-semibold tracking-wide",
                                                                    children: "Cloud TTS Path"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 978,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] text-muted-foreground mt-0.5 tracking-wide",
                                                                    children: "Speech synthesis operations"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 979,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 977,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 975,
                                                    columnNumber: 17
                                                }, this),
                                                s.cloudTTSEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                                                    status: "connected",
                                                    label: "Enabled"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 982,
                                                    columnNumber: 38
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                                                    status: "offline",
                                                    label: "Disabled"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 982,
                                                    columnNumber: 91
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 974,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 963,
                                    columnNumber: 13
                                }, this),
                                (s.cloudAIEnabled || s.cloudTTSEnabled) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 md:grid-cols-6 gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "AI ACTIVE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 990,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-xs font-bold text-primary",
                                                            children: s.cloudAIStatusLabel
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 991,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 989,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "TTS ACTIVE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 994,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-xs font-bold text-primary",
                                                            children: s.cloudTTSStatusLabel
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 995,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 993,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "AI REQ"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 998,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-sm font-mono font-bold",
                                                            children: s.quotaAIRequestsRemaining
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 999,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 997,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "AI CHAR"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1002,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-sm font-mono font-bold",
                                                            children: s.quotaAICharsRemaining
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1003,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1001,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "TTS REQ"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1006,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-sm font-mono font-bold",
                                                            children: s.quotaTTSRequestsRemaining
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1007,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1005,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-xl border border-white/5 bg-white/[0.02] p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "TTS SEC"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1010,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-sm font-mono font-bold",
                                                            children: s.quotaTtsSecondsRemaining
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1011,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1009,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 988,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 xl:grid-cols-2 gap-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                            className: "text-[11px] font-semibold tracking-wide text-primary",
                                                            children: "Cloud AI Control"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1017,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "AI Provider"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1019,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                                    value: s.cloudAIProvider,
                                                                    onChange: (v)=>u("cloudAIProvider", v),
                                                                    options: [
                                                                        {
                                                                            value: "auto",
                                                                            label: "Auto (OpenAI > Generic > Local)"
                                                                        },
                                                                        {
                                                                            value: "openai",
                                                                            label: "OpenAI"
                                                                        },
                                                                        {
                                                                            value: "generic",
                                                                            label: "Generic REST"
                                                                        },
                                                                        {
                                                                            value: "local",
                                                                            label: "Force Local"
                                                                        }
                                                                    ]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1020,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1018,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "AI Preference"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1028,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                                    value: s.cloudAIProviderPreference,
                                                                    onChange: (v)=>u("cloudAIProviderPreference", v),
                                                                    options: [
                                                                        {
                                                                            value: "auto",
                                                                            label: "Auto-Router"
                                                                        },
                                                                        {
                                                                            value: "openai",
                                                                            label: "Prefer OpenAI"
                                                                        },
                                                                        {
                                                                            value: "generic",
                                                                            label: "Prefer Generic REST"
                                                                        },
                                                                        {
                                                                            value: "local",
                                                                            label: "Force Local"
                                                                        }
                                                                    ]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1029,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1027,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "AI API Key"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1037,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "password",
                                                                            placeholder: s.cloudAIMaskedKey || "sk-****************",
                                                                            className: "w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none",
                                                                            value: s.cloudAIApiKey,
                                                                            onChange: (e)=>u("cloudAIApiKey", e.target.value)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1039,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                            className: "absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1046,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1038,
                                                                    columnNumber: 23
                                                                }, this),
                                                                s.cloudAIKeyRef ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-muted-foreground",
                                                                    children: [
                                                                        "Key Ref: ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-mono",
                                                                            children: s.cloudAIKeyRef
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1048,
                                                                            columnNumber: 100
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1048,
                                                                    columnNumber: 42
                                                                }, this) : null
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1036,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-2 gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                                            children: "AI Requests/Day"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1052,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            min: 1,
                                                                            value: s.limitAIRequestsPerDay,
                                                                            onChange: (e)=>u("limitAIRequestsPerDay", Number(e.target.value || 0)),
                                                                            className: "h-10 bg-black/40 border-white/10 font-mono text-xs"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1053,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1051,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                                            children: "AI Chars/Day"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1062,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            min: 1000,
                                                                            value: s.limitAICharsPerDay,
                                                                            onChange: (e)=>u("limitAICharsPerDay", Number(e.target.value || 0)),
                                                                            className: "h-10 bg-black/40 border-white/10 font-mono text-xs"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1063,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1061,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1050,
                                                            columnNumber: 21
                                                        }, this),
                                                        !!s.cloudAIFallbackReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] text-amber-400/90 tracking-wide",
                                                            children: [
                                                                "AI fallback: ",
                                                                s.cloudAIFallbackReason
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1073,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1016,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                            className: "text-[11px] font-semibold tracking-wide text-primary",
                                                            children: "Cloud TTS Control"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1078,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "TTS Provider"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1080,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                                    value: s.cloudTTSProvider,
                                                                    onChange: (v)=>u("cloudTTSProvider", v),
                                                                    options: [
                                                                        {
                                                                            value: "auto",
                                                                            label: "Auto (ElevenLabs > OpenAI > Local)"
                                                                        },
                                                                        {
                                                                            value: "elevenlabs",
                                                                            label: "ElevenLabs"
                                                                        },
                                                                        {
                                                                            value: "openai",
                                                                            label: "OpenAI TTS"
                                                                        },
                                                                        {
                                                                            value: "generic",
                                                                            label: "Generic REST"
                                                                        },
                                                                        {
                                                                            value: "local",
                                                                            label: "Force Local"
                                                                        }
                                                                    ]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1081,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1079,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "TTS Preference"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1090,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                                    value: s.cloudTTSProviderPreference,
                                                                    onChange: (v)=>u("cloudTTSProviderPreference", v),
                                                                    options: [
                                                                        {
                                                                            value: "auto",
                                                                            label: "Auto-Router"
                                                                        },
                                                                        {
                                                                            value: "elevenlabs",
                                                                            label: "Prefer ElevenLabs"
                                                                        },
                                                                        {
                                                                            value: "openai",
                                                                            label: "Prefer OpenAI"
                                                                        },
                                                                        {
                                                                            value: "generic",
                                                                            label: "Prefer Generic REST"
                                                                        },
                                                                        {
                                                                            value: "local",
                                                                            label: "Force Local"
                                                                        }
                                                                    ]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1091,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1089,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "TTS API Key"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1100,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "password",
                                                                            placeholder: s.cloudTTSMaskedKey || "elv-****************",
                                                                            className: "w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none",
                                                                            value: s.cloudTTSApiKey,
                                                                            onChange: (e)=>u("cloudTTSApiKey", e.target.value)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1102,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                            className: "absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1109,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1101,
                                                                    columnNumber: 23
                                                                }, this),
                                                                s.cloudTTSKeyRef ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-muted-foreground",
                                                                    children: [
                                                                        "Key Ref: ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-mono",
                                                                            children: s.cloudTTSKeyRef
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1111,
                                                                            columnNumber: 101
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1111,
                                                                    columnNumber: 43
                                                                }, this) : null
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1099,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                                    children: "Vocal ID Identity"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1114,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative group",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            placeholder: "Voice UUID / Tag",
                                                                            className: "w-full h-11 bg-black/40 border border-white/5 rounded-xl px-4 text-sm font-mono focus:border-primary/50 outline-none",
                                                                            value: s.cloudVoiceId,
                                                                            onChange: (e)=>u("cloudVoiceId", e.target.value)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1116,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                            className: "absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40 group-hover:opacity-100 cursor-pointer"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1122,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1115,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1113,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-2 gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                                            children: "TTS Requests/Day"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1127,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            min: 1,
                                                                            value: s.limitTTSRequestsPerDay,
                                                                            onChange: (e)=>u("limitTTSRequestsPerDay", Number(e.target.value || 0)),
                                                                            className: "h-10 bg-black/40 border-white/10 font-mono text-xs"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1128,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1126,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-[10px] font-semibold tracking-wide text-muted-foreground",
                                                                            children: "TTS Sec/Day"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1137,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            min: 60,
                                                                            value: s.limitTtsSecondsPerDay,
                                                                            onChange: (e)=>u("limitTtsSecondsPerDay", Number(e.target.value || 0)),
                                                                            className: "h-10 bg-black/40 border-white/10 font-mono text-xs"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                                            lineNumber: 1138,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1136,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1125,
                                                            columnNumber: 21
                                                        }, this),
                                                        !!s.cloudTTSFallbackReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] text-amber-400/90 tracking-wide",
                                                            children: [
                                                                "TTS fallback: ",
                                                                s.cloudTTSFallbackReason
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1148,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1077,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 1015,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                            children: "Local Fallback"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1155,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[10px] text-muted-foreground/70 mt-1",
                                                            children: "Cloud fail hole local AI/TTS path use hobe"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1156,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1154,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                    enabled: s.localAIFallbackEnabled,
                                                    onChange: (v)=>u("localAIFallbackEnabled", v)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1158,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 1153,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                    className: "flex-1 border-white/10 hover:bg-white/5 text-[11px] font-semibold tracking-wide",
                                                    variant: "outline",
                                                    onClick: handleValidateCloudLink,
                                                    children: "Validate + Save"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1162,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                    className: "border-white/10 hover:bg-white/5 text-[11px] font-semibold tracking-wide",
                                                    variant: "outline",
                                                    onClick: refreshProviderTelemetry,
                                                    children: "Refresh"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1169,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 1161,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 xl:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-white/5 bg-white/[0.02] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between mb-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                                    children: "Provider Analytics"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1181,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[10px] font-mono text-muted-foreground/70",
                                                                    children: [
                                                                        s.analyticsProviders.length,
                                                                        " providers"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1182,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1180,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2 max-h-48 overflow-auto pr-1",
                                                            children: [
                                                                s.analyticsProviders.slice(0, 8).map((row, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "grid grid-cols-6 gap-2 text-[10px] font-mono border border-white/5 rounded-lg px-2 py-1.5",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary",
                                                                                children: row.provider
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1187,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "E:",
                                                                                    row.events
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1188,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "S:",
                                                                                    row.success_rate,
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1189,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "L:",
                                                                                    row.avg_latency_ms,
                                                                                    "ms"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1190,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "F:",
                                                                                    row.fallbacks
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1191,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "C:$",
                                                                                    Number(row.estimated_cost_usd || 0).toFixed(4)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1192,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, `${row.provider}-${idx}`, true, {
                                                                        fileName: "[project]/components/ai-tools-page.tsx",
                                                                        lineNumber: 1186,
                                                                        columnNumber: 25
                                                                    }, this)),
                                                                s.analyticsProviders.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-muted-foreground",
                                                                    children: "No telemetry yet"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1196,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1184,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1179,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-white/5 bg-white/[0.02] p-5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between mb-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                    className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                                                                    children: "Per-Task Telemetry"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1203,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[10px] font-mono text-muted-foreground/70",
                                                                    children: [
                                                                        s.analyticsTasks.length,
                                                                        " tasks"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1204,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1202,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2 max-h-48 overflow-auto pr-1",
                                                            children: [
                                                                s.analyticsTasks.slice(0, 8).map((row, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "grid grid-cols-5 gap-2 text-[10px] font-mono border border-white/5 rounded-lg px-2 py-1.5",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "truncate text-primary",
                                                                                children: row.task_id || "-"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1209,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "E:",
                                                                                    row.events
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1210,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "S:",
                                                                                    row.success_rate,
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1211,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "L:",
                                                                                    row.avg_latency_ms,
                                                                                    "ms"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1212,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "truncate",
                                                                                children: [
                                                                                    "P:",
                                                                                    row.last_provider
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                                                lineNumber: 1213,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, `${row.task_id}-${idx}`, true, {
                                                                        fileName: "[project]/components/ai-tools-page.tsx",
                                                                        lineNumber: 1208,
                                                                        columnNumber: 25
                                                                    }, this)),
                                                                s.analyticsTasks.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] text-muted-foreground",
                                                                    children: "No per-task events yet"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                                    lineNumber: 1217,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/ai-tools-page.tsx",
                                                            lineNumber: 1206,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ai-tools-page.tsx",
                                                    lineNumber: 1201,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ai-tools-page.tsx",
                                            lineNumber: 1178,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ai-tools-page.tsx",
                                    lineNumber: 987,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 962,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 956,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        title: "Neural Engine Optimization",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"], {
                            className: "h-5 w-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/ai-tools-page.tsx",
                            lineNumber: 1230,
                            columnNumber: 17
                        }, void 0),
                        collapsible: true,
                        defaultOpen: false,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                        label: "GPU Core",
                                        sub: "Hardware Acceleration",
                                        enabled: s.gpuAcceleration,
                                        toggle: ()=>u("gpuAcceleration", !s.gpuAcceleration)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1235,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                        label: "Ram Persistence",
                                        sub: "Hot-Cache Models",
                                        enabled: s.cacheModels,
                                        toggle: ()=>u("cacheModels", !s.cacheModels)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1236,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleCard, {
                                        label: "Auto-Acquire",
                                        sub: "Model Fetcher",
                                        enabled: s.autoDownloadModels,
                                        toggle: ()=>u("autoDownloadModels", !s.autoDownloadModels)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1237,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-[11px] font-semibold tracking-wide text-muted-foreground ml-1",
                                                children: "VRAM Ceiling"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 1239,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Select, {
                                                value: s.vramLimit,
                                                onChange: (v)=>u("vramLimit", v),
                                                options: [
                                                    {
                                                        value: "auto",
                                                        label: "Auto-Alloc"
                                                    },
                                                    {
                                                        value: "8",
                                                        label: "8GB Cap"
                                                    },
                                                    {
                                                        value: "16",
                                                        label: "16GB Cap"
                                                    }
                                                ]
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 1240,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1238,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools-page.tsx",
                                lineNumber: 1234,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-8 p-6 bg-emerald-500/[0.03] border border-emerald-500/10 rounded-2xl flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 1250,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-semibold tracking-wide text-emerald-400",
                                                children: "Optimization Engine Engaged"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ai-tools-page.tsx",
                                                lineNumber: 1251,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] font-mono text-muted-foreground/60",
                                        children: "Runtime: 62.4ms | Efficiency: 98.2%"
                                    }, void 0, false, {
                                        fileName: "[project]/components/ai-tools-page.tsx",
                                        lineNumber: 1253,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ai-tools-page.tsx",
                                lineNumber: 1248,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 1228,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 689,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-16 flex items-center justify-between opacity-30 px-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-semibold tracking-wide text-muted-foreground",
                        children: "Cygnova Nexus Neural Operations"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 1259,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] font-mono font-bold",
                        children: "STATION v3.2_ALPHA"
                    }, void 0, false, {
                        fileName: "[project]/components/ai-tools-page.tsx",
                        lineNumber: 1260,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ai-tools-page.tsx",
                lineNumber: 1258,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ai-tools-page.tsx",
        lineNumber: 655,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/ai-tools/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AITools
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ai$2d$tools$2d$page$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ai-tools-page.tsx [app-ssr] (ecmascript)");
"use client";
;
;
function AITools() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "theme-ai-tools",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ai$2d$tools$2d$page$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AIToolsPage"], {}, void 0, false, {
            fileName: "[project]/app/ai-tools/page.tsx",
            lineNumber: 8,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/ai-tools/page.tsx",
        lineNumber: 7,
        columnNumber: 11
    }, this);
}
}),
];

//# sourceMappingURL=_577f3408._.js.map