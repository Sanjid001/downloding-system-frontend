"use client"

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react"
import { cn } from "@/lib/utils"
import {
  CheckField,
  PanelHeader,
  SectionBar,
  SelectField,
  SliderRow,
  TabStrip,
  TextButton,
} from "./primitives"
import {
  KIND_DEFAULTS,
  LIGHT_PALETTE,
  LIGHT_SHAPES,
  PROP_SECTIONS,
  RANGES,
  RENDER_RANGES,
  RESOLUTIONS,
  SAMPLE_OPTIONS,
  TONE_MAPS,
  clamp,
  lightTint,
  rgba,
} from "./data"
import type {
  CollapsedSections,
  Light,
  LightShape,
  RenderSettings,
  RightTab,
  ToolId,
} from "./types"

const TOOL_HINT: Record<ToolId, string> = {
  select: "Drag to move · corner handle scales",
  move: "Drag a light to move it around the product",
  scale: "Drag a light to change its footprint",
  rotate: "Drag around the product to orbit the light",
  place: "Drag to place the light close to the product",
}

/* ── light map ────────────────────────────────────────────── */

function shapeStyle(light: Light, tint: string): CSSProperties {
  switch (light.shape) {
    case "Strip":
      return {
        background: `linear-gradient(90deg, ${rgba(tint, 0.12)}, ${tint} 50%, ${rgba(tint, 0.12)})`,
        borderRadius: 2,
      }
    case "Disc":
      return {
        background: `radial-gradient(circle, #fff 0 12%, ${tint} 32%, ${rgba(tint, 0.32)} 64%, transparent 76%)`,
        borderRadius: "50%",
      }
    case "Dome":
      return {
        background: `radial-gradient(ellipse at 50% 40%, #fff 0 12%, ${tint} 36%, ${rgba(tint, 0.26)} 72%, transparent 90%)`,
        borderRadius: "50%",
      }
    case "Rect":
      return {
        background: `radial-gradient(ellipse at 50% 50%, #fff 0 14%, ${tint} 42%, ${rgba(tint, 0.3)} 78%, transparent 94%)`,
        borderRadius: 2,
      }
    case "Plane":
    default:
      return {
        background: `radial-gradient(ellipse at 50% 45%, #fff 0 18%, ${tint} 46%, ${rgba(tint, 0.34)} 76%, transparent 97%)`,
        borderRadius: 5,
      }
  }
}

type DragMode = "move" | "scale" | "rotate" | "place" | "resize"

type DragState = {
  id: string
  mode: DragMode
  startNx: number
  startNy: number
  start: Light
  aspect: number
}

