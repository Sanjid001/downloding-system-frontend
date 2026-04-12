import {
  Activity,
  Brain,
  Database,
  Network,
  Shield,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react"

export interface NexusVisualPhase {
  id: string
  title: string
  description: string
  statusKey: string
  icon: string
  accentClass: string
}

export interface NexusKpiDefinition {
  id: string
  label: string
  icon: LucideIcon
  hint: string
}

export const nexusVisualPhases: NexusVisualPhase[] = [
  {
    id: "intake",
    title: "Signal Intake",
    description: "Capture download events, task metadata, and source signals.",
    statusKey: "phase_1_complete",
    icon: "01",
    accentClass: "from-blue-500/40 to-cyan-400/20",
  },
  {
    id: "analysis",
    title: "Deep Analysis",
    description: "Run AI quality checks, rank priorities, and map flow risks.",
    statusKey: "phase_3_complete",
    icon: "02",
    accentClass: "from-violet-500/40 to-fuchsia-400/20",
  },
  {
    id: "optimize",
    title: "Quantum Optimize",
    description: "Tune processing path and adapt runtime strategy in real time.",
    statusKey: "phase_6_complete",
    icon: "03",
    accentClass: "from-emerald-500/40 to-teal-400/20",
  },
  {
    id: "synthesis",
    title: "Dub Synthesis",
    description: "Generate dubbing, subtitle alignment, and stage intelligence.",
    statusKey: "phase_7_complete",
    icon: "04",
    accentClass: "from-orange-500/40 to-amber-400/20",
  },
  {
    id: "delivery",
    title: "Secure Delivery",
    description: "Finalize outputs, sync to storage, and close process telemetry.",
    statusKey: "phase_8_complete",
    icon: "05",
    accentClass: "from-pink-500/40 to-rose-400/20",
  },
]

export const nexusPrimaryKpis: NexusKpiDefinition[] = [
  {
    id: "components",
    label: "Integrated Components",
    icon: Workflow,
    hint: "System module readiness",
  },
  {
    id: "throughput",
    label: "Download Throughput",
    icon: Activity,
    hint: "Live backend download rate",
  },
  {
    id: "aiLoad",
    label: "AI Compute Load",
    icon: Brain,
    hint: "CPU and GPU activity blend",
  },
  {
    id: "memory",
    label: "Memory Pressure",
    icon: Database,
    hint: "RAM utilization",
  },
]

export const nexusCommandCards: Array<{
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
}> = [
  { id: "neural", title: "Neural Core", subtitle: "AI orchestration online", icon: Sparkles },
  { id: "network", title: "Federated Net", subtitle: "Peer sync monitoring", icon: Network },
  { id: "security", title: "Security Grid", subtitle: "Threat surface guarded", icon: Shield },
  { id: "energy", title: "Energy Logic", subtitle: "Adaptive power strategy", icon: Zap },
]
