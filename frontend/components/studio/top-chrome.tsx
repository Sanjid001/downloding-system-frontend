"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { IconButton, TextButton } from "./primitives"
import { SvgIcon } from "./icons"
import type { MenuDef, PaintMode, WorkspaceMode } from "./types"

export const WORKSPACES: { id: WorkspaceMode; label: string }[] = [
  { id: "lighting", label: "Lighting" },
  { id: "ai3d", label: "AI 3D" },
  { id: "aivideo", label: "AI video" },
  { id: "composite", label: "Composite" },
]

export function TitleBar({
  fileName,
  edited,
  focusMode,
  onToggleFocus,
  onFullscreen,
  onResetScene,
  onSettings,
}: {
  fileName: string
  edited: boolean
  focusMode: boolean
  onToggleFocus: () => void
  onFullscreen: () => void
  onResetScene: () => void
  onSettings: () => void
}) {
  return (
    <header className="flex h-[28px] flex-none items-center justify-between bg-[var(--st-chrome)] px-[10px]">
      <span className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden
          className="h-[14px] w-[14px] flex-none bg-[var(--st-accent)]"
          style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }}
        />
        <b className="whitespace-nowrap font-semibold">LUMIX Studio 3.3.7</b>
        <span className="truncate text-[var(--st-faint)]">
          {fileName}
          {edited ? (
            <span className="ml-[6px] inline-flex items-center gap-[4px] align-middle text-[10px] text-[var(--st-accent)]">
              <span aria-hidden className="h-[5px] w-[5px] rounded-full bg-[var(--st-accent)]" />
              Edited
            </span>
          ) : null}
        </span>
      </span>
      <span className="flex flex-none items-center gap-[2px]">
        <button
          type="button"
          aria-label="Open preferences"
          title="Preferences (⌘,)"
          onClick={onSettings}
          className="st-headbtn h-[20px] w-[22px]"
        >
          <SvgIcon name="settings" size={12} />
        </button>
        <button
          type="button"
          aria-label="Toggle focus mode"
          aria-pressed={focusMode}
          title="Focus mode — hide side panels"
          onClick={onToggleFocus}
          className="st-headbtn h-[20px] w-[22px] text-[11px] leading-none"
          data-active={focusMode ? "true" : undefined}
        >
          <span aria-hidden>—</span>
        </button>
        <button
          type="button"
          aria-label="Toggle fullscreen"
          title="Toggle fullscreen"
          onClick={onFullscreen}
          className="st-headbtn h-[20px] w-[22px] text-[10px] leading-none"
        >
          <span aria-hidden>□</span>
        </button>
        <button
          type="button"
          aria-label="Reset scene"
          title="Reset scene to Product scene defaults"
          onClick={onResetScene}
          className="st-headbtn h-[20px] w-[22px] text-[10px] leading-none hover:bg-[#7a2a1f] hover:text-white"
        >
          <span aria-hidden>✕</span>
        </button>
      </span>
    </header>
  )
}

