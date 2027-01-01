"use client"

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react"
import { cn } from "@/lib/utils"
import { TabStrip } from "./primitives"
import { SvgIcon } from "./icons"
import { clamp } from "./data"
import { CameraFramingPanel } from "./camera-framing"
import { Ai3dScene, BottleArt, DomeScene, RenderScene, type StageLook } from "./stage"
import type { CameraFraming, CompositeLayers, FramingPresetId, PaintMark, PaintMode, ViewTab, WorkspaceMode } from "./types"

const VIEW_TABS: { id: ViewTab; label: string }[] = [
  { id: "render", label: "Render view" },
  { id: "camera", label: "Camera" },
  { id: "dome", label: "LUMIX dome" },
]

const PAINT_STYLE: Record<PaintMode, { color: string; edge: string; blend: CSSProperties["mixBlendMode"]; label: string }> = {
  reflect: { color: "rgba(214, 232, 255, 0.78)", edge: "rgba(214, 232, 255, 0)", blend: "screen", label: "reflection" },
  light: { color: "rgba(255, 206, 130, 0.72)", edge: "rgba(255, 206, 130, 0)", blend: "screen", label: "light" },
  shadow: { color: "rgba(0, 0, 0, 0.6)", edge: "rgba(0, 0, 0, 0)", blend: "multiply", label: "shadow" },
}

const LAYER_ROWS: { key: keyof CompositeLayers; label: string }[] = [
  { key: "backdrop", label: "Backdrop" },
  { key: "reflections", label: "Reflections" },
  { key: "label", label: "Label plate" },
  { key: "grain", label: "Film grain" },
]

