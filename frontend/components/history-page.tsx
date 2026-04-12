import { useState, useEffect } from "react"
import {
  History,
  FileVideo,
  FileAudio,
  File,
  Trash2,
  FolderOpen,
  Search,
  Download,
  Calendar,
  HardDrive,
  Filter,
  CheckCircle2,
  X,
  RotateCw,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { nexusApi } from "@/lib/api"

interface HistoryItem {
  id: number | string
  filename: string
  title?: string
  url: string
  size: string
  date: string
  type: "video" | "audio" | "file"
  subtitleGenerated: boolean
  dubbingDone: boolean
  status: "completed" | "failed"
}

function getFileIcon(type: string) {
  switch (type) {
    case "video":
      return FileVideo
    case "audio":
      return FileAudio
    default:
      return File
  }
}

export function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    const q = new URLSearchParams(window.location.search).get("q") || ""
    if (q.trim()) setSearchQuery(q.trim())
  }, [])

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await nexusApi.getHistory()
        setHistory(data || [])
      } catch (e) {
        console.warn("Failed to fetch history", e)
      } finally {
        setLoading(false)
      }
    }
    fetchHistory()
  }, [])

  const filteredHistory = history.filter((item) => {
    const name = item.filename || item.title || ""
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === "all" || item.type === filterType
    return matchesSearch && matchesType
  })

  const totalFiles = history.length
  const completedFiles = history.filter(h => h.status === "completed").length

  const handleClearHistory = async () => {
    if (confirm("Clear all history entries?")) {
      await nexusApi.clearHistory()
      setHistory([])
    }
  }

  const handleRemoveItem = async (id: any) => {
    await nexusApi.deleteHistoryItem(id)
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="p-8 lg:p-12 max-w-[1500px] animate-in fade-in duration-700">
      <PageHeader
        title="Archive Matrix"
        description="Encrypted log of all historical media acquisitions and neural operations."
      />

      {/* ═══ Stats ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <StatMini icon={<Download className="h-5 w-5 text-primary" />} label="Total Neural Links" value={String(totalFiles)} subtext="Session History" />
        <StatMini icon={<CheckCircle2 className="h-5 w-5 text-emerald-400" />} label="Verified Downloads" value={String(completedFiles)} subtext="Integrity Confirmed" />
        <StatMini icon={<HardDrive className="h-5 w-5 text-primary" />} label="Archive Partition" value="W: /nexus" subtext="Distributed Storage" />
      </div>

      {/* ═══ Control Bar ═══ */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-primary opacity-50" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search synaptic logs..."
            className="w-full h-12 bg-white/[0.03] border border-white/5 rounded-2xl pl-12 pr-4 text-sm focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/30 font-medium"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="h-12 w-full md:w-40 rounded-2xl bg-white/[0.03] border border-white/5 text-xs font-bold uppercase tracking-widest px-4 focus:outline-none focus:border-primary/50 transition-all appearance-none"
          >
            <option value="all">All Modules</option>
            <option value="video">Video Matrix</option>
            <option value="audio">Audio Waves</option>
          </select>
          <Button
            variant="outline"
            className="h-12 px-6 border-white/5 bg-white/[0.02] text-destructive hover:bg-destructive/10 hover:border-destructive/20 rounded-2xl font-black uppercase tracking-widest text-[10px]"
            onClick={handleClearHistory}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Wipe Logs
          </Button>
        </div>
      </div>

      {/* ═══ Data Matrix ═══ */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 opacity-20">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-xs font-black uppercase tracking-[0.5em]">Syncing Archive...</p>
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/5 bg-white/[0.01] p-24 text-center">
          <History className="h-16 w-16 text-muted-foreground/20 mx-auto mb-6" />
          <p className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground/40">No entries found in archive matrix</p>
        </div>
      ) : (
        <div className="rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="grid grid-cols-[1fr_120px_160px_120px_60px] gap-6 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <span>Identification</span>
            <span>Scale</span>
            <span>Timestamp</span>
            <span>Neural Status</span>
            <span className="text-right">Ops</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/[0.03]">
            {filteredHistory.map((item: any) => {
              const FileIcon = getFileIcon(item.type || 'video')
              const name = item.filename || item.title || "Unknown Asset"
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-[1fr_120px_160px_120px_60px] gap-6 items-center px-8 py-5 hover:bg-white/[0.03] transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform">
                      <FileIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground truncate tracking-tight">{name}</p>
                      <div className="flex items-center gap-2 mt-1.5 overflow-hidden">
                        <span className="px-2 py-0.5 rounded-md bg-white/5 text-[9px] font-bold text-muted-foreground uppercase border border-white/5">
                          {item.quality || 'N/A'}
                        </span>
                        {item.subtitleGenerated && (
                          <span className="px-2 py-0.5 rounded-md bg-primary/15 text-[9px] font-bold text-primary uppercase border border-primary/20">SUB</span>
                        )}
                        {item.dubbingDone && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-[9px] font-bold text-emerald-400 uppercase border border-emerald-500/20">DUB</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground font-medium">{item.size || 'Calculated'}</span>
                  <span className="text-[11px] font-medium text-muted-foreground/80">{item.date || 'T-Sync Missing'}</span>
                  <div>
                    <span className={cn(
                      "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                      item.status === "completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" : "bg-destructive/10 text-destructive border border-destructive/10"
                    )}>
                      <div className={cn("h-1.5 w-1.5 rounded-full", item.status === "completed" ? "bg-emerald-400 shadow-[0_0_8px_bg-emerald-400]" : "bg-destructive")} />
                      {item.status === "completed" ? "Verified" : "Corrupt"}
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all opacity-0 group-hover:opacity-100"
                      onClick={() => nexusApi.openFolder(item.file_path)}
                      title="Access Local Node"
                    >
                      <FolderOpen className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2.5 rounded-xl bg-white/5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all opacity-0 group-hover:opacity-100"
                      onClick={() => handleRemoveItem(item.id)}
                      title="Purge Synapse"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="mt-12 flex items-center justify-between px-4 opacity-20">
        <span className="text-[10px] font-black uppercase tracking-[0.5em]">Archive Partition v6.2.1</span>
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-mono">SECTOR_SIZE: 4096</span>
          <span className="text-[10px] font-mono">ENCRYPTION: AES-256-XTS</span>
        </div>
      </div>
    </div>
  )
}

function StatMini({ icon, label, value, subtext }: { icon: React.ReactNode; label: string; value: string; subtext?: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/5 px-6 py-5 transition-all hover:bg-white/[0.05] hover:border-primary/20 group">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground font-mono tabular-nums leading-tight">{value}</p>
        {subtext && <p className="text-[10px] text-muted-foreground/60 font-medium uppercase tracking-tighter mt-1">{subtext}</p>}
      </div>
    </div>
  )
}