export function LightMapPanel({
  lights,
  selectedId,
  tool,
  onSelect,
  onEditStart,
  onPatch,
  onBlocked,
  collapsed,
  onCollapse,
  onClose,
  className,
}: {
  lights: Light[]
  selectedId: string
  tool: ToolId
  onSelect: (id: string) => void
  onEditStart: () => void
  onPatch: (id: string, patch: Partial<Light>) => void
  onBlocked: (message: string) => void
  collapsed: boolean
  onCollapse: () => void
  onClose: () => void
  className?: string
}) {
  const mapRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)

  const beginDrag = (e: PointerEvent<HTMLElement>, light: Light, mode: DragMode) => {
    e.stopPropagation()
    onSelect(light.id)
    if (light.locked) {
      onBlocked(`${light.name} is locked — unlock it in the light list to move it`)
      return
    }
    const el = mapRef.current
    if (!el) return
    e.preventDefault()
    const rect = el.getBoundingClientRect()
    dragRef.current = {
      id: light.id,
      mode,
      startNx: (e.clientX - rect.left) / rect.width,
      startNy: (e.clientY - rect.top) / rect.height,
      start: light,
      aspect: rect.width / rect.height,
    }
    onEditStart()
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onDragMove = (e: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    const el = mapRef.current
    if (!drag || !el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    const precision = e.shiftKey ? 0.25 : 1

    if (drag.mode === "move") {
      const dx = (nx - drag.startNx) * precision
      const dy = (ny - drag.startNy) * precision
      onPatch(drag.id, {
        mapX: clamp(drag.start.mapX + dx, 0.03, 0.97),
        mapY: clamp(drag.start.mapY + dy, 0.03, 0.97),
      })
      return
    }

    if (drag.mode === "scale" || drag.mode === "resize") {
      const dx = (nx - drag.startNx) * precision
      const dy = (ny - drag.startNy) * precision
      onPatch(drag.id, {
        mapW: clamp(drag.start.mapW + dx * 2, 0.025, 0.9),
        mapH: clamp(drag.start.mapH + dy * 2, 0.04, 0.95),
      })
      return
    }

    // rotate / place orbit around the product at the map centre
    const cx = 0.5
    const cy = 0.5
    const sx = (drag.start.mapX - cx) * drag.aspect
    const sy = drag.start.mapY - cy
    const px = (nx - cx) * drag.aspect
    const py = ny - cy
    const startAngle = Math.atan2(sy, sx)
    const nextAngle = Math.atan2(py, px)
    let delta = nextAngle - startAngle
    if (precision < 1) delta *= precision
    const radius = drag.mode === "place" ? 0.24 : Math.hypot(sx, sy)
    const angle = startAngle + delta
    onPatch(drag.id, {
      mapX: clamp(cx + (Math.cos(angle) * radius) / drag.aspect, 0.04, 0.96),
      mapY: clamp(cy + Math.sin(angle) * radius, 0.05, 0.95),
    })
  }

  const endDrag = (e: PointerEvent<HTMLElement>) => {
    if (!dragRef.current) return
    dragRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const handleMode: DragMode = tool === "scale" ? "scale" : tool === "rotate" ? "rotate" : tool === "place" ? "place" : "move"
  const onKeySelect = (e: KeyboardEvent<HTMLDivElement>, light: Light) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onSelect(light.id)
    }
  }

  return (
    <section aria-label="Light map" className={cn("st-panel flex-none", className)}>
      <PanelHeader title="Light map" meta={<span>360 dome</span>} collapsed={collapsed} onCollapse={onCollapse} onClose={onClose} />
      {collapsed ? null : (
        <>
          <div className="m-[4px]" style={{ height: 168 }}>
            <div
              ref={mapRef}
              className="relative h-full w-full overflow-hidden border border-[var(--st-ink)]"
              style={{ background: "linear-gradient(#0b0b0c, #000)" }}
            >
              {/* grid overlay */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, transparent 0 40px, #1f1f22 40px 41px), repeating-linear-gradient(0deg, transparent 0 41px, #1f1f22 41px 42px)",
                }}
              />
              {/* 360 dome ring + product reticle */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#2a2c33]"
              />
              <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="block h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#5b6273]" />
                <span className="absolute left-0 top-0 h-[22px] w-px -translate-x-1/2 -translate-y-1/2 bg-[#333845]" />
                <span className="absolute left-0 top-0 h-px w-[22px] -translate-x-1/2 -translate-y-1/2 bg-[#333845]" />
              </span>

              {lights.map((light) => {
                const selected = light.id === selectedId
                const tint = lightTint(light)
                return (
                  <div
                    key={light.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${light.name} — drag to move in the light map`}
                    aria-pressed={selected}
                    className={cn(
                      "absolute touch-none outline-none focus-visible:ring-1 focus-visible:ring-[var(--st-accent)]",
                      light.locked ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing",
                    )}
                    style={{
                      left: `${(light.mapX - light.mapW / 2) * 100}%`,
                      top: `${(light.mapY - light.mapH / 2) * 100}%`,
                      width: `${light.mapW * 100}%`,
                      height: `${light.mapH * 100}%`,
                      opacity: light.visible ? 1 : 0.28,
                    }}
                    onPointerDown={(e) => beginDrag(e, light, handleMode)}
                    onPointerMove={onDragMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onKeyDown={(e) => onKeySelect(e, light)}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 block"
                      style={shapeStyle(light, tint)}
                    />
                    {selected ? (
                      <>
                        <span
                          aria-hidden
                          className="pointer-events-none absolute -inset-[3px] border border-[var(--st-accent)]"
                        />
                        <span
                          role="presentation"
                          aria-label={`Resize ${light.name}`}
                          title="Drag to resize footprint"
                          className="absolute -bottom-[7px] -right-[7px] h-[10px] w-[10px] cursor-nwse-resize touch-none border border-[var(--st-accent-ink)] bg-[var(--st-accent)]"
                          onPointerDown={(e) => beginDrag(e, light, "resize")}
                          onPointerMove={onDragMove}
                          onPointerUp={endDrag}
                          onPointerCancel={endDrag}
                        />
                      </>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="flex flex-none items-center justify-between gap-[8px] px-[8px] pb-[5px] text-[10px] text-[var(--st-faint)]">
            <span className="truncate">{TOOL_HINT[tool]}</span>
            <span className="hidden flex-none lg:inline">Shift precision</span>
          </div>
        </>
      )}
    </section>
  )
}

/* ── properties + render settings ─────────────────────────── */

const RIGHT_TABS: { id: RightTab; label: string }[] = [
  { id: "props", label: "Light properties" },
  { id: "render", label: "Render settings" },
]

export function PropertiesPanel({
  selected,
  tab,
  onTab,
  onPatch,
  onEditStart,
  onResetLight,
  settings,
  onSettings,
  onBake,
  sections,
  onToggleSection,
  className,
}: {
  selected: Light
  tab: RightTab
  onTab: (tab: RightTab) => void
  onPatch: (patch: Partial<Light>) => void
  onEditStart: () => void
  onResetLight: () => void
  settings: RenderSettings
  onSettings: (patch: Partial<RenderSettings>) => void
  onBake: () => void
  sections: CollapsedSections
  onToggleSection: (id: string) => void
  className?: string
}) {
  const kindDefaults = KIND_DEFAULTS[selected.kind].nums

  return (
    <section aria-label="Properties" className={cn("st-panel min-h-0 flex-1", className)}>
      <TabStrip tabs={RIGHT_TABS} value={tab} onChange={onTab} label="Properties tabs" />

      {tab === "props" ? (
        <div className="st-scroll min-h-0 flex-1 px-[8px] pb-[8px] pt-[4px]">
          <div className="flex h-[22px] items-center gap-[7px]">
            <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">Name</span>
            <input
              aria-label="Light name"
              className="st-field flex-1"
              maxLength={32}
              value={selected.name}
              onFocus={onEditStart}
              onChange={(e) => onPatch({ name: e.target.value })}
            />
          </div>
          <div className="flex h-[22px] items-center gap-[7px]">
            <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">Shape</span>
            <SelectField
              label="Light shape"
              className="flex-1"
              value={selected.shape}
              options={LIGHT_SHAPES.map((shape) => ({ value: shape, label: shape }))}
              onChange={(value) => onPatch({ shape: value as LightShape })}
              onEditStart={onEditStart}
            />
            <span className="flex-none text-[var(--st-text-2)]">Color</span>
            <ColorSwatch
              color={selected.color}
              onPick={(color) => onPatch({ color })}
              onEditStart={onEditStart}
            />
          </div>

          {PROP_SECTIONS.map((section) => {
            const open = !sections[section.id]
            return (
              <div key={section.id}>
                <SectionBar title={section.title} open={open} onToggle={() => onToggleSection(section.id)} />
                {open
                  ? section.keys.map((key) => (
                      <SliderRow
                        key={key}
                        def={RANGES[key]}
                        value={selected[key]}
                        onChange={(value) => onPatch({ [key]: value } as Partial<Light>)}
                        onEditStart={onEditStart}
                        resetValue={kindDefaults[key]}
                      />
                    ))
                  : null}
              </div>
            )
          })}

          <div className="mt-[8px] flex flex-wrap items-center gap-x-[14px] gap-y-[6px] pt-[2px]">
            <CheckField
              label="Camera visible"
              checked={selected.cameraVisible}
              onChange={(cameraVisible) => onPatch({ cameraVisible })}
              onEditStart={onEditStart}
            />
            <CheckField
              label="Isolate"
              checked={selected.isolate}
              onChange={(isolate) => onPatch({ isolate })}
              onEditStart={onEditStart}
            />
            <span className="flex-1" />
            <TextButton
              icon="reset"
              iconSize={12}
              onClick={onResetLight}
              title={`Reset all ${selected.name} properties`}
            >
              Reset all
            </TextButton>
          </div>
        </div>
      ) : (
        <div className="st-scroll min-h-0 flex-1 px-[8px] pb-[8px] pt-[4px]">
          <SectionBar
            title="Sampling"
            open={!sections["r-sampling"]}
            onToggle={() => onToggleSection("r-sampling")}
          />
          {!sections["r-sampling"] ? (
            <>
              <div className="flex h-[21px] flex-none items-center gap-[7px]">
                <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">Samples</span>
                <SelectField
                  label="Samples per pixel"
                  className="flex-1"
                  value={String(settings.samples)}
                  options={SAMPLE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
                  onChange={(value) => onSettings({ samples: Number(value) })}
                  onEditStart={onEditStart}
                />
                <span className="w-[60px] flex-none text-[10.5px] text-[var(--st-faint)]">spp cap</span>
              </div>
              <SliderRow
                def={RENDER_RANGES.bounces}
                value={settings.bounces}
                onChange={(bounces) => onSettings({ bounces: Math.round(bounces) })}
                onEditStart={onEditStart}
              />
            </>
          ) : null}

          <SectionBar
            title="Color"
            open={!sections["r-color"]}
            onToggle={() => onToggleSection("r-color")}
          />
          {!sections["r-color"] ? (
            <>
              <div className="flex h-[21px] flex-none items-center gap-[7px]">
                <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">Tone map</span>
                <SelectField
                  label="Tone mapping"
                  className="flex-1"
                  value={settings.tone}
                  options={TONE_MAPS.map((tone) => ({ value: tone, label: tone }))}
                  onChange={(value) => onSettings({ tone: value as RenderSettings["tone"] })}
                  onEditStart={onEditStart}
                />
                <span className="w-[60px] flex-none text-[10.5px] text-[var(--st-faint)]">view</span>
              </div>
              <SliderRow
                def={RENDER_RANGES.exposure}
                value={settings.exposure}
                onChange={(exposure) => onSettings({ exposure })}
                onEditStart={onEditStart}
              />
              <SliderRow
                def={RENDER_RANGES.grain}
                value={settings.grain}
                onChange={(grain) => onSettings({ grain })}
                onEditStart={onEditStart}
              />
            </>
          ) : null}

          <SectionBar
            title="Output"
            open={!sections["r-output"]}
            onToggle={() => onToggleSection("r-output")}
          />
          {!sections["r-output"] ? (
            <>
              <div className="flex h-[21px] flex-none items-center gap-[7px]">
                <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">Resolution</span>
                <SelectField
                  label="Resolution"
                  className="flex-1"
                  value={settings.resolution}
                  options={RESOLUTIONS.map((res) => ({ value: res, label: res }))}
                  onChange={(resolution) => onSettings({ resolution })}
                  onEditStart={onEditStart}
                />
              </div>
              <div className="mt-[8px] flex flex-wrap items-center gap-x-[14px] gap-y-[6px] pt-[2px]">
                <CheckField
                  label="Denoise"
                  checked={settings.denoise}
                  onChange={(denoise) => onSettings({ denoise })}
                  onEditStart={onEditStart}
                />
                <CheckField
                  label="Caustics"
                  checked={settings.caustics}
                  onChange={(caustics) => onSettings({ caustics })}
                  onEditStart={onEditStart}
                />
              </div>
              <div className="mt-[10px] flex items-center gap-[6px]">
                <TextButton icon="save" onClick={onBake} title="Bake EXR">
                  Bake EXR
                </TextButton>
                <span className="text-[10px] leading-[1.4] text-[var(--st-faint)]">
                  OpenEXR · half float · {settings.bounces} bounces
                </span>
              </div>
            </>
          ) : null}
        </div>
      )}
    </section>
  )
}

function ColorSwatch({
  color,
  onPick,
  onEditStart,
}: {
  color: string
  onPick: (color: string) => void
  onEditStart: () => void
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null)

  const openPalette = () => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (!rect) return
    const paletteHeight = 118
    const top = rect.bottom + 4 + paletteHeight > window.innerHeight ? rect.top - paletteHeight - 4 : rect.bottom + 4
    setPos({ top: Math.max(8, top), right: Math.max(8, window.innerWidth - rect.right) })
  }

  return (
    <span className="relative flex-none">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Light color ${color}`}
        aria-haspopup="true"
        aria-expanded={pos !== null}
        title="Light color"
        className="block h-[16px] w-[40px] cursor-pointer border border-[var(--st-ink)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--st-accent)]"
        style={{ background: color }}
        onClick={() => (pos ? setPos(null) : openPalette())}
      />
      {pos ? (
        <>
          <div className="fixed inset-0 z-[80]" aria-hidden onPointerDown={() => setPos(null)} />
          <div
            role="group"
            aria-label="Light tint palette"
            className="st-pop fixed z-[90] w-[156px] border border-[var(--st-ink)] bg-[#232325] p-[6px] shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
            style={{ top: pos.top, right: pos.right }}
          >
            <div className="mb-[5px] text-[10px] uppercase tracking-[0.12em] text-[var(--st-muted)]">Light tint</div>
            <div className="grid grid-cols-5 gap-[4px]">
              {LIGHT_PALETTE.map((swatch) => (
                <button
                  key={swatch.color}
                  type="button"
                  aria-label={swatch.name}
                  title={swatch.name}
                  aria-pressed={swatch.color === color}
                  className="h-[18px] w-full cursor-pointer border border-[var(--st-ink)] hover:brightness-110 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--st-accent)]"
                  style={{
                    background: swatch.color,
                    outline: swatch.color === color ? "1px solid var(--st-accent)" : undefined,
                    outlineOffset: 1,
                  }}
                  onClick={() => {
                    onEditStart()
                    onPick(swatch.color)
                    setPos(null)
                  }}
                />
              ))}
            </div>
          </div>
        </>
      ) : null}
    </span>
  )
}