export function MenuBar({
  menus,
  workspace,
  onWorkspace,
}: {
  menus: MenuDef[]
  workspace: WorkspaceMode
  onWorkspace: (mode: WorkspaceMode) => void
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!openMenu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [openMenu])

  return (
    <nav
      ref={barRef}
      aria-label="Application menu"
      className="relative z-40 flex h-[24px] flex-none items-center gap-[10px] border-b border-[var(--st-deep)] bg-[var(--st-bar)] px-[10px]"
    >
      <div role="menubar" aria-label="Main menu" className="flex min-w-0 flex-1 items-center gap-[10px] text-[10.5px] sm:gap-[18px] sm:text-[11px]">
        {menus.map((menu) => {
          const open = openMenu === menu.label
          const compactHidden = menu.label === "Window" || menu.label === "Help"
          return (
            <div key={menu.label} className={cn("relative flex-none", compactHidden && "hidden sm:block")}>
              <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={open}
                className={cn(
                  "cursor-pointer whitespace-nowrap py-[3px] text-[var(--st-text)] hover:text-white",
                  open && "text-white",
                )}
                onClick={() => setOpenMenu(open ? null : menu.label)}
                onMouseEnter={() => {
                  if (openMenu && !open) setOpenMenu(menu.label)
                }}
              >
                {menu.label}
              </button>
              {open ? (
                <div role="menu" aria-label={menu.label} className="st-menu st-pop">
                  {menu.items.map((item, i) =>
                    item.divider ? (
                      <div key={`d-${i}`} className="my-[3px] h-px bg-[var(--st-deep)]" role="separator" />
                    ) : (
                      <button
                        key={item.label ?? i}
                        type="button"
                        role={item.checked === undefined ? "menuitem" : "menuitemcheckbox"}
                        aria-checked={item.checked === undefined ? undefined : item.checked}
                        disabled={item.disabled}
                        className="st-menuitem"
                        onClick={() => {
                          setOpenMenu(null)
                          item.action?.()
                        }}
                      >
                        <span aria-hidden className="st-menuitem-check">
                          {item.checked ? "✓" : ""}
                        </span>
                        <span>{item.label}</span>
                        {item.shortcut ? <span className="st-kbd">{item.shortcut}</span> : null}
                      </button>
                    ),
                  )}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>

      <div role="group" aria-label="Workspace" className="hidden flex-none items-center gap-[2px] md:flex">
        {WORKSPACES.map((mode) => {
          const active = workspace === mode.id
          return (
            <button
              key={mode.id}
              type="button"
              aria-pressed={active}
              onClick={() => onWorkspace(mode.id)}
              className={cn(
                "cursor-pointer whitespace-nowrap border border-[var(--st-deep)] px-[14px] py-[3px] text-[11px] transition-[filter] duration-100 hover:brightness-110",
                active
                  ? "bg-[var(--st-accent)] text-[var(--st-accent-ink)]"
                  : "bg-[#38383a] text-[#d0d0d0]",
              )}
            >
              {mode.label}
            </button>
          )
        })}
      </div>

      <label className="flex flex-none items-center gap-[5px] text-[10px] text-[var(--st-muted)] md:hidden">
        <span className="sr-only">Workspace</span>
        <select
          aria-label="Workspace"
          value={workspace}
          onChange={(e) => onWorkspace(e.target.value as WorkspaceMode)}
          className="st-select h-[19px] w-[86px] text-[10.5px]"
        >
          {WORKSPACES.map((mode) => (
            <option key={mode.id} value={mode.id}>
              {mode.label}
            </option>
          ))}
        </select>
      </label>

      {openMenu ? (
        <div
          aria-hidden
          className="fixed inset-0 z-50 cursor-default"
          onPointerDown={(e) => {
            e.preventDefault()
            setOpenMenu(null)
          }}
        />
      ) : null}
    </nav>
  )
}

export function Toolbar({
  liveRender,
  onToggleLive,
  onSnapshot,
  onBake,
  onSave,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  abCompare,
  onToggleAb,
  falseColor,
  onToggleFalseColor,
  zoneSystem,
  onToggleZone,
  paintMode,
  onPaint,
  onDuplicate,
  onDelete,
  envOpen,
  onToggleEnv,
  onSettings,
  renderLabel,
}: {
  liveRender: boolean
  onToggleLive: () => void
  onSnapshot: () => void
  onBake: () => void
  onSave: () => void
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
  abCompare: boolean
  onToggleAb: () => void
  falseColor: boolean
  onToggleFalseColor: () => void
  zoneSystem: boolean
  onToggleZone: () => void
  paintMode: PaintMode | null
  onPaint: (mode: PaintMode) => void
  onDuplicate: () => void
  onDelete: () => void
  envOpen: boolean
  onToggleEnv: () => void
  onSettings: () => void
  renderLabel: string
}) {
  return (
    <div
      role="toolbar"
      aria-label="Render tools"
      className="flex h-[36px] flex-none items-center gap-[3px] overflow-x-auto border-b border-[var(--st-deep)] bg-[linear-gradient(var(--st-toolbar-top),var(--st-toolbar-bot))] px-[6px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <IconButton icon="save" label="Save setup" title="Save setup (⌘S)" onClick={onSave} />
      <IconButton icon="duplicate" label="Duplicate light" title="Duplicate light (⌘D)" onClick={onDuplicate} />
      <IconButton icon="trash" label="Delete light" title="Delete light (Del)" onClick={onDelete} />
      <ToolbarDivider />
      <IconButton icon="undo" label="Undo" title="Undo (⌘Z)" onClick={onUndo} disabled={!canUndo} />
      <IconButton icon="redo" label="Redo" title="Redo (⇧⌘Z)" onClick={onRedo} disabled={!canRedo} />
      <ToolbarDivider />
      <TextButton icon="play" active={liveRender} onClick={onToggleLive} title={liveRender ? "Pause live render" : "Resume live render"}>
        Live render
      </TextButton>
      <TextButton icon="camera" onClick={onSnapshot} title="Render a snapshot">
        Snapshot
      </TextButton>
      <TextButton icon="ab" active={abCompare} onClick={onToggleAb} title="A/B compare (A)">
        A/B
      </TextButton>
      <TextButton icon="falsecolor" active={falseColor} onClick={onToggleFalseColor} title="False color (C)">
        False color
      </TextButton>
      <TextButton icon="zones" active={zoneSystem} onClick={onToggleZone} title="Zone system (Z)">
        Zone system
      </TextButton>
      <ToolbarDivider />
      <TextButton icon="brush" active={paintMode === "reflect"} onClick={() => onPaint("reflect")} title="Paint reflections">
        Paint reflect
      </TextButton>
      <TextButton icon="paintlight" active={paintMode === "light"} onClick={() => onPaint("light")} title="Paint light">
        Paint light
      </TextButton>
      <TextButton icon="paintshadow" active={paintMode === "shadow"} onClick={() => onPaint("shadow")} title="Paint shadow">
        Paint shadow
      </TextButton>
      <ToolbarDivider />
      <TextButton icon="env" active={envOpen} onClick={onToggleEnv} title="Toggle environment panel (E)">
        Env
      </TextButton>
      <span className="flex-1" />
      <span className="hidden flex-none items-center gap-[6px] whitespace-nowrap px-[4px] text-[11px] text-[var(--st-muted)] lg:flex">
        <span
          aria-hidden
          className={cn(
            "h-[6px] w-[6px] rounded-full",
            liveRender ? "bg-[var(--st-accent)]" : "bg-[#5a5a5e]",
          )}
        />
        {renderLabel}
      </span>
      <ToolbarDivider />
      <TextButton icon="save" onClick={onBake} title="Bake EXR">
        Bake EXR
      </TextButton>
      <IconButton icon="settings" label="Preferences" title="Preferences (⌘,)" onClick={onSettings} />
    </div>
  )
}

function ToolbarDivider() {
  return <span aria-hidden className="mx-[4px] h-[20px] w-px flex-none bg-[var(--st-deep)]" />
}
