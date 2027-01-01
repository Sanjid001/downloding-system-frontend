"use client"

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { cn } from "@/lib/utils"
import { IconButton, PanelHeader, TabStrip } from "./primitives"
import { SvgIcon, type IconName } from "./icons"
import { LEFT_TABS, PRESETS, PRESET_MIME, lightTint, presetTags } from "./data"
import type { LeftTab, Light, LightKind, Preset } from "./types"

/* ── light list ───────────────────────────────────────────── */

const ADD_KINDS: { kind: LightKind; icon: IconName; hint: string }[] = [
  { kind: "Card", icon: "addcard", hint: "Softbox" },
  { kind: "Form", icon: "addform", hint: "Strip" },
  { kind: "Core", icon: "addcore", hint: "Fill" },
  { kind: "360 Dome", icon: "adddome", hint: "Dome" },
]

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
  onAdd: (kind: LightKind) => void
  onDuplicate: () => void
  onDelete: () => void
  className?: string
}) {
  const [addOpen, setAddOpen] = useState(false)
  const addRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!addOpen) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setAddOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [addOpen])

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
          <div className="relative flex flex-none items-center gap-[2px] p-[3px]">
            <div ref={addRef} className="relative">
              <IconButton
                icon="plus"
                label="Add light"
                title="Add light"
                size={22}
                iconSize={12}
                active={addOpen}
                onClick={() => setAddOpen((v) => !v)}
              />
              {addOpen ? (
                <div role="menu" aria-label="Add light" className="st-menu st-pop left-0 top-[26px] w-[186px]">
                  <div className="px-[8px] py-[4px] text-[9.5px] uppercase tracking-[0.14em] text-[var(--st-faint)]">
                    Add light
                  </div>
                  {ADD_KINDS.map((entry) => (
                    <button
                      key={entry.kind}
                      type="button"
                      role="menuitem"
                      className="st-menuitem whitespace-nowrap"
                      onClick={() => {
                        setAddOpen(false)
                        onAdd(entry.kind)
                      }}
                    >
                      <span aria-hidden className="flex w-[18px] flex-none items-center justify-center text-[var(--st-muted)]">
                        <SvgIcon name={entry.icon} size={12} />
                      </span>
                      <span className="flex-1">{entry.kind}</span>
                      <span className="st-kbd text-[9.5px]">{entry.hint}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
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
            <span className="ml-auto pr-[3px] text-[10px] text-[var(--st-faint)]">
              {lights.filter((l) => l.visible).length} visible
            </span>
          </div>
          {addOpen ? (
            <div
              aria-hidden
              className="fixed inset-0 z-50 cursor-default"
              onPointerDown={(e) => {
                e.preventDefault()
                setAddOpen(false)
              }}
            />
          ) : null}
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
      {light.motion !== "none" ? (
        <span title={`Animated · ${light.motion}`} className="flex-none text-[var(--st-accent)]">
          <SvgIcon name="motion" size={11} />
        </span>
      ) : null}
      <span className="flex-none text-[10.5px] opacity-80">{light.kind}</span>
    </div>
  )
}

/* ── preset library ───────────────────────────────────────── */

type RangeFilter = "all" | "HDR" | "LDR"

const RANGE_FILTERS: { id: RangeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "HDR", label: "HDR" },
  { id: "LDR", label: "LDR" },
]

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
  const [range, setRange] = useState<RangeFilter>("all")
  const [tag, setTag] = useState("all")
  const [loadOnClick, setLoadOnClick] = useState(true)

  const q = query.trim().toLowerCase()
  const tabItems = PRESETS.filter((p) => p.group === tab)
  const tags = Array.from(new Set(tabItems.flatMap((p) => presetTags(p))))
  const activeTag = tags.includes(tag) ? tag : "all"
  const items = tabItems.filter((p) => {
    if (range === "HDR" && p.hdr === false) return false
    if (range === "LDR" && p.hdr !== false) return false
    if (activeTag !== "all" && !presetTags(p).includes(activeTag)) return false
    if (q && !p.name.toLowerCase().includes(q) && !presetTags(p).some((t) => t.toLowerCase().includes(q))) return false
    return true
  })
  const activePreset = PRESETS.find((p) => p.id === activePresetId) ?? null
  const footerLabel = hoverName ?? (activePreset ? `${activePreset.name} · ${activePreset.ext}` : "Select a preset")
  const hasFilters = range !== "all" || activeTag !== "all" || q.length > 0

  return (
    <section aria-label="Preset library" className={cn("st-panel min-h-0 flex-1", className)}>
      <PanelHeader title="Preset Library" collapsed={collapsed} onCollapse={onCollapse} onClose={onClose} />
      {collapsed ? null : (
        <>
          <TabStrip
            tabs={LEFT_TABS}
            value={tab}
            onChange={onTab}
            label="Preset categories"
            className="flex-wrap gap-y-[2px]"
          />

          <div className="flex flex-none items-center gap-[4px] px-[6px] pt-[5px]">
            <label className="flex h-[19px] min-w-0 flex-1 items-center gap-[5px] border border-[var(--st-ink)] bg-[var(--st-field)] px-[6px] text-[var(--st-faint)] focus-within:border-[var(--st-accent)]">
              <SvgIcon name="search" size={10} />
              <span className="sr-only">Search presets</span>
              <input
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Search presets"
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
            <div role="group" aria-label="Dynamic range filter" className="flex flex-none border border-[var(--st-ink)]">
              {RANGE_FILTERS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={range === option.id}
                  title={`${option.label} presets`}
                  onClick={() => setRange(option.id)}
                  className={cn(
                    "h-[17px] cursor-pointer px-[5px] text-[9.5px] uppercase tracking-[0.06em]",
                    range === option.id
                      ? "bg-[var(--st-accent)] text-[var(--st-accent-ink)]"
                      : "bg-[#2c2c2e] text-[var(--st-muted)] hover:text-white",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {tab !== "files" && tags.length > 1 ? (
            <div className="st-tagrow st-scroll flex flex-none gap-[3px] overflow-x-auto px-[6px] pt-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <TagChip label="All" active={activeTag === "all"} onClick={() => setTag("all")} />
              {tags.map((t) => (
                <TagChip key={t} label={t} active={activeTag === t} onClick={() => setTag(t)} />
              ))}
            </div>
          ) : null}

          {tab === "files" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-[8px] p-[16px] text-center">
              <span className="flex h-[42px] w-[42px] items-center justify-center border border-dashed border-[#4a4a4e] text-[var(--st-muted)]">
                <SvgIcon name="layers" size={18} />
              </span>
              <p className="font-medium text-[var(--st-text-2)]">No custom presets yet</p>
              <p className="max-w-[200px] text-[10.5px] leading-[1.5] text-[var(--st-faint)]">
                Tune a light, then save the setup to collect your own rigs here as EXR presets.
              </p>
              <button type="button" className="st-btn mt-[2px]" onClick={onSaveSetup}>
                Save current setup
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-[6px] p-[16px] text-center text-[var(--st-faint)]">
              <span>No presets match the current filters</span>
              {hasFilters ? (
                <button
                  type="button"
                  className="st-btn"
                  onClick={() => {
                    setRange("all")
                    setTag("all")
                    onQuery("")
                  }}
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            <div
              role="group"
              aria-label={`${tab} presets`}
              className="st-scroll grid min-h-0 flex-1 grid-cols-5 content-start justify-items-center gap-x-[2px] gap-y-[4px] p-[6px]"
            >
              {items.map((preset) => (
                <SwatchButton
                  key={preset.id}
                  preset={preset}
                  active={preset.id === activePresetId}
                  onClick={() => {
                    if (loadOnClick) onApply(preset)
                  }}
                  onHover={setHoverName}
                />
              ))}
            </div>
          )}

          <div className="flex flex-none items-center justify-between gap-[6px] border-t border-[var(--st-deep)] px-[8px] py-[4px] text-[var(--st-muted)]">
            <span className="truncate">{footerLabel}</span>
            <span className="flex flex-none items-center gap-[8px]">
              {tab !== "files" ? (
                <span className="text-[10px] tabular-nums text-[var(--st-faint)]">{items.length} items</span>
              ) : null}
              <label
                className="flex cursor-pointer items-center gap-[4px] text-[10px] text-[var(--st-text-2)]"
                title="Apply the preset on click. Turn off to drag & drop only."
              >
                <input
                  type="checkbox"
                  className="st-check"
                  checked={loadOnClick}
                  onChange={(e) => setLoadOnClick(e.target.checked)}
                />
                Load
              </label>
            </span>
          </div>
        </>
      )}
    </section>
  )
}

function TagChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "st-chip h-[17px] flex-none cursor-pointer whitespace-nowrap border px-[6px] text-[9.5px]",
        active
          ? "border-[var(--st-accent)] bg-[var(--st-accent-soft)] text-[var(--st-text)]"
          : "border-[#2f2f32] bg-[#232325] text-[var(--st-muted)] hover:text-white",
      )}
    >
      {label}
    </button>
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
  const label = `${preset.name} · ${preset.ext}`
  return (
    <button
      type="button"
      className="st-swatch"
      data-active={active ? "true" : undefined}
      draggable
      aria-label={`Apply ${preset.name} preset, or drag it onto a light`}
      aria-pressed={active}
      title={`${label} — click to apply, drag onto a light`}
      onClick={onClick}
      onDragStart={(e) => {
        e.dataTransfer.setData(PRESET_MIME, preset.id)
        e.dataTransfer.setData("text/plain", preset.name)
        e.dataTransfer.effectAllowed = "copy"
      }}
      onMouseEnter={() => onHover(label)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(label)}
      onBlur={() => onHover(null)}
    >
      <span aria-hidden style={style} />
    </button>
  )
}
