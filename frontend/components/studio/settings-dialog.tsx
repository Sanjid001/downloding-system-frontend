"use client"

import { useEffect, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { CheckField, Kbd, SelectField, SliderRow } from "./primitives"
import { SvgIcon, type IconName } from "./icons"
import {
  ACCENTS,
  AUTOSAVE_MINUTES,
  CACHE_LIMITS,
  RENDER_RANGES,
  RESOLUTIONS,
  SAMPLE_OPTIONS,
  SHORTCUTS,
  TONE_MAPS,
  VIEW_TRANSFORMS,
} from "./data"
import type { Density, EditorSettings, RenderSettings, ViewTransform, WorkspaceMode } from "./types"

type SettingsTab = "general" | "appearance" | "viewport" | "render" | "colour" | "files" | "shortcuts"

const NAV: { id: SettingsTab; label: string; icon: IconName }[] = [
  { id: "general", label: "General", icon: "settings" },
  { id: "appearance", label: "Appearance", icon: "sun" },
  { id: "viewport", label: "Viewport", icon: "move" },
  { id: "render", label: "Render", icon: "camera" },
  { id: "colour", label: "Colour", icon: "falsecolor" },
  { id: "files", label: "Files & cache", icon: "layers" },
  { id: "shortcuts", label: "Shortcuts", icon: "grid" },
]

const STARTUP_WORKSPACES: { value: WorkspaceMode; label: string }[] = [
  { value: "lighting", label: "Lighting" },
  { value: "ai3d", label: "AI 3D" },
  { value: "aivideo", label: "AI video" },
  { value: "composite", label: "Composite" },
]

const noop = () => {}

export function SettingsDialog({
  open,
  onClose,
  settings,
  onChange,
  onReset,
  renderSettings,
  onRenderChange,
  onNotify,
}: {
  open: boolean
  onClose: () => void
  settings: EditorSettings
  onChange: (patch: Partial<EditorSettings>) => void
  onReset: () => void
  renderSettings: RenderSettings
  onRenderChange: (patch: Partial<RenderSettings>) => void
  onNotify: (text: string) => void
}) {
  const [tab, setTab] = useState<SettingsTab>("general")

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/65 p-[12px]"
      role="presentation"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="st-settings-title"
        className="st-pop flex max-h-full w-full max-w-[780px] select-text flex-col overflow-hidden border border-[var(--st-ink)] bg-[#1f1f21] shadow-[0_28px_70px_rgba(0,0,0,0.7)]"
      >
        <div className="flex h-[30px] flex-none items-center justify-between gap-[8px] border-b border-[var(--st-deep)] bg-[linear-gradient(var(--st-head-top),var(--st-head-bot))] px-[10px]">
          <span className="flex items-center gap-[7px]">
            <span aria-hidden className="text-[var(--st-accent)]">
              <SvgIcon name="settings" size={13} />
            </span>
            <span id="st-settings-title" className="font-semibold">
              Preferences
            </span>
            <span className="text-[10px] text-[var(--st-faint)]">LUMIX Studio 3.3.7</span>
          </span>
          <button
            type="button"
            className="st-headbtn"
            aria-label="Close preferences"
            onClick={onClose}
            autoFocus
          >
            <SvgIcon name="close" size={10} />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
          <nav
            aria-label="Preference sections"
            className="st-scroll flex flex-none gap-[2px] overflow-x-auto border-b border-[var(--st-deep)] bg-[#1a1a1c] p-[4px] sm:w-[156px] sm:flex-col sm:overflow-y-auto sm:border-b-0 sm:border-r"
          >
            {NAV.map((item) => {
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "flex h-[26px] flex-none cursor-pointer items-center gap-[7px] whitespace-nowrap border-l-2 px-[8px] text-left text-[11px] transition-colors",
                    active
                      ? "border-[var(--st-accent)] bg-[var(--st-accent-soft)] text-white"
                      : "border-transparent text-[var(--st-text-2)] hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  <SvgIcon name={item.icon} size={12} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="st-scroll min-h-0 flex-1 overflow-y-auto p-[12px]">
            {tab === "general" ? (
              <>
                <Group title="Startup">
                  <Row label="Workspace on launch">
                    <SelectField
                      label="Startup workspace"
                      className="w-[150px]"
                      value={settings.startupWorkspace}
                      options={STARTUP_WORKSPACES}
                      onChange={(value) => onChange({ startupWorkspace: value as WorkspaceMode })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Autosave" hint="Periodically snapshot the lighting setup while editing.">
                    <SelectField
                      label="Autosave interval"
                      className="w-[92px]"
                      value={String(settings.autosaveMinutes)}
                      options={AUTOSAVE_MINUTES.map((m) => ({ value: String(m), label: `${m} min` }))}
                      onChange={(value) => onChange({ autosaveMinutes: Number(value) })}
                      onEditStart={noop}
                    />
                    <CheckField
                      label="On"
                      checked={settings.autosave}
                      onChange={(autosave) => onChange({ autosave })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
                <Group title="Editing">
                  <Row label="Confirm before delete" hint="Ask before removing a light from the scene.">
                    <CheckField
                      label="Confirm"
                      checked={settings.confirmDelete}
                      onChange={(confirmDelete) => onChange({ confirmDelete })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Precision drag with Shift" hint="Hold Shift while dragging to fine-tune placement.">
                    <CheckField
                      label="Enable"
                      checked={settings.precisionDrag}
                      onChange={(precisionDrag) => onChange({ precisionDrag })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Show tool hints" hint="Display control hints along the panel footers.">
                    <CheckField
                      label="Show"
                      checked={settings.showHints}
                      onChange={(showHints) => onChange({ showHints })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
              </>
            ) : null}

            {tab === "appearance" ? (
              <>
                <Group title="Accent">
                  <Row label="Interface accent" hint="Highlights active tools, tabs and selection.">
                    <div role="radiogroup" aria-label="Accent colour" className="flex items-center gap-[6px]">
                      {ACCENTS.map((accent) => {
                        const picked = settings.accent === accent.id
                        return (
                          <button
                            key={accent.id}
                            type="button"
                            role="radio"
                            aria-checked={picked}
                            aria-label={accent.label}
                            title={accent.label}
                            onClick={() => onChange({ accent: accent.id })}
                            className={cn(
                              "grid h-[22px] w-[22px] cursor-pointer place-items-center rounded-full border focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--st-accent)]",
                              picked ? "border-white" : "border-transparent",
                            )}
                            style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.deep})` }}
                          >
                            {picked ? (
                              <span aria-hidden className="text-[11px] font-bold leading-none" style={{ color: accent.ink }}>
                                ✓
                              </span>
                            ) : null}
                          </button>
                        )
                      })}
                    </div>
                  </Row>
                  <Row label="Density" hint="Comfortable adds breathing room to lists and panels.">
                    <Segmented
                      label="Interface density"
                      value={settings.density}
                      options={[
                        { value: "compact", label: "Compact" },
                        { value: "comfortable", label: "Comfortable" },
                      ]}
                      onChange={(value) => onChange({ density: value as Density })}
                    />
                  </Row>
                </Group>
                <Group title="Overlays">
                  <Row label="Render statistics" hint="Show sample count and memory in the status bar.">
                    <CheckField
                      label="Show"
                      checked={settings.showStats}
                      onChange={(showStats) => onChange({ showStats })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Toast notifications" hint="Confirmations appear briefly above the status bar.">
                    <span className="text-[10.5px] text-[var(--st-faint)]">Always on</span>
                  </Row>
                </Group>
              </>
            ) : null}

            {tab === "viewport" ? (
              <>
                <Group title="Light map">
                  <Row label="Grid overlay" hint="Draw the 40 px dome grid behind the lights.">
                    <CheckField
                      label="Show grid"
                      checked={settings.gridOverlay}
                      onChange={(gridOverlay) => onChange({ gridOverlay })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Snap to grid" hint="Round light positions to 1/16 steps while dragging.">
                    <CheckField
                      label="Snap"
                      checked={settings.snapToGrid}
                      onChange={(snapToGrid) => onChange({ snapToGrid })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
                <div className="border border-[#2a2a2d] bg-[#1a1a1c] p-[9px] text-[10.5px] leading-[1.55] text-[var(--st-faint)]">
                  Viewport panes: Render view, Camera and LUMIX dome. Drag lights on the Environment strip or the Light
                  map; hold Shift for precision placement, or turn on Snap to lock to the dome grid.
                </div>
              </>
            ) : null}

            {tab === "render" ? (
              <>
                <Group title="Quality defaults — applied to the current scene">
                  <Row label="Samples per pixel">
                    <SelectField
                      label="Samples per pixel"
                      className="w-[110px]"
                      value={String(renderSettings.samples)}
                      options={SAMPLE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
                      onChange={(value) => onRenderChange({ samples: Number(value) })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Output resolution">
                    <SelectField
                      label="Resolution"
                      className="w-[140px]"
                      value={renderSettings.resolution}
                      options={RESOLUTIONS.map((res) => ({ value: res, label: res }))}
                      onChange={(resolution) => onRenderChange({ resolution })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Denoise" hint="Apply OpenImageDenoise to the final frame.">
                    <CheckField
                      label="Denoise"
                      checked={renderSettings.denoise}
                      onChange={(denoise) => onRenderChange({ denoise })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Caustics" hint="Trace refractive caustics through glass and liquid.">
                    <CheckField
                      label="Caustics"
                      checked={renderSettings.caustics}
                      onChange={(caustics) => onRenderChange({ caustics })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
              </>
            ) : null}

            {tab === "colour" ? (
              <>
                <Group title="Display">
                  <Row label="View transform" hint="Displayed in the status bar and applied to exported views.">
                    <SelectField
                      label="View transform"
                      className="w-[120px]"
                      value={settings.viewTransform}
                      options={VIEW_TRANSFORMS.map((v) => ({ value: v, label: v }))}
                      onChange={(value) => onChange({ viewTransform: value as ViewTransform })}
                      onEditStart={noop}
                    />
                  </Row>
                  <Row label="Tone mapping">
                    <SelectField
                      label="Tone mapping"
                      className="w-[120px]"
                      value={renderSettings.tone}
                      options={TONE_MAPS.map((tone) => ({ value: tone, label: tone }))}
                      onChange={(value) => onRenderChange({ tone: value as RenderSettings["tone"] })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
                <Group title="Grade">
                  <div className="py-[6px]">
                    <SliderRow
                      def={RENDER_RANGES.exposure}
                      value={renderSettings.exposure}
                      onChange={(exposure) => onRenderChange({ exposure })}
                      onEditStart={noop}
                    />
                  </div>
                  <div className="py-[6px]">
                    <SliderRow
                      def={RENDER_RANGES.grain}
                      value={renderSettings.grain}
                      onChange={(grain) => onRenderChange({ grain })}
                      onEditStart={noop}
                    />
                  </div>
                </Group>
              </>
            ) : null}

            {tab === "files" ? (
              <>
                <Group title="Project">
                  <Row label="Project folder" hint="Where snapshots and baked EXRs are collected.">
                    <input
                      aria-label="Project folder"
                      className="st-field w-[190px]"
                      value={settings.projectFolder}
                      onChange={(e) => onChange({ projectFolder: e.target.value })}
                    />
                  </Row>
                  <Row label="Preview cache limit">
                    <SelectField
                      label="Preview cache limit"
                      className="w-[90px]"
                      value={settings.cacheLimit}
                      options={CACHE_LIMITS.map((limit) => ({ value: limit, label: limit }))}
                      onChange={(cacheLimit) => onChange({ cacheLimit })}
                      onEditStart={noop}
                    />
                  </Row>
                </Group>
                <div className="flex flex-wrap items-center gap-[6px]">
                  <button
                    type="button"
                    className="st-btn"
                    onClick={() => onNotify("Preview cache cleared")}
                  >
                    <SvgIcon name="trash" size={12} />
                    Clear preview cache
                  </button>
                  <button
                    type="button"
                    className="st-btn"
                    onClick={() => onNotify(`Revealed ${settings.projectFolder}`)}
                  >
                    <SvgIcon name="layers" size={12} />
                    Reveal project folder
                  </button>
                </div>
              </>
            ) : null}

            {tab === "shortcuts" ? (
              <div className="grid gap-x-[18px] gap-y-[12px] sm:grid-cols-2">
                {SHORTCUTS.map((group) => (
                  <div key={group.group}>
                    <div className="mb-[6px] text-[10px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                      {group.group}
                    </div>
                    <ul className="flex flex-col gap-[5px]">
                      {group.items.map((item) => (
                        <li key={item.label} className="flex items-center justify-between gap-[8px]">
                          <span className="text-[var(--st-text-2)]">{item.label}</span>
                          <Kbd>{item.keys}</Kbd>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex h-[40px] flex-none items-center justify-between gap-[8px] border-t border-[var(--st-deep)] bg-[#19191b] px-[10px] text-[10.5px] text-[var(--st-faint)]">
          <span className="hidden sm:inline">Changes apply immediately.</span>
          <span className="flex items-center gap-[6px]">
            <button type="button" className="st-btn" onClick={onReset}>
              <SvgIcon name="reset" size={12} />
              Restore defaults
            </button>
            <button type="button" className="st-btn" data-active="true" onClick={onClose}>
              Done
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-[16px]">
      <h3 className="mb-[5px] text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--st-muted)]">{title}</h3>
      <div className="divide-y divide-[#27272a] border-y border-[#27272a]">{children}</div>
    </section>
  )
}

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-[16px] py-[7px]">
      <div className="min-w-0">
        <div className="text-[11.5px] text-[var(--st-text)]">{label}</div>
        {hint ? <div className="mt-[2px] max-w-[360px] text-[10px] leading-[1.45] text-[var(--st-faint)]">{hint}</div> : null}
      </div>
      <div className="flex flex-none items-center gap-[6px] pt-[1px]">{children}</div>
    </div>
  )
}

function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex border border-[var(--st-ink)]">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-[21px] cursor-pointer px-[9px] text-[10.5px] transition-colors",
              active
                ? "bg-[var(--st-accent)] text-[var(--st-accent-ink)]"
                : "bg-[#2c2c2f] text-[var(--st-text-2)] hover:text-white",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
