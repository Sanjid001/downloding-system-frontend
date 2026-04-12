"use client"

import { useState } from "react"
import {
  Gem,
  User,
  Globe,
  Github,
  Mail,
  ExternalLink,
  Server,
  Cpu,
  HardDrive,
  Monitor,
  Wifi,
  Shield,
  Zap,
  Code2,
  Layers,
  BrainCircuit,
  Volume2,
  Subtitles,
  Languages,
  Activity,
  Download,
  CheckCircle2,
  Copy,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"

/* ═══ Info Card ═══ */
function InfoCard({ icon: Icon, title, children, accent = false }: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
  accent?: boolean
}) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-primary/20",
      accent ? "border-primary/15" : "border-border"
    )}>
      {accent && <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />}
      <div className="relative px-6 py-4 border-b border-border/60 flex items-center gap-3">
        <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", accent ? "bg-primary/15" : "bg-secondary")}>
          <Icon className={cn("h-4 w-4", accent ? "text-primary" : "text-muted-foreground")} />
        </div>
        <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
      </div>
      <div className="relative px-6 py-5 space-y-4">{children}</div>
    </div>
  )
}

/* ═══ Detail Row ═══ */
function DetailRow({ label, value, mono = false, copyable = false }: {
  label: string
  value: string
  mono?: boolean
  copyable?: boolean
}) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.warn("Copy unavailable in this environment:", err)
    }
  }
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-muted-foreground whitespace-nowrap">{label}</span>
      <div className="flex items-center gap-2">
        <span className={cn("text-sm text-foreground text-right", mono && "font-mono text-xs")}>{value}</span>
        {copyable && (
          <button onClick={handleCopy} className="p-1 rounded hover:bg-secondary transition-colors" aria-label="Copy value">
            {copied ? <CheckCircle2 className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3 text-muted-foreground" />}
          </button>
        )}
      </div>
    </div>
  )
}

