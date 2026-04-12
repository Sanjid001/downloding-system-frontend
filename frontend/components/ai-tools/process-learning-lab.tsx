"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  BrainCircuit,
  CheckCircle2,
  FileVideo,
  History,
  Link2,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Upload,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { nexusApi, type ProcessLearningWorkflow } from "@/lib/api"

type WorkflowState = ProcessLearningWorkflow | null
type OllamaRuntimeState = {
  status?: string
  endpoint?: string
  models?: string[]
  message?: string
  stale?: boolean
  cache_hit?: boolean
}

function looksLikeVisionModel(modelName: string) {
  const lower = String(modelName || "").toLowerCase()
  return ["vl", "vision", "llava", "moondream", "minicpm-v", "minicpmv", "qwen25vl", "qwen2.5-vl", "qwen2-vl", "internvl", "ovis"].some((token) =>
    lower.includes(token)
  )
}

export function ProcessLearningLab() {
  const uploadRef = useRef<HTMLInputElement | null>(null)
  const [videoFiles, setVideoFiles] = useState<File[]>([])
  const [sourceUrl, setSourceUrl] = useState("")
  const [notes, setNotes] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("Upload screen recordings and files - the system will learn from all of them to become smarter.")
  const [workflow, setWorkflow] = useState<WorkflowState>(null)
  const [history, setHistory] = useState<ProcessLearningWorkflow[]>([])
  const [stats, setStats] = useState<{ workflow_count?: number; domain_count?: number } | null>(null)
  const [ollamaRuntime, setOllamaRuntime] = useState<OllamaRuntimeState | null>(null)
  const [runtimeBusy, setRuntimeBusy] = useState(false)
  const [preferredModel, setPreferredModel] = useState("")

  const loadHistory = async () => {
    try {
      const res = await nexusApi.listProcessLearningWorkflows(12)
      setHistory(Array.isArray(res?.items) ? res.items : [])
      setStats(res?.stats || null)
    } catch (err) {
      console.warn("Process learning history load failed", err)
    }
  }

  const loadRuntime = async () => {
    setRuntimeBusy(true)
    try {
      const res = await nexusApi.getOllamaStatus()
      const models = Array.isArray(res?.models) ? res.models.map((item: unknown) => String(item || "")) : []
      const visionModels = models.filter(looksLikeVisionModel)
      setOllamaRuntime({ ...res, models })
      setPreferredModel((current) => current || visionModels[0] || "")
    } catch (err) {
      console.warn("Ollama runtime load failed", err)
      setOllamaRuntime({ status: "error", models: [], message: "Ollama runtime probe failed" })
    } finally {
      setRuntimeBusy(false)
    }
  }

  useEffect(() => {
    void loadHistory()
    void loadRuntime()
  }, [])

  const hintCount = useMemo(() => {
    if (!workflow?.domain_hints) return 0
    return Object.keys(workflow.domain_hints).length
  }, [workflow])

  const availableVisionModels = useMemo(() => {
    const models = Array.isArray(ollamaRuntime?.models) ? ollamaRuntime.models : []
    return models.filter(looksLikeVisionModel)
  }, [ollamaRuntime])

  const runAnalysis = async () => {
    if (!videoFiles.length || busy) return
    setBusy(true)
    setMessage("Analyzing multiple videos and files, extracting reusable workflow hints, and saving domain memory...")
    try {
      const res = await nexusApi.analyzeProcessLearningVideos({
        files: videoFiles,
        source_url: sourceUrl,
        notes,
        preferred_model: preferredModel || undefined,
      })
      const items = res?.workflows || []
      if (items.length > 0) {
        setWorkflow(items[0]) // Show first workflow
      }
      setStats(res?.stats || null)
      setMessage(`Learned from ${items.length} workflow${items.length === 1 ? '' : 's'} successfully.`)
      await loadHistory()
    } catch (err: any) {
      const detail = String(err?.message || err || "Unknown analysis failure")
      setMessage(detail)
    } finally {
      setBusy(false)
    }
  }

  const openWorkflow = async (workflowId: string) => {
    try {
      const res = await nexusApi.getProcessLearningWorkflow(workflowId)
      if (res?.workflow) {
        setWorkflow(res.workflow)
        if (res.workflow.vision_model_used) {
          setPreferredModel((current) => current || String(res.workflow.vision_model_used || ""))
        }
        setMessage(res.workflow.summary || "Workflow loaded.")
      }
    } catch (err) {
      console.warn("Workflow load failed", err)
    }
  }

  const openReport = async (path: string) => {
    try {
      await nexusApi.openFile(path)
    } catch (err) {
      console.warn("Open file failed", err)
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-8">
        <div className="space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 text-primary">
                <BrainCircuit className="h-4 w-4" />
                <span className="text-[11px] font-semibold tracking-[0.24em] uppercase">Learning Resources</span>
              </div>
              <h4 className="mt-3 text-xl font-semibold text-foreground">Teach the system from your videos and files</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Upload multiple screen recordings, documents, and resources. The AI will analyze everything to learn site behaviors, workflows, and become smarter at downloading.
              </p>
            </div>
            <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-right">
              <p className="text-[10px] font-semibold tracking-wide text-primary">RESOURCES LEARNED</p>
              <p className="mt-1 text-lg font-mono font-bold text-foreground">{stats?.workflow_count || 0}</p>
              <p className="text-[10px] text-muted-foreground">workflows</p>
            </div>
          </div>

          <div
            className="rounded-2xl border-2 border-dashed border-white/10 bg-black/20 px-6 py-10 text-center transition-all hover:border-primary/35 hover:bg-primary/[0.03] cursor-pointer"
            onClick={() => uploadRef.current?.click()}
          >
            <Upload className="mx-auto h-8 w-8 text-primary" />
            <p className="mt-4 text-sm font-semibold tracking-wide text-foreground">
              {videoFiles.length > 0 ? `${videoFiles.length} file${videoFiles.length === 1 ? '' : 's'} selected` : "Upload videos and learning resources"}
            </p>
            <p className="mt-2 text-[11px] tracking-wide text-muted-foreground">
              Supported: `.mp4`, `.mov`, `.mkv`, `.webm`, `.avi`, `.txt`, `.json`, `.pdf`, `.docx`
            </p>
          </div>
          <input
            ref={uploadRef}
            type="file"
            accept=".mp4,.mov,.mkv,.webm,.avi,.m4v,.txt,.json,.pdf,.docx,video/*,text/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            multiple
            className="hidden"
            onChange={(e) => setVideoFiles(Array.from(e.target.files || []))}
          />

          {videoFiles.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Selected Files</p>
              <div className="max-h-32 overflow-auto space-y-1">
                {videoFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-black/20 rounded-lg px-3 py-2 text-sm">
                    <span className="truncate">{file.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">{(file.size / 1024 / 1024).toFixed(1)}MB</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Source URL Hint</label>
              <div className="relative">
                <Input
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://example.com/post-or-folder"
                  className="h-11 bg-black/40 border-white/10 pr-10"
                />
                <Link2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/60" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Learned Site Knowledge</label>
              <div className="flex h-11 items-center rounded-xl border border-white/10 bg-black/40 px-4">
                <span className="text-sm font-mono text-foreground">{stats?.domain_count || 0}</span>
                <span className="ml-2 text-[11px] tracking-wide text-muted-foreground">sites with learned behaviors</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">VISION RUNTIME</p>
                <p className="mt-2 text-sm text-foreground">
                  {ollamaRuntime?.status === "connected"
                    ? `${availableVisionModels.length} vision model${availableVisionModels.length === 1 ? "" : "s"} detected from ${ollamaRuntime?.endpoint || "Ollama"}`
                    : ollamaRuntime?.message || "Ollama runtime not connected yet."}
                </p>
                {(ollamaRuntime?.stale || ollamaRuntime?.cache_hit) && (
                  <p className="mt-2 text-[11px] text-amber-300/90">Using cached runtime status.</p>
                )}
              </div>
              <Button variant="outline" onClick={() => void loadRuntime()} className="border-white/10 hover:bg-white/5" disabled={runtimeBusy}>
                {runtimeBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Probe
              </Button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Preferred Vision Model</label>
                <select
                  value={preferredModel}
                  onChange={(e) => setPreferredModel(e.target.value)}
                  className="w-full h-11 rounded-xl border border-white/10 bg-black/40 px-4 text-sm text-foreground outline-none"
                >
                  <option value="">Auto-best available</option>
                  {availableVisionModels.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center rounded-xl border border-white/10 bg-black/30 px-4 text-[11px] tracking-wide text-muted-foreground">
                Live models: {Array.isArray(ollamaRuntime?.models) ? ollamaRuntime?.models?.length || 0 : 0}
              </div>
            </div>

            {availableVisionModels.length > 0 ? (
              <p className="mt-3 text-xs leading-5 text-primary/80">
                Detected vision models: {availableVisionModels.join(", ")}
              </p>
            ) : (
              <p className="mt-3 text-xs leading-5 text-amber-200/90">
                No vision-capable model is visible from the current Ollama runtime probe. Learner will stay in bootstrap mode.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold tracking-wide text-muted-foreground ml-1">Operator Notes</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional: describe what the system should learn from these resources - site behaviors, download patterns, UI workflows, etc."
              className="min-h-[120px] resize-none bg-black/40 border-white/10"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={runAnalysis}
              disabled={!videoFiles.length || busy}
              className="bg-primary hover:bg-primary/90 text-white font-semibold tracking-wide"
            >
              {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Learn from Resources
            </Button>
            <Button variant="outline" onClick={() => void loadHistory()} className="border-white/10 hover:bg-white/5">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh Memory
            </Button>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3">
            <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">Learning Status</p>
            <p className="mt-2 text-sm leading-6 text-foreground">{message}</p>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <History className="h-4 w-4 text-primary" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">Learning History</span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">{history.length} learned</span>
          </div>
          <div className="space-y-3 max-h-[460px] overflow-auto pr-1">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => void openWorkflow(item.id)}
                className="w-full rounded-2xl border border-white/5 bg-black/20 p-4 text-left transition-all hover:border-primary/20 hover:bg-primary/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.video_name}</p>
                    <p className="mt-1 text-[11px] tracking-wide text-muted-foreground">{item.created_at}</p>
                  </div>
                  <FileVideo className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">{item.summary}</p>
              </button>
            ))}
            {history.length === 0 && (
              <div className="rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground">
                No learned workflow yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {workflow && (
        <div className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr] gap-8">
          <div className="space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Workflow Digest</p>
                <h5 className="mt-3 text-xl font-semibold">{workflow.video_name}</h5>
              </div>
              {workflow.report_path ? (
                <Button variant="outline" onClick={() => void openReport(workflow.report_path!)} className="border-white/10 hover:bg-white/5">
                  Open Report
                </Button>
              ) : null}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">READINESS</p>
                <p className="mt-2 text-sm font-bold text-foreground">{workflow.automation_readiness || "bootstrap"}</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">DURATION</p>
                <p className="mt-2 text-sm font-bold text-foreground">{workflow.duration_sec || 0}s</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">DOMAINS</p>
                <p className="mt-2 text-sm font-bold text-foreground">{workflow.domains?.length || 0}</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">HINT SETS</p>
                <p className="mt-2 text-sm font-bold text-foreground">{hintCount}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">VISION MODEL USED</p>
                <p className="mt-2 text-sm font-bold text-foreground">{workflow.vision_model_used || "bootstrap only"}</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">VISION MODELS SEEN</p>
                <p className="mt-2 text-sm font-bold text-foreground">{workflow.available_vision_models?.length || 0}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">SUMMARY</p>
              <p className="mt-3 text-sm leading-6 text-foreground">{workflow.summary}</p>
              {!!workflow.available_vision_models?.length && (
                <p className="mt-3 text-xs leading-5 text-primary/80">
                  Runtime vision models for this run: {workflow.available_vision_models.join(", ")}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-4 w-4 text-primary" />
                <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">SAFETY / BLOCKERS</p>
              </div>
              <div className="mt-4 space-y-2">
                {(workflow.blockers || []).length > 0 ? (
                  (workflow.blockers || []).map((blocker, idx) => (
                    <div key={`${blocker}-${idx}`} className="rounded-xl border border-amber-500/15 bg-amber-500/[0.04] px-3 py-2 text-xs text-amber-200/90">
                      {blocker}
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] px-3 py-2 text-xs text-emerald-300">
                    No blocker was extracted from the workflow evidence.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Extracted Steps</p>
              <div className="mt-5 space-y-3">
                {(workflow.steps || []).map((step, idx) => (
                  <div key={`${step.kind}-${idx}`} className="rounded-2xl border border-white/5 bg-black/20 p-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">{step.label}</span>
                          <span className="text-[10px] font-mono text-muted-foreground">{step.timestamp_sec}s</span>
                        </div>
                        {!!step.domain && <p className="mt-1 text-[11px] text-primary/80">{step.domain}</p>}
                        {!!step.details && <p className="mt-2 text-xs leading-5 text-muted-foreground">{step.details}</p>}
                      </div>
                    </div>
                  </div>
                ))}
                {(workflow.steps || []).length === 0 && (
                  <div className="rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground">
                    No step timeline yet. Add a cleaner recording or install a vision-capable model like `qwen2.5vl`.
                  </div>
                )}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">Reusable Domain Hints</p>
              <div className="mt-5 space-y-4">
                {Object.entries(workflow.domain_hints || {}).map(([domain, hint]) => (
                  <div key={domain} className="rounded-2xl border border-white/5 bg-black/20 p-4">
                    <p className="text-sm font-semibold text-foreground">{domain}</p>
                    {!!hint.click_texts?.length && (
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Click texts: {hint.click_texts.join(" | ")}
                      </p>
                    )}
                    {!!hint.keyword_hints?.length && (
                      <p className="mt-2 text-xs leading-5 text-primary/80">
                        Keywords: {hint.keyword_hints.join(", ")}
                      </p>
                    )}
                    {!!hint.linked_domains?.length && (
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Linked domains: {hint.linked_domains.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
                {Object.keys(workflow.domain_hints || {}).length === 0 && (
                  <div className="rounded-2xl border border-white/5 bg-black/20 px-4 py-5 text-sm text-muted-foreground">
                    Domain hints will appear here after the learner can confidently read frame actions.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
