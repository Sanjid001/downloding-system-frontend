"use client"

import { useRef, useState, type DragEvent, type PointerEvent } from "react"
import { cn } from "@/lib/utils"
import { PanelHeader } from "./primitives"
import { SvgIcon } from "./icons"
import { PRESET_MIME, clamp, lightTint, rgba } from "./data"
import { lightBlobStyle } from "./light-visual"
import type { Light } from "./types"

type DragState = {
  id: string
  startNx: number
  startNy: number
  start: Light
}

export function EnvironmentCanvas({
  lights,
  selectedId,
  collapsed,
  onCollapse,
  onClose,
  onSelect,
  onEditStart,
  onPatch,
  onBlocked,
  onDropPreset,
  snap,
  showGrid,
  precisionDrag,
  showHints,
  className,
}: {
  lights: Light[]
  selectedId: string
  collapsed: boolean
  onCollapse: () => void
  onClose: () => void
  onSelect: (id: string) => void
  onEditStart: () => void
  onPatch: (id: string, patch: Partial<Light>) => void
  onBlocked: (message: string) => void
  onDropPreset: (presetId: string, lightId: string | null, x: number, y: number) => void
  snap: boolean
  showGrid: boolean
  precisionDrag: boolean
  showHints: boolean
  className?: string
}) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)
  const [dropping, setDropping] = useState(false)
  const [dropTarget, setDropTarget] = useState<string | null>(null)

  const visible = lights.filter((l) => l.visible)
  const glows = visible.map((light) => {
    const strength = clamp(0.12 + (light.power / 500) * 0.46, 0.08, 0.7)
    return `radial-gradient(ellipse ${Math.round(clamp(light.mapW * 150, 16, 90))}% ${Math.round(
      clamp(light.mapH * 110, 18, 80),
    )}% at ${(light.mapX * 100).toFixed(1)}% ${(light.mapY * 100).toFixed(1)}%, ${rgba(
      lightTint(light),
      strength,
    )} 0%, transparent 72%)`
  })
  const background = `${glows.join(", ")}, linear-gradient(180deg, #0b0c10 0%, #06060a 50%, #0a0a0c 100%)`

  const hitTest = (nx: number, ny: number): string | null => {
    for (let i = lights.length - 1; i >= 0; i--) {
      const l = lights[i]
      if (!l.visible) continue
      const rx = Math.max(l.mapW / 2, 0.045)
      const ry = Math.max(l.mapH / 2, 0.09)
      if (Math.abs(nx - l.mapX) <= rx && Math.abs(ny - l.mapY) <= ry) return l.id
    }
    return null
  }

  const beginDrag = (e: PointerEvent<HTMLElement>, light: Light) => {
    e.stopPropagation()
    onSelect(light.id)
    if (light.locked) {
      onBlocked(`${light.name} is locked — unlock it in the light list to move it`)
      return
    }
    const el = canvasRef.current
    if (!el) return
    e.preventDefault()
    const rect = el.getBoundingClientRect()
    dragRef.current = {
      id: light.id,
      startNx: (e.clientX - rect.left) / rect.width,
      startNy: (e.clientY - rect.top) / rect.height,
      start: light,
    }
    onEditStart()
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onDragMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const el = canvasRef.current
    if (!drag || !el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    const precision = precisionDrag && e.shiftKey ? 0.25 : 1
    let mapX = clamp(drag.start.mapX + (nx - drag.startNx) * precision, 0.03, 0.97)
    let mapY = clamp(drag.start.mapY + (ny - drag.startNy) * precision, 0.06, 0.94)
    if (snap) {
      mapX = Math.round(mapX * 16) / 16
      mapY = Math.round(mapY * 12) / 12
    }
    onPatch(drag.id, { mapX, mapY })
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    dragRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    if (!e.dataTransfer.types.includes(PRESET_MIME)) return
    e.preventDefault()
    e.dataTransfer.dropEffect = "copy"
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    setDropping(true)
    setDropTarget(hitTest(nx, ny))
  }

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
    setDropping(false)
    setDropTarget(null)
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    const presetId = e.dataTransfer.getData(PRESET_MIME)
    setDropping(false)
    setDropTarget(null)
    if (!presetId) return
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = clamp((e.clientX - rect.left) / rect.width, 0.03, 0.97)
    const ny = clamp((e.clientY - rect.top) / rect.height, 0.06, 0.94)
    onDropPreset(presetId, hitTest(nx, ny), nx, ny)
  }

  const dropLight = dropTarget ? lights.find((l) => l.id === dropTarget) : null

  return (
    <section aria-label="Environment" className={cn("st-panel flex-none", className)}>
      <PanelHeader
        title="Environment"
        meta={
          <span className="tabular-nums">
            {visible.length}/{lights.length} lights
          </span>
        }
        collapsed={collapsed}
        onCollapse={onCollapse}
        onClose={onClose}
      />
      {collapsed ? null : (
        <>
          <div className="px-[4px] pb-[2px] pt-[4px]">
            <div
              ref={canvasRef}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onPointerMove={onDragMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={cn(
                "st-env relative h-[122px] w-full touch-none overflow-hidden border",
                dropping ? "border-[var(--st-accent)]" : "border-[var(--st-ink)]",
              )}
              style={{ background }}
            >
              {showGrid ? <span aria-hidden className="st-env-grid pointer-events-none absolute inset-0" /> : null}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />

              {lights.map((light) => {
                const active = light.id === selectedId
                const width = clamp(light.mapW * 92, 5, 46)
                const height = clamp(light.mapH * 118, 18, 80)
                return (
                  <div
                    key={light.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${light.name} — drag to move around the environment`}
                    aria-pressed={active}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 touch-none outline-none focus-visible:ring-1 focus-visible:ring-[var(--st-accent)]",
                      light.locked ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing",
                    )}
                    style={{
                      left: `${light.mapX * 100}%`,
                      top: `${light.mapY * 100}%`,
                      width: `${width}%`,
                      height: `${height}%`,
                      opacity: light.visible ? 1 : 0.32,
                    }}
                    onPointerDown={(e) => beginDrag(e, light)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        onSelect(light.id)
                      }
                    }}
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-0 block" style={lightBlobStyle(light, true)} />
                    {active ? (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -inset-[3px] border border-[var(--st-accent)]"
                      />
                    ) : null}
                    {active ? (
                      <span className="pointer-events-none absolute -top-[15px] left-0 whitespace-nowrap bg-[#111113]/90 px-[4px] py-[1px] text-[9px] text-[var(--st-accent)]">
                        {light.name}
                      </span>
                    ) : null}
                  </div>
                )
              })}

              {dropping && dropLight ? (
                <span
                  aria-hidden
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 border border-dashed border-[var(--st-accent)]"
                  style={{
                    left: `${dropLight.mapX * 100}%`,
                    top: `${dropLight.mapY * 100}%`,
                    width: `${clamp(dropLight.mapW * 92, 5, 46) + 2}%`,
                    height: `${clamp(dropLight.mapH * 118, 18, 80) + 6}%`,
                  }}
                />
              ) : null}

              {dropping ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="border border-[var(--st-accent)] bg-[#141416]/95 px-[10px] py-[4px] text-[11px] text-[var(--st-text)]">
                    {dropLight ? `Apply preset to ${dropLight.name}` : "Drop to apply to the selected light"}
                  </span>
                </div>
              ) : null}

              <span aria-hidden className="pointer-events-none absolute bottom-[3px] left-[4px] text-[8px] text-white/25">
                −180°
              </span>
              <span aria-hidden className="pointer-events-none absolute bottom-[3px] left-1/2 -translate-x-1/2 text-[8px] text-white/25">
                0°
              </span>
              <span aria-hidden className="pointer-events-none absolute bottom-[3px] right-[4px] text-[8px] text-white/25">
                +180°
              </span>
            </div>
          </div>
          <div className="flex flex-none items-center justify-between gap-[8px] px-[8px] pb-[5px] text-[10px] text-[var(--st-faint)]">
            <span className="flex min-w-0 items-center gap-[5px]">
              <SvgIcon name="env" size={11} />
              <span className="truncate">
                {showHints ? "Drag & drop presets from the library onto a light" : "360° equirectangular preview"}
              </span>
            </span>
            <span className="hidden flex-none lg:inline">
              {precisionDrag ? "Shift precision" : "Free placement"}
              {snap ? " · Snap 15°" : ""}
            </span>
          </div>
        </>
      )}
    </section>
  )
}
