"use client"

import { useState, type CSSProperties, type KeyboardEvent } from "react"
import { cn } from "@/lib/utils"
import { IconButton, PanelHeader, TabStrip } from "./primitives"
import { SvgIcon } from "./icons"
import { LEFT_TABS, PRESETS, lightTint } from "./data"
import type { LeftTab, Light, Preset } from "./types"

/* ── light list ───────────────────────────────────────────── */

export function LightListPanel({
  lights,
  selectedId,
  onSelect,
  collapsed,
  onCollapse,
  onClose,
  onToggleVisible,
  onToggleLock,
  onAdd,
  onDuplicate,
  onDelete,
  className,
}: {
  lights: Light[]
  selectedId: string
  onSelect: (id: string) => void
  collapsed: boolean
  onCollapse: () => void
  onClose: () => void
  onToggleVisible: (id: string) => void
  onToggleLock: (id: string) => void
  onAdd: () => void
  onDuplicate: () => void
  onDelete: () => void
  className?: string
}) {
  return (
    <section aria-label="Light list" className={cn("st-panel flex-none", className)}>
      <PanelHeader
        title="Light list"
        meta={<span className="tabular-nums">{lights.length}</span>}
        collapsed={collapsed}
        onCollapse={onCollapse}
        onClose={onClose}
      />
      {collapsed ? null : (
        <>
          <div role="listbox" aria-label="Scene lights" className="st-scroll max-h-[154px] flex-none overflow-y-auto">
            {lights.map((light) => (
              <LightRow
                key={light.id}
                light={light}
                active={light.id === selectedId}
                onSelect={() => onSelect(light.id)}
                onToggleVisible={() => onToggleVisible(light.id)}
                onToggleLock={() => onToggleLock(light.id)}
              />
            ))}
          </div>
          <div className="flex flex-none gap-[2px] p-[3px]">
            <IconButton icon="plus" label="Add light" title="Add light" size={22} iconSize={12} onClick={onAdd} />
            <IconButton
              icon="duplicate"
              label="Duplicate selected light"
              title="Duplicate selected light"
              size={22}
              iconSize={12}
              onClick={onDuplicate}
            />
            <IconButton
              icon="trash"
              label="Delete selected light"
              title="Delete selected light"
              size={22}
              iconSize={12}
              onClick={onDelete}
            />
          </div>
        </>
      )}
    </section>
  )
}

function LightRow({
  light,
  active,
  onSelect,
  onToggleVisible,
  onToggleLock,
}: {
  light: Light
  active: boolean
  onSelect: () => void
  onToggleVisible: () => void
  onToggleLock: () => void
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onSelect()
    }
  }
  return (
    <div
      role="option"
      aria-selected={active}
      tabIndex={0}
      data-active={active ? "true" : undefined}
      className={cn("st-listrow", !light.visible && "opacity-55")}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        aria-label={light.visible ? `Hide ${light.name}` : `Show ${light.name}`}
        aria-pressed={light.visible}
        title={light.visible ? "Hide light" : "Show light"}
        className="st-headbtn h-[15px] w-[15px]"
        onClick={(e) => {
          e.stopPropagation()
          onToggleVisible()
        }}
      >
        <SvgIcon name={light.visible ? "eye" : "eyeoff"} size={12} />
      </button>
      <button
        type="button"
        aria-label={light.locked ? `Unlock ${light.name}` : `Lock ${light.name}`}
        aria-pressed={light.locked}
        title={light.locked ? "Unlock light" : "Lock light"}
        className={cn("st-headbtn h-[15px] w-[15px]", light.locked && "text-[var(--st-accent)]")}
        onClick={(e) => {
          e.stopPropagation()
          onToggleLock()
        }}
      >
        <SvgIcon name={light.locked ? "lock" : "unlock"} size={11} />
      </button>
      <span
        aria-hidden
        className="h-[14px] w-[14px] flex-none rounded-full border border-[#000]"
        style={{ background: `radial-gradient(circle at 42% 38%, #ffffff, ${lightTint(light)} 58%, #6a6a6a)` }}
      />
      <span className="min-w-0 flex-1 truncate">{light.name}</span>
      <span className="flex-none text-[10.5px] opacity-80">{light.kind}</span>
    </div>
  )
}

/* ── preset library ───────────────────────────────────────── */

