"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Download,
  BrainCircuit,
  Zap,
  Settings,
  Archive,
  Gem,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Scissors,
  ShieldCheck,
  Mic,
  HelpCircle,
  Battery,
  Database,
  Activity,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navGroups = [
  {
    title: "Core",
    items: [
      { href: "/", label: "Dashboard", icon: Home },
      { href: "/downloads", label: "Quantum DL", icon: Download },
      { href: "/conversions", label: "Synthesis Lab", icon: BrainCircuit },
      { href: "/ai-tools", label: "Neural Foundry", icon: Zap },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/system", label: "System Brain", icon: ShieldCheck },
      { href: "/system/process", label: "Process Flow", icon: Activity },
      { href: "/optimization", label: "Core Sync", icon: Gauge },
      { href: "/settings", label: "Architecture", icon: Settings },
      { href: "/history", label: "Archive Matrix", icon: Archive },
    ],
  },
  {
    title: "Creative",
    items: [
      { href: "/video-editor", label: "Video Editor", icon: Scissors },
      { href: "/voice-control", label: "Voice Control", icon: Mic },
      { href: "/source-manager", label: "Source Matrix", icon: Database },
    ],
  },
  {
    title: "Support",
    items: [
      { href: "/security-dashboard", label: "Security Hub", icon: ShieldCheck },
      { href: "/energy-dashboard", label: "Energy Core", icon: Battery },
      { href: "/help-system", label: "Help System", icon: HelpCircle },
      { href: "/about", label: "Developer", icon: Gem },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 nexus-side-shell",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="relative overflow-hidden border-b border-sidebar-border/70 px-4 py-5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/10 to-transparent" />
        {!collapsed ? (
          <div className="relative flex flex-col items-start gap-1">
            <span className="text-2xl font-extrabold tracking-[0.23em] text-primary drop-shadow-[0_0_18px_oklch(0.80_0.16_85/0.35)]">
              CYGNOVA
            </span>
            <span className="text-[10px] tracking-[0.35em] text-muted-foreground uppercase">
              NEXUS STUDIO
            </span>
            <span className="mt-3 inline-flex rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase text-primary">
              0v ready
            </span>
          </div>
        ) : (
          <div className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-3xl bg-primary/15 border border-primary/30">
            <span className="text-sm font-black text-primary">N</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-4">
            {!collapsed && (
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {group.title}
              </p>
            )}
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200 nexus-nav-item",
                      isActive
                        ? "bg-primary/15 text-primary nexus-nav-active"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/75"
                    )}
                  >
                    <item.icon className={cn("h-4 w-4 shrink-0", isActive && "text-primary drop-shadow-[0_0_6px_oklch(0.80_0.16_85/0.5)]")} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-sidebar-border/60 p-3 nexus-side-footer">
        {!collapsed && (
          <div className="mb-3 rounded-3xl border border-sidebar-border/50 bg-secondary/20 px-3 py-3 text-sm text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground/70">AI Pulse</p>
            <p className="mt-1 text-sm font-semibold text-foreground">Neural core online</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center justify-center rounded-2xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary/70"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>
    </aside>
  )
}

