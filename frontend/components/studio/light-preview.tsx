"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { PanelHeader } from "./primitives"
import { SvgIcon } from "./icons"
import { clamp, lightTint, rgba } from "./data"
import { lightBlobStyle, lightShapeRadius } from "./light-visual"
import type { Light } from "./types"

export function LightPreviewPanel({
  selected,
  collapsed,
  onCollapse,
  onClose,
  className,
}: {
  selected: Light
  collapsed: boolean
  onCollapse: () => void
  onClose: () => void
  className?: string
}) {
  const [locked, setLocked] = useState(false)
  const [refreshTick, setRefreshTick] = useState(0)
  const tint = lightTint(selected)
  const gradientMix = clamp(selected.gradientOpacity * (0.25 + selected.gradient * 0.75), 0, 1)
  const showGradient = gradientMix > 0.02

  return (
    <section aria-label="Light preview" className={cn("st-panel flex-none", className)}>
      <PanelHeader
        title="Light Preview"
        meta={<span className="tabular-nums">1024 × 1024</span>}
        actions={
          <>
            <button
              type="button"
              className="st-headbtn"
              aria-label="Refresh light preview"
              title="Refresh preview"
              onClick={() => setRefreshTick((n) => n + 1)}
            >
              <SvgIcon name="refresh" size={11} />
            </button>
            <button
              type="button"
              className="st-headbtn"
              aria-label={locked ? "Unlock preview" : "Lock preview"}
              aria-pressed={locked}
              title={locked ? "Unlock preview" : "Lock to this light"}
              style={locked ? { color: "var(--st-accent)" } : undefined}
              onClick={() => setLocked((v) => !v)}
            >
              <SvgIcon name={locked ? "lock" : "unlock"} size={11} />
            </button>
          </>
        }
        collapsed={collapsed}
        onCollapse={onCollapse}
        onClose={onClose}
      />
      {collapsed ? null : (
        <div className="flex flex-col gap-[4px] p-[5px]">
          <div className="relative h-[136px] overflow-hidden border border-[var(--st-ink)] bg-black">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 50% 50%, ${rgba(tint, 0.22)} 0%, transparent 64%)`,
              }}
            />
            <span aria-hidden className="st-preview-grid pointer-events-none absolute inset-0" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-[74%] w-[74%]">
                <span aria-hidden className="absolute inset-0 block" style={lightBlobStyle(selected)} />
                {showGradient ? (
                  <span
                    aria-hidden
                    className="absolute inset-0 block"
                    style={{
                      background: `linear-gradient(${90 + selected.gradientAngle}deg, ${selected.gradTop}, ${selected.gradBottom})`,
                      opacity: gradientMix,
                      mixBlendMode: "multiply",
                      borderRadius: lightShapeRadius(selected),
                      filter: `blur(${clamp((selected.featherX + selected.featherY) * 2, 0, 6)}px)`,
                    }}
                  />
                ) : null}
              </div>
            </div>
            <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/[0.07]" />
            <span aria-hidden className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-white/[0.07]" />
            <span
              key={refreshTick}
              aria-hidden
              className="st-preview-pulse pointer-events-none absolute inset-0"
            />
            <span className="pointer-events-none absolute left-[5px] top-[5px] bg-black/60 px-[5px] py-[1px] text-[9px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
              32-bit EXR
            </span>
            <span className="pointer-events-none absolute bottom-[5px] left-[5px] bg-black/60 px-[5px] py-[1px] text-[9px] text-[var(--st-text-2)]">
              {selected.shape}
            </span>
            <span className="pointer-events-none absolute bottom-[5px] right-[5px] flex items-center gap-[4px] bg-black/60 px-[5px] py-[1px] text-[9px] text-[var(--st-text-2)]">
              <span aria-hidden className="h-[5px] w-[5px] rounded-full" style={{ background: tint }} />
              {Math.round(selected.power)} W · {selected.kelvin} K
            </span>
            {locked ? (
              <span className="pointer-events-none absolute right-[5px] top-[5px] bg-black/60 px-[5px] py-[1px] text-[9px] text-[var(--st-accent)]">
                Locked
              </span>
            ) : null}
          </div>
          <div className="flex items-center justify-between gap-[6px] text-[10px] text-[var(--st-faint)]">
            <span className="truncate text-[var(--st-text-2)]">{selected.name}</span>
            <span className="flex-none">{selected.kind}</span>
          </div>
        </div>
      )}
    </section>
  )
}