export function PresetLibraryPanel({
  tab,
  onTab,
  query,
  onQuery,
  activePresetId,
  onApply,
  collapsed,
  onCollapse,
  onClose,
  onSaveSetup,
  className,
}: {
  tab: LeftTab
  onTab: (tab: LeftTab) => void
  query: string
  onQuery: (query: string) => void
  activePresetId: string | null
  onApply: (preset: Preset) => void
  collapsed: boolean
  onCollapse: () => void
  onClose: () => void
  onSaveSetup: () => void
  className?: string
}) {
  const [hoverName, setHoverName] = useState<string | null>(null)
  const q = query.trim().toLowerCase()
  const items = PRESETS.filter((p) => p.group === tab && (!q || p.name.toLowerCase().includes(q)))
  const activePreset = PRESETS.find((p) => p.id === activePresetId) ?? null
  const footerLabel = hoverName ?? (activePreset ? `${activePreset.name} · ${activePreset.ext}` : "Select a preset")

  return (
    <section aria-label="Preset library" className={cn("st-panel min-h-0 flex-1", className)}>
      <PanelHeader title="Preset library" collapsed={collapsed} onCollapse={onCollapse} onClose={onClose} />
      {collapsed ? null : (
        <>
          <TabStrip tabs={LEFT_TABS} value={tab} onChange={onTab} label="Preset categories" />
          <label className="mx-[6px] mt-[5px] flex h-[18px] flex-none items-center gap-[5px] border border-[var(--st-ink)] bg-[var(--st-field)] px-[6px] text-[var(--st-faint)] focus-within:border-[var(--st-accent)]">
            <SvgIcon name="search" size={10} />
            <span className="sr-only">Search textures</span>
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search textures"
              className="h-full w-full min-w-0 bg-transparent text-[11px] text-[var(--st-text)] outline-none placeholder:text-[#808080]"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                className="st-headbtn h-[14px] w-[14px]"
                onClick={() => onQuery("")}
              >
                <SvgIcon name="close" size={9} />
              </button>
            ) : null}
          </label>

          {tab === "files" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-[8px] p-[16px] text-center">
              <span className="flex h-[42px] w-[42px] items-center justify-center border border-dashed border-[#4a4a4e] text-[var(--st-muted)]">
                <SvgIcon name="layers" size={18} />
              </span>
              <p className="font-medium text-[var(--st-text-2)]">No custom presets yet</p>
              <p className="max-w-[190px] text-[10.5px] leading-[1.5] text-[var(--st-faint)]">
                Tune a light, then save the setup to collect your own rigs here as EXR presets.
              </p>
              <button type="button" className="st-btn mt-[2px]" onClick={onSaveSetup}>
                Save current setup
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-1 items-center justify-center p-[16px] text-[var(--st-faint)]">
              No textures match “{query.trim()}”
            </div>
          ) : (
            <div
              role="group"
              aria-label={`${tab} presets`}
              className="st-scroll grid min-h-0 flex-1 grid-cols-4 content-start gap-[4px] p-[6px]"
            >
              {items.map((preset) => (
                <SwatchButton
                  key={preset.id}
                  preset={preset}
                  active={preset.id === activePresetId}
                  onClick={() => onApply(preset)}
                  onHover={setHoverName}
                />
              ))}
            </div>
          )}

          <div className="flex flex-none items-center justify-between gap-[6px] border-t border-[var(--st-deep)] px-[8px] py-[4px] text-[var(--st-muted)]">
            <span className="truncate">{footerLabel}</span>
            {tab !== "files" ? (
              <span className="flex-none text-[10px] tabular-nums text-[var(--st-faint)]">{items.length} items</span>
            ) : null}
          </div>
        </>
      )}
    </section>
  )
}

function SwatchButton({
  preset,
  active,
  onClick,
  onHover,
}: {
  preset: Preset
  active: boolean
  onClick: () => void
  onHover: (name: string | null) => void
}) {
  const [w, h] = preset.swatchSize
  const style: CSSProperties = {
    width: w,
    height: h,
    background: preset.swatch,
    borderRadius: preset.radius,
    clipPath: preset.clipPath,
  }
  return (
    <button
      type="button"
      className="st-swatch"
      data-active={active ? "true" : undefined}
      aria-label={`Apply ${preset.name} preset`}
      aria-pressed={active}
      title={preset.name}
      onClick={onClick}
      onMouseEnter={() => onHover(`${preset.name} · ${preset.ext}`)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(`${preset.name} · ${preset.ext}`)}
      onBlur={() => onHover(null)}
    >
      <span aria-hidden style={style} />
    </button>
  )
}