export function Viewport({
  workspace,
  viewTab,
  onViewTab,
  look,
  selectedId,
  abCompare,
  abPos,
  onAbPos,
  paintMode,
  paintMarks,
  onPaintMark,
  onClearPaint,
  zoom,
  onZoomCycle,
  samples,
  target,
  framing,
  onFraming,
  onResetFraming,
  onFramingPreset,
  onToggleLayer,
  className,
}: {
  workspace: WorkspaceMode
  viewTab: ViewTab
  onViewTab: (tab: ViewTab) => void
  look: StageLook
  selectedId: string
  abCompare: boolean
  abPos: number
  onAbPos: (pos: number) => void
  paintMode: PaintMode | null
  paintMarks: PaintMark[]
  onPaintMark: (x: number, y: number, mode: PaintMode) => void
  onClearPaint: () => void
  zoom: number
  onZoomCycle: () => void
  samples: number
  target: number
  framing: CameraFraming
  onFraming: (patch: Partial<CameraFraming>) => void
  onResetFraming: () => void
  onFramingPreset: (id: FramingPresetId) => void
  onToggleLayer: (key: keyof CompositeLayers, value: boolean) => void
  className?: string
}) {
  const prefix = `st${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const stageRef = useRef<HTMLDivElement>(null)
  const paintingRef = useRef(false)
  const lastPaintRef = useRef<{ x: number; y: number } | null>(null)
  const dragAbRef = useRef(false)

  const showFilmstrip = workspace === "aivideo"
  const showAi3d = workspace === "ai3d"
  const isComposite = workspace === "composite"
  const useAb = abCompare && !isComposite && !showAi3d && !showFilmstrip && viewTab === "render"
  const canPaint = paintMode !== null && workspace === "lighting" && viewTab !== "dome"
  const zoomable = !showFilmstrip && !showAi3d && viewTab !== "dome"
  const showFraming = zoomable
  const progress = target > 0 ? clamp(samples / target, 0, 1) : 0

  const [framingOpen, setFramingOpen] = useState(true)

  /* AI storyboard playback */
  const [playing, setPlaying] = useState(true)
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    if (!showFilmstrip || !playing) return
    const id = window.setInterval(() => setFrame((f) => (f + 1) % 96), 150)
    return () => window.clearInterval(id)
  }, [showFilmstrip, playing])
  const activeFrame = Math.min(2, Math.floor(frame / 32))

  const stageBackground = showAi3d
    ? "radial-gradient(ellipse at 50% 45%, #101623, #03040a 72%)"
    : showFilmstrip
      ? "radial-gradient(ellipse at 50% 40%, #17181b, #08080a 75%)"
      : viewTab === "camera" && !showAi3d
        ? "radial-gradient(ellipse at 50% 40%, #24252a, #0b0b0d 72%)"
        : "radial-gradient(ellipse at 50% 45%, #141416, #000000 70%)"

  /* ── paint brush ─────────────────────────────────────────── */
  const addPaint = (clientX: number, clientY: number) => {
    const el = stageRef.current
    if (!el || !paintMode) return
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100
    if (x < -2 || x > 102 || y < -2 || y > 102) return
    const last = lastPaintRef.current
    if (last) {
      const dist = Math.hypot(x - last.x, y - last.y)
      if (dist < 0.7) return
      // Interpolate along fast strokes so the brush lays a continuous trail.
      const steps = Math.min(10, Math.ceil(dist / 1.2))
      for (let i = 1; i <= steps; i++) {
        const t = i / steps
        onPaintMark(last.x + (x - last.x) * t, last.y + (y - last.y) * t, paintMode)
      }
    } else {
      onPaintMark(x, y, paintMode)
    }
    lastPaintRef.current = { x, y }
  }

  const onStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!canPaint) return
    if ((e.target as HTMLElement).closest("[data-stage-ui]")) return
    e.preventDefault()
    paintingRef.current = true
    lastPaintRef.current = null
    e.currentTarget.setPointerCapture(e.pointerId)
    addPaint(e.clientX, e.clientY)
  }

  const onStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!paintingRef.current) return
    addPaint(e.clientX, e.clientY)
  }

  const onStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!paintingRef.current) return
    paintingRef.current = false
    lastPaintRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  /* ── A/B split handle ───────────────────────────────────── */
  const setAbFromClientX = (clientX: number) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    onAbPos(clamp(((clientX - rect.left) / rect.width) * 100, 5, 95))
  }

  const onAbDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    dragAbRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus()
  }

  const onAbMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragAbRef.current) return
    setAbFromClientX(e.clientX)
  }

  const onAbUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragAbRef.current) return
    dragAbRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const onAbKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      onAbPos(clamp(abPos - 2, 5, 95))
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      onAbPos(clamp(abPos + 2, 5, 95))
    }
  }

  return (
    <section
      aria-label="Viewport"
      className={cn("flex min-h-0 min-w-0 flex-1 flex-col bg-[var(--st-panel)]", className)}
    >
      {showAi3d || showFilmstrip ? (
        <div className="st-tabs items-center" role="presentation">
          <span className="st-tab cursor-default" data-active="true">
            {showAi3d ? "AI 3D · Depth mesh" : "AI video · Shot preview"}
          </span>
          <span className="ml-auto pr-[6px] text-[10px] text-[var(--st-faint)]">
            {showAi3d ? "model depth-2.5d" : "shot 01 · 24 fps"}
          </span>
        </div>
      ) : (
        <TabStrip tabs={VIEW_TABS} value={viewTab} onChange={onViewTab} label="Viewport views" />
      )}

      <div
        ref={stageRef}
        className={cn("relative min-h-0 flex-1 overflow-hidden", canPaint && "cursor-crosshair")}
        style={{ background: stageBackground, touchAction: canPaint ? "none" : undefined }}
        onPointerDown={onStagePointerDown}
        onPointerMove={onStagePointerMove}
        onPointerUp={onStagePointerUp}
        onPointerCancel={onStagePointerUp}
      >
        {showFilmstrip ? (
          <div className="absolute inset-0 flex flex-col justify-center gap-[10px] p-[12px]">
            <div className="flex flex-none items-center gap-[8px] text-[10.5px] text-[var(--st-muted)]">
              <span className="border border-[var(--st-ink)] bg-[#232325] px-[7px] py-[2px] text-[var(--st-text-2)]">
                Shot 01 · Product hero
              </span>
              <span className="hidden sm:inline">Orbit · 96 frames · 4 s</span>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center gap-[8px]">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={cn(
                    "relative h-full max-h-[420px] min-w-0 flex-1 overflow-hidden border bg-black",
                    i === activeFrame ? "border-[var(--st-accent)]" : "border-[#1d1d1f] opacity-65",
                  )}
                >
                  <svg
                    viewBox="0 0 300 520"
                    preserveAspectRatio="xMidYMid meet"
                    className="block h-full w-full"
                    role="img"
                    aria-label={`Storyboard keyframe ${i + 1}`}
                  >
                    <rect x="0" y="0" width="300" height="520" fill="#050506" />
                    <g transform={`translate(${i === 0 ? 14 : i === 1 ? 0 : -14} 0)`}>
                      <BottleArt look={look} prefix={`${prefix}f${i}`} />
                    </g>
                  </svg>
                  <span className="absolute left-[5px] top-[5px] bg-black/65 px-[5px] py-[1px] text-[9px] text-[#e6e6e6]">
                    F{String(i * 32 + 7).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-none items-center gap-[10px] text-[var(--st-text-2)]" data-stage-ui>
              <button
                type="button"
                className="st-btn"
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? "Pause preview" : "Play preview"}
              >
                <SvgIcon name={playing ? "pause" : "play"} size={12} />
                {playing ? "Pause" : "Play"}
              </button>
              <span className="relative h-[5px] flex-1 bg-[var(--st-track)]">
                <span
                  className="absolute inset-y-0 left-0 bg-[var(--st-accent)]"
                  style={{ width: `${(frame / 95) * 100}%` }}
                />
              </span>
              <span className="flex-none whitespace-nowrap tabular-nums">Frame {String(frame + 1).padStart(2, "0")} / 96</span>
            </div>
          </div>
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center p-[12px]"
            style={{
              transform: zoomable && zoom !== 50 ? `scale(${zoom / 50})` : undefined,
              transition: "transform 180ms ease",
            }}
          >
            {showAi3d ? (
              <div className="h-full max-h-[560px] max-w-full" style={{ aspectRatio: "300 / 520" }}>
                <Ai3dScene look={look} prefix={`${prefix}a3`} />
              </div>
            ) : viewTab === "dome" ? (
              <div className="h-full max-h-[560px] max-w-full" style={{ aspectRatio: "300 / 520" }}>
                <DomeScene look={look} prefix={`${prefix}dm`} selectedId={selectedId} />
              </div>
            ) : (
              <div className="h-full max-h-[560px] max-w-full" style={{ aspectRatio: "300 / 520" }}>
                <RenderScene
                  look={look}
                  prefix={`${prefix}rs`}
                  view={viewTab === "camera" ? "camera" : "render"}
                  abCompare={useAb}
                  abPos={abPos}
                  stage={isComposite ? "composite" : "render"}
                  framing={framing}
                />
              </div>
            )}
          </div>
        )}

        {/* painted light marks */}
        {paintMarks.length > 0 ? (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {paintMarks.map((mark) => {
              const style = PAINT_STYLE[mark.mode]
              return (
                <span
                  key={mark.id}
                  className="absolute rounded-full"
                  style={{
                    left: `${mark.x}%`,
                    top: `${mark.y}%`,
                    width: mark.size,
                    height: mark.size,
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle, ${style.color} 0%, ${style.color} 22%, ${style.edge} 68%, ${style.edge} 100%)`,
                    mixBlendMode: style.blend,
                    filter: "blur(6px)",
                  }}
                />
              )
            })}
          </div>
        ) : null}

        {/* paint mode chip */}
        {canPaint && paintMode ? (
          <div
            data-stage-ui
            className="absolute left-[10px] top-[10px] flex items-center gap-[8px] border border-[var(--st-ink)] bg-[#1b1b1c]/90 px-[8px] py-[4px] text-[10.5px] text-[var(--st-text-2)]"
          >
            <span aria-hidden className="h-[6px] w-[6px] rounded-full bg-[var(--st-accent)]" />
            <span>
              Painting {PAINT_STYLE[paintMode].label} · drag on the product
            </span>
            {paintMarks.length > 0 ? (
              <button type="button" className="st-headbtn h-[15px] w-auto px-[4px] text-[10px]" onClick={onClearPaint}>
                Clear
              </button>
            ) : null}
          </div>
        ) : null}

        {/* A/B labels + divider */}
        {useAb ? (
          <>
            <span className="pointer-events-none absolute left-[10px] top-[10px] border border-[var(--st-ink)] bg-black/55 px-[7px] py-[2px] text-[10px] text-[var(--st-text-2)]">
              A · Before
            </span>
            <span className="pointer-events-none absolute right-[10px] top-[10px] border border-[var(--st-ink)] bg-black/55 px-[7px] py-[2px] text-[10px] text-[var(--st-text-2)]">
              B · After
            </span>
            <div
              data-stage-ui
              className="absolute inset-y-0 z-10 w-px bg-[var(--st-accent)]"
              style={{ left: `${abPos}%` }}
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label="A/B split position"
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={Math.round(abPos)}
                className="absolute top-1/2 left-1/2 flex h-[28px] w-[28px] -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-[var(--st-ink)] bg-[var(--st-accent)] text-[11px] text-[var(--st-accent-ink)] shadow-[0_4px_12px_rgba(0,0,0,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--st-accent)]"
                onPointerDown={onAbDown}
                onPointerMove={onAbMove}
                onPointerUp={onAbUp}
                onPointerCancel={onAbUp}
                onKeyDown={onAbKey}
              >
                <span aria-hidden>◂▸</span>
              </div>
            </div>
          </>
        ) : null}

        {/* composite layers */}
        {isComposite ? (
          <div
            data-stage-ui
            className="absolute bottom-[10px] right-[10px] w-[168px] border border-[var(--st-ink)] bg-[#202022]/95 p-[8px] shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
          >
            <div className="mb-[6px] flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
              <span>Composite layers</span>
              <SvgIcon name="layers" size={12} />
            </div>
            <div className="flex flex-col gap-[5px] text-[var(--st-text-2)]">
              {LAYER_ROWS.map((row) => (
                <label key={row.key} className="flex cursor-pointer items-center gap-[6px]">
                  <input
                    type="checkbox"
                    className="st-check"
                    checked={look.layers[row.key]}
                    onChange={(e) => onToggleLayer(row.key, e.target.checked)}
                  />
                  {row.label}
                </label>
              ))}
            </div>
          </div>
        ) : null}

        {/* camera framing controls */}
        {showFraming && framingOpen ? (
          <CameraFramingPanel
            framing={framing}
            onFraming={onFraming}
            onReset={onResetFraming}
            onPreset={onFramingPreset}
            onClose={() => setFramingOpen(false)}
            className="absolute bottom-[10px] left-[10px] z-10"
          />
        ) : null}

        {/* camera-visible light guides hint */}
        {viewTab === "camera" && !showAi3d && !showFilmstrip ? (
          <span className="pointer-events-none absolute bottom-[10px] left-[10px] border border-[var(--st-ink)] bg-black/55 px-[7px] py-[2px] text-[10px] text-[var(--st-muted)]">
            Framing guides from camera-visible lights
          </span>
        ) : null}
      </div>

      <div className="flex h-[24px] flex-none items-center gap-[14px] border-t border-[var(--st-deep)] px-[8px] text-[var(--st-text-2)]">
        <button
          type="button"
          onClick={onZoomCycle}
          title="Click to cycle zoom"
          className="cursor-pointer whitespace-nowrap hover:text-white"
        >
          Fit {zoom}%
        </button>
        {showFraming ? (
          <button
            type="button"
            onClick={() => setFramingOpen((v) => !v)}
            aria-expanded={framingOpen}
            aria-controls="st-framing-panel"
            title={framingOpen ? "Hide camera framing controls" : "Show camera framing controls"}
            className="flex cursor-pointer items-center gap-[5px] whitespace-nowrap hover:text-white"
            data-active={framingOpen ? "true" : undefined}
          >
            <SvgIcon name={framing.locked ? "lock" : "camera"} size={11} />
            {framing.lens} mm
            {framing.locked ? " · locked" : ""}
          </button>
        ) : null}
        <span className="hidden whitespace-nowrap sm:inline">{look.settings.resolution}</span>
        <span className="relative h-[5px] flex-1 bg-[var(--st-track)]">
          <span
            className="absolute inset-y-0 left-0 bg-[var(--st-accent)] transition-[width] duration-150 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </span>
        <span className="flex-none whitespace-nowrap tabular-nums">
          {samples} / {target} samples
        </span>
      </div>
    </section>
  )
}