/* ═══ Feature Card ═══ */
function FeatureCard({ icon: Icon, title, description, badge }: {
  icon: React.ElementType
  title: string
  description: string
  badge?: string
}) {
  return (
    <div className="group flex items-start gap-3 rounded-lg bg-secondary/30 border border-border/50 p-4 transition-all hover:border-primary/20 hover:bg-secondary/40">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/15 transition-colors">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground">{title}</p>
          {badge && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-muted-foreground/30 shrink-0 mt-1" />
    </div>
  )
}

/* ═══ Connection Indicator ═══ */
function ConnectionRow({ label, status, endpoint }: { label: string; status: "connected" | "offline" | "ready"; endpoint?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-secondary/20 px-4 py-3 border border-border/30">
      <div className="flex items-center gap-3">
        <div className={cn(
          "h-2 w-2 rounded-full",
          status === "connected" && "bg-emerald-500 status-dot-pulse",
          status === "ready" && "bg-primary animate-pulse",
          status === "offline" && "bg-muted-foreground"
        )} />
        <span className="text-sm text-foreground font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {endpoint && <span className="text-xs font-mono text-muted-foreground">{endpoint}</span>}
        <span className={cn(
          "text-xs font-semibold capitalize",
          status === "connected" && "text-emerald-400",
          status === "ready" && "text-primary",
          status === "offline" && "text-muted-foreground"
        )}>{status}</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════ */
/*            ABOUT STUDIO PAGE               */
/* ═══════════════════════════════════════════ */
export function AboutStudioPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1100px]">
      <PageHeader title="About Studio" description="CYGNOVA NEXUS DL - Studio details, capabilities, and connection information" />

      {/* Studio Hero */}
      <div className="glow-border rounded-xl border border-primary/15 bg-card/70 backdrop-blur-md overflow-hidden mb-6">
        <div className="relative px-8 py-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-3xl font-extrabold tracking-widest text-primary drop-shadow-[0_0_20px_oklch(0.80_0.16_85_/_0.4)]">C</span>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground">CYGNOVA NEXUS DL</h2>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-[600px]">
                Advanced AI-powered media download and processing studio. Combines cutting-edge neural networks for subtitle generation, voice dubbing, lip synchronization, and emotion-aware speech synthesis into a unified command center.
              </p>
              <div className="flex items-center gap-4 mt-3 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">v3.2.0</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">Stable</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-info/15 text-info border border-info/20">Local AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {/* Studio Capabilities */}
        <InfoCard icon={Layers} title="Studio Capabilities" accent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FeatureCard icon={Download} title="Nexus Download Engine" description="Multi-threaded high-speed downloads with format detection and quality optimization" badge="Core" />
            <FeatureCard icon={Subtitles} title="AI Subtitle Generation" description="Whisper v3 powered real-time transcription in 98+ languages with ASS styling" badge="AI" />
            <FeatureCard icon={Languages} title="Neural Voice Dubbing" description="14+ language automatic dubbing with voice matching and prosody transfer" badge="AI" />
            <FeatureCard icon={Activity} title="Lip Sync Analysis" description="MediaPipe-based facial landmark tracking for audio-visual synchronization" badge="New" />
            <FeatureCard icon={Volume2} title="TTS Engine Suite" description="Kokoro, Coqui XTTS, Piper, Bark - multiple local TTS engines with voice cloning" />
            <FeatureCard icon={BrainCircuit} title="Emotion Detection" description="Real-time speech emotion analysis for context-aware dubbing and narration" badge="AI" />
          </div>
        </InfoCard>

        {/* Founder Info */}
        <InfoCard icon={User} title="Founder & Developer">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
                <User className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-foreground">CYGNOVA Studio</h4>
                <p className="text-sm text-muted-foreground">Independent AI / Media Studio</p>
                <p className="text-xs text-muted-foreground/60 mt-0.5">Specializing in local AI-powered media processing tools</p>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <DetailRow label="Organization" value="CYGNOVA" />
              <DetailRow label="Focus" value="AI-Powered Media Processing" />
              <DetailRow label="Tech Stack" value="Python, TypeScript, CUDA, ONNX" />
              <DetailRow label="AI Models" value="Whisper, XTTS, Ollama, MediaPipe" />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary gap-2"
              onClick={() => window.open("https://github.com", "_blank")}
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary gap-2"
              onClick={() => window.open("https://cygnova.ai", "_blank")}
            >
              <Globe className="h-3.5 w-3.5" /> Website
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary gap-2"
              onClick={() => window.open("mailto:contact@cygnova.ai", "_self")}
            >
              <Mail className="h-3.5 w-3.5" /> Contact
            </Button>
          </div>
        </InfoCard>

        {/* System & Connection Details */}
        <InfoCard icon={Server} title="System Connections">
          <div className="space-y-2">
            <ConnectionRow label="Ollama (Local LLM)" status="connected" endpoint="localhost:11434" />
            <ConnectionRow label="Whisper STT" status="connected" endpoint="Local CUDA" />
            <ConnectionRow label="Kokoro TTS Engine" status="ready" endpoint="Local" />
            <ConnectionRow label="Coqui XTTS v2" status="ready" endpoint="Local" />
            <ConnectionRow label="MediaPipe Lip Sync" status="connected" endpoint="Local" />
            <ConnectionRow label="Download Servers" status="connected" endpoint="8 threads" />
            <ConnectionRow label="Cloud TTS (Optional)" status="offline" endpoint="Not configured" />
          </div>
        </InfoCard>

        {/* Technical Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <InfoCard icon={Monitor} title="Runtime Environment">
            <div className="space-y-2">
              <DetailRow label="Platform" value="Windows 11" />
              <DetailRow label="Architecture" value="x86_64" />
              <DetailRow label="Python" value="3.11.7" mono />
              <DetailRow label="Node.js" value="20.11.0" mono />
              <DetailRow label="CUDA" value="12.4" mono />
              <DetailRow label="ONNX Runtime" value="1.17.1" mono />
            </div>
          </InfoCard>

          <InfoCard icon={Cpu} title="Hardware Profile">
            <div className="space-y-2">
              <DetailRow label="GPU" value="NVIDIA RTX Series" />
              <DetailRow label="VRAM" value="24 GB GDDR6X" />
              <DetailRow label="RAM" value="32 GB DDR5" />
              <DetailRow label="CPU" value="AMD Ryzen 9" />
              <DetailRow label="Storage" value="2 TB NVMe SSD" />
              <DetailRow label="Network" value="1 Gbps Ethernet" />
            </div>
          </InfoCard>
        </div>

        {/* Build Info */}
        <InfoCard icon={Code2} title="Build Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            <DetailRow label="Version" value="v3.2.0" />
            <DetailRow label="Build" value="2026.03.02-stable" mono />
            <DetailRow label="Engine" value="CYGNOVA Core v3" />
            <DetailRow label="License" value="Proprietary" />
            <DetailRow label="Release Channel" value="Stable" />
            <DetailRow label="Auto Update" value="Enabled" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary gap-2"
              onClick={() => window.open("https://cygnova.ai/releases", "_blank")}
            >
              <ExternalLink className="h-3.5 w-3.5" /> Release Notes
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary gap-2"
              onClick={() => window.open("https://cygnova.ai/releases", "_blank")}
            >
              <Shield className="h-3.5 w-3.5" /> Check for Updates
            </Button>
          </div>
        </InfoCard>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 pb-8">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
            <span className="text-[11px] text-muted-foreground font-mono">CYGNOVA NEXUS DL v3.2.0</span>
          </div>
          <span className="text-[10px] text-muted-foreground/40">Built with precision for creators</span>
        </div>
      </div>
    </div>
  )
}
