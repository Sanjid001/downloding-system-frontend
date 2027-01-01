"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { MenuBar, TitleBar, Toolbar, WORKSPACES } from "./top-chrome"
import { IconRail } from "./rail"
import { LightListPanel, PresetLibraryPanel } from "./left-panels"
import { Viewport } from "./viewport"
import { LightMapPanel, PropertiesPanel } from "./right-panels"
import { StatusBar } from "./status-bar"
import { Kbd, TextButton } from "./primitives"
import { SvgIcon } from "./icons"
import {
  DEFAULT_LIGHTS,
  DEFAULT_RENDER_SETTINGS,
  SHORTCUTS,
  clamp,
  createLight,
  resetLightToKind,
} from "./data"
import type { StageLook } from "./stage"
import type {
  CollapsedSections,
  CompositeLayers,
  LeftTab,
  Light,
  LightKind,
  MenuDef,
  PaintMark,
  PaintMode,
  PanelId,
  Preset,
  RenderSettings,
  RightTab,
  ToolId,
  ViewTab,
  WorkspaceMode,
} from "./types"

const MOBILE_PANELS: { id: "lights" | "presets" | "map" | "props"; label: string }[] = [
  { id: "lights", label: "Lights" },
  { id: "presets", label: "Presets" },
  { id: "map", label: "Light map" },
  { id: "props", label: "Properties" },
]

const ZOOM_STEPS = [50, 75, 100, 150]

function uniqueCopyName(name: string, existing: Light[]) {
  const names = new Set(existing.map((l) => l.name))
  const base = `${name} copy`
  let candidate = base
  for (let n = 2; names.has(candidate); n++) candidate = `${base} ${n}`
  return candidate
}

export function StudioApp() {
  /* ── scene state + history ─────────────────────────────── */
  const [lights, setLights] = useState<Light[]>(DEFAULT_LIGHTS)
  const lightsRef = useRef(lights)
  const pastRef = useRef<Light[][]>([])
  const futureRef = useRef<Light[][]>([])
  const [, bumpHistory] = useState(0)
  const copySeq = useRef(0)

  const [selectedId, setSelectedId] = useState("key")
  const [tool, setTool] = useState<ToolId>("select")
  const [paintMode, setPaintMode] = useState<PaintMode | null>(null)
  const [paintMarks, setPaintMarks] = useState<PaintMark[]>([])
  const paintSeq = useRef(0)

  const [leftTab, setLeftTab] = useState<LeftTab>("lights")
  const [query, setQuery] = useState("")
  const [activePresetId, setActivePresetId] = useState<string | null>("soft-window")

  const [workspace, setWorkspace] = useState<WorkspaceMode>("lighting")
  const [viewTab, setViewTab] = useState<ViewTab>("render")
  const [rightTab, setRightTab] = useState<RightTab>("props")

  const [liveRender, setLiveRender] = useState(true)
  const [samples, setSamples] = useState(128)
  const [abCompare, setAbCompare] = useState(false)
  const [abPos, setAbPos] = useState(50)
  const [falseColor, setFalseColor] = useState(false)
  const [zoneSystem, setZoneSystem] = useState(false)
  const [zoom, setZoom] = useState(50)

  const [panels, setPanels] = useState<Record<PanelId, boolean>>({ lights: true, presets: true, map: true })
  const [focusMode, setFocusMode] = useState(false)
  const [sections, setSections] = useState<CollapsedSections>({})
  const [settings, setSettings] = useState<RenderSettings>(DEFAULT_RENDER_SETTINGS)
  const [layers, setLayers] = useState<CompositeLayers>({
    backdrop: true,
    reflections: true,
    label: true,
    grain: true,
  })

  const [mobilePanel, setMobilePanel] = useState<"lights" | "presets" | "map" | "props">("lights")
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const [message, setMessage] = useState("")
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const flash = useCallback((text: string) => {
    setToast({ id: Date.now(), text })
    setMessage(text)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const applyLights = useCallback((updater: (prev: Light[]) => Light[]) => {
    const next = updater(lightsRef.current)
    lightsRef.current = next
    setLights(next)
  }, [])

  const beginChange = useCallback(() => {
    const current = lightsRef.current
    const top = pastRef.current[pastRef.current.length - 1]
    if (top && JSON.stringify(top) === JSON.stringify(current)) return
    pastRef.current.push(current)
    if (pastRef.current.length > 80) pastRef.current.shift()
    futureRef.current = []
    bumpHistory((v) => v + 1)
  }, [])

  const undo = useCallback(() => {
    const previous = pastRef.current.pop()
    if (!previous) {
      flash("Nothing to undo")
      return
    }
    futureRef.current.push(lightsRef.current)
    applyLights(() => previous)
    bumpHistory((v) => v + 1)
    flash("Undid last change")
  }, [applyLights, flash])

  const redo = useCallback(() => {
    const next = futureRef.current.pop()
    if (!next) {
      flash("Nothing to redo")
      return
    }
    pastRef.current.push(lightsRef.current)
    applyLights(() => next)
    bumpHistory((v) => v + 1)
    flash("Redid change")
  }, [applyLights, flash])

  /* ── derived ───────────────────────────────────────────── */
  const selected = useMemo(() => lights.find((l) => l.id === selectedId) ?? lights[0], [lights, selectedId])
  const selectedIdSafe = selected.id

  const edited = useMemo(
    () =>
      JSON.stringify(lights) !== JSON.stringify(DEFAULT_LIGHTS) ||
      JSON.stringify(settings) !== JSON.stringify(DEFAULT_RENDER_SETTINGS),
    [lights, settings],
  )

  const sampleProgress = Math.min(1, samples / Math.max(1, settings.samples))
  const look: StageLook = useMemo(() => {
    const sceneLights = selected.isolate
      ? lights.map((l) => ({ ...l, visible: l.id === selected.id }))
      : lights
    return { lights: sceneLights, settings, sampleProgress, falseColor, zoneSystem, layers }
  }, [lights, selected.id, selected.isolate, settings, sampleProgress, falseColor, zoneSystem, layers])

  /* ── live render convergence ───────────────────────────── */
  const sceneKey = useMemo(() => JSON.stringify([lights, settings]), [lights, settings])
  const prevSceneKey = useRef(sceneKey)
  useEffect(() => {
    if (prevSceneKey.current === sceneKey) return
    prevSceneKey.current = sceneKey
    if (liveRender) setSamples((s) => Math.min(s, 16))
  }, [sceneKey, liveRender])

  useEffect(() => {
    if (!liveRender) return
    const target = settings.samples
    const step = Math.max(1, Math.round(target / 110))
    const timer = window.setInterval(() => {
      setSamples((s) => (s >= target ? s : Math.min(target, s + step)))
    }, 100)
    return () => window.clearInterval(timer)
  }, [liveRender, settings.samples])

  /* ── light mutations ───────────────────────────────────── */
  const patchLight = useCallback(
    (id: string, patch: Partial<Light>) => {
      applyLights((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)))
    },
    [applyLights],
  )

  const patchSelected = useCallback(
    (patch: Partial<Light>) => {
      patchLight(selected.id, patch)
    },
    [patchLight, selected.id],
  )

  const addLight = useCallback(
    (kind: LightKind) => {
      beginChange()
      const light = createLight(kind, lightsRef.current)
      applyLights((prev) => [...prev, light])
      setSelectedId(light.id)
      setRightTab("props")
      flash(`Added ${light.name}`)
    },
    [beginChange, applyLights, flash],
  )

  const duplicateLight = useCallback(() => {
    const source = selected
    beginChange()
    copySeq.current += 1
    const copy: Light = {
      ...source,
      id: `light-${Date.now().toString(36)}-${copySeq.current}`,
      name: uniqueCopyName(source.name, lightsRef.current),
      locked: false,
      mapX: clamp(source.mapX + 0.07, 0.04, 0.96),
      mapY: clamp(source.mapY + 0.07, 0.04, 0.96),
    }
    applyLights((prev) => [...prev, copy])
    setSelectedId(copy.id)
    flash(`Duplicated ${source.name}`)
  }, [applyLights, beginChange, flash, selected])

  const deleteLight = useCallback(() => {
    const target = selected
    if (target.locked) {
      flash(`Unlock ${target.name} before deleting it`)
      return
    }
    if (lightsRef.current.length <= 1) {
      flash("A scene needs at least one light")
      return
    }
    beginChange()
    const index = lightsRef.current.findIndex((l) => l.id === target.id)
    const remaining = lightsRef.current.filter((l) => l.id !== target.id)
    applyLights(() => remaining)
    const next = remaining[Math.min(Math.max(index, 0), remaining.length - 1)]
    setSelectedId(next.id)
    flash(`Deleted ${target.name}`)
  }, [applyLights, beginChange, flash, selected])

  const toggleVisible = useCallback(
    (id: string) => {
      beginChange()
      applyLights((prev) => prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l)))
    },
    [applyLights, beginChange],
  )

  const toggleLock = useCallback(
    (id: string) => {
      beginChange()
      applyLights((prev) => prev.map((l) => (l.id === id ? { ...l, locked: !l.locked } : l)))
    },
    [applyLights, beginChange],
  )

  const resetSelected = useCallback(() => {
    const name = selected.name
    const kind = selected.kind
    beginChange()
    applyLights((prev) => prev.map((l) => (l.id === selected.id ? resetLightToKind(l) : l)))
    flash(`Reset ${name} to ${kind} defaults`)
  }, [applyLights, beginChange, flash, selected.id, selected.kind, selected.name])

  const resetScene = useCallback(() => {
    beginChange()
    applyLights(() => DEFAULT_LIGHTS.map((l) => ({ ...l })))
    setSelectedId("key")
    setSettings(DEFAULT_RENDER_SETTINGS)
    setLayers({ backdrop: true, reflections: true, label: true, grain: true })
    setPaintMarks([])
    setPaintMode(null)
    setAbCompare(false)
    setFalseColor(false)
    setZoneSystem(false)
    setActivePresetId("soft-window")
    setLeftTab("lights")
    setQuery("")
    setRightTab("props")
    flash("Scene reset · Product scene.blend")
  }, [applyLights, beginChange, flash])

  const applyPreset = useCallback(
    (preset: Preset) => {
      beginChange()
      patchSelected({ ...(preset.patch ?? {}), ...(preset.shape ? { shape: preset.shape } : {}) })
      setActivePresetId(preset.id)
      flash(`Applied ${preset.name} to ${selected.name}`)
    },
    [beginChange, flash, patchSelected, selected.name],
  )

  const toggleIsolate = useCallback(() => {
    beginChange()
    patchSelected({ isolate: !selected.isolate })
  }, [beginChange, patchSelected, selected.isolate])

  /* ── tools & paint ─────────────────────────────────────── */
  const selectTool = useCallback((next: ToolId) => {
    setTool(next)
    setPaintMode(null)
  }, [])

  const togglePaint = useCallback((mode: PaintMode) => {
    setPaintMode((prev) => (prev === mode ? null : mode))
  }, [])

  const toggleBrush = useCallback(() => {
    setPaintMode((prev) => (prev === null ? "reflect" : null))
  }, [])

  const addPaintMark = useCallback((x: number, y: number, mode: PaintMode) => {
    paintSeq.current += 1
    const id = paintSeq.current
    const size = 50 + Math.sin(id * 1.7) * 7
    setPaintMarks((prev) => {
      const mark: PaintMark = { id, x, y, size, mode }
      return prev.length >= 260 ? [...prev.slice(prev.length - 259), mark] : [...prev, mark]
    })
  }, [])

  const clearPaint = useCallback(() => setPaintMarks([]), [])

  const toggleAb = useCallback(() => setAbCompare((v) => !v), [])
  const toggleFalseColor = useCallback(() => setFalseColor((v) => !v), [])
  const toggleZone = useCallback(() => setZoneSystem((v) => !v), [])

  const toggleLive = useCallback(() => {
    const next = !liveRender
    setLiveRender(next)
    flash(next ? "Live render resumed" : "Live render paused")
  }, [flash, liveRender])

  const cycleZoom = useCallback(() => {
    setZoom((z) => ZOOM_STEPS[(ZOOM_STEPS.indexOf(z) + 1) % ZOOM_STEPS.length])
  }, [])

  /* ── panels & chrome actions ───────────────────────────── */
  const togglePanel = useCallback((id: PanelId) => {
    setPanels((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      if (!next.lights && !next.presets) {
        setToast({ id: Date.now(), text: "Left panels hidden — restore them from the View menu" })
      }
      return next
    })
  }, [])

  const restoreLayout = useCallback(() => {
    setPanels({ lights: true, presets: true, map: true })
    setFocusMode(false)
    flash("Layout restored")
  }, [flash])

  const changeWorkspace = useCallback(
    (mode: WorkspaceMode) => {
      setWorkspace(mode)
      const label = WORKSPACES.find((w) => w.id === mode)?.label ?? mode
      flash(`${label} workspace`)
    },
    [flash],
  )

  const doSave = useCallback(() => flash("Setup saved · scene.blend"), [flash])
  const doSnapshot = useCallback(() => flash("Snapshot saved · Product scene_0142.png"), [flash])
  const doBake = useCallback(() => flash("Baked EXR · Product scene_0142.exr"), [flash])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      flash("Fullscreen is blocked in this preview — open the app in its own tab")
    }
  }, [flash])

  const toggleSection = useCallback((id: string) => {
    setSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const patchSettings = useCallback((patch: Partial<RenderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  const toggleLayer = useCallback((key: keyof CompositeLayers, value: boolean) => {
    setLayers((prev) => ({ ...prev, [key]: value }))
  }, [])

  /* ── keyboard shortcuts ────────────────────────────────── */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (shortcutsOpen) {
        if (event.key === "Escape") setShortcutsOpen(false)
        return
      }
      const target = event.target as HTMLElement | null
      const typing =
        !!target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)
      const mod = event.metaKey || event.ctrlKey

      if (mod && event.key.toLowerCase() === "z") {
        if (typing) return
        event.preventDefault()
        if (event.shiftKey) redo()
        else undo()
        return
      }
      if (typing) return

      if (mod && event.key.toLowerCase() === "d") {
        event.preventDefault()
        duplicateLight()
        return
      }
      if (mod && event.key.toLowerCase() === "s") {
        event.preventDefault()
        doSave()
        return
      }
      if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault()
        deleteLight()
        return
      }
      if (event.key === "?" || (event.shiftKey && event.key === "/")) {
        event.preventDefault()
        setShortcutsOpen(true)
        return
      }
      switch (event.key.toLowerCase()) {
        case "v":
          selectTool("select")
          break
        case "g":
          selectTool("move")
          break
        case "s":
          selectTool("scale")
          break
        case "r":
          selectTool("rotate")
          break
        case "f":
          selectTool("place")
          break
        case "b":
          toggleBrush()
          break
        case "p":
          setPaintMode((prev) => (prev === null ? "reflect" : prev === "reflect" ? "light" : prev === "light" ? "shadow" : null))
          break
        case "a":
          toggleAb()
          break
        case "c":
          toggleFalseColor()
          break
        case "z":
          toggleZone()
          break
        default:
          break
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [
    shortcutsOpen,
    undo,
    redo,
    duplicateLight,
    deleteLight,
    doSave,
    selectTool,
    toggleBrush,
    toggleAb,
    toggleFalseColor,
    toggleZone,
  ])

  /* ── menus ─────────────────────────────────────────────── */
  const canUndo = pastRef.current.length > 0
  const canRedo = futureRef.current.length > 0

  const menus: MenuDef[] = [
    {
      label: "File",
      items: [
        { label: "New scene", action: resetScene },
        { label: "Save setup", shortcut: "⌘S", action: doSave },
        { divider: true },
        { label: "Snapshot", action: doSnapshot },
        { label: "Bake EXR", action: doBake },
      ],
    },
    {
      label: "Edit",
      items: [
        { label: "Undo", shortcut: "⌘Z", action: undo, disabled: !canUndo },
        { label: "Redo", shortcut: "⇧⌘Z", action: redo, disabled: !canRedo },
        { divider: true },
        { label: "Duplicate light", shortcut: "⌘D", action: duplicateLight },
        { label: "Delete light", shortcut: "Del", action: deleteLight },
        { divider: true },
        { label: "Reset all lights", action: resetScene },
      ],
    },
    {
      label: "Lights",
      items: [
        { label: "Add Card light", action: () => addLight("Card") },
        { label: "Add Form light", action: () => addLight("Form") },
        { label: "Add Core light", action: () => addLight("Core") },
        { label: "Add 360 Dome light", action: () => addLight("360 Dome") },
        { divider: true },
        { label: "Isolate selected", checked: selected.isolate, action: toggleIsolate },
        { label: "Place on product", action: () => selectTool("place") },
      ],
    },
    {
      label: "Render",
      items: [
        { label: "Live render", checked: liveRender, action: toggleLive },
        { label: "Snapshot", action: doSnapshot },
        { label: "Bake EXR", action: doBake },
        { divider: true },
        { label: "Light properties", action: () => setRightTab("props") },
        { label: "Render settings", action: () => setRightTab("render") },
      ],
    },
    {
      label: "Canvas",
      items: [
        { label: "Render view", checked: viewTab === "render", action: () => setViewTab("render") },
        { label: "Camera", checked: viewTab === "camera", action: () => setViewTab("camera") },
        { label: "LUMIX dome", checked: viewTab === "dome", action: () => setViewTab("dome") },
      ],
    },
    {
      label: "View",
      items: [
        { label: "Light list", checked: panels.lights, action: () => togglePanel("lights") },
        { label: "Preset library", checked: panels.presets, action: () => togglePanel("presets") },
        { label: "Light map", checked: panels.map, action: () => togglePanel("map") },
        { label: "Restore layout", action: restoreLayout },
        { divider: true },
        { label: "A/B compare", checked: abCompare, action: toggleAb },
        { label: "False color", checked: falseColor, action: toggleFalseColor },
        { label: "Zone system", checked: zoneSystem, action: toggleZone },
      ],
    },
    {
      label: "Window",
      items: [
        { label: "Focus mode", checked: focusMode, action: () => setFocusMode((v) => !v) },
        { label: "Toggle fullscreen", action: () => void toggleFullscreen() },
        { label: "Restore layout", action: restoreLayout },
      ],
    },
    {
      label: "Help",
      items: [
        { label: "Keyboard shortcuts", shortcut: "?", action: () => setShortcutsOpen(true) },
        { label: "About LUMIX Studio", action: () => flash("LUMIX Studio 3.3.7 · Lighting workspace") },
      ],
    },
  ]

  const renderLabel =
    workspace === "ai3d"
      ? "AI 3D · Depth mesh"
      : workspace === "aivideo"
        ? "AI video · Shot 01"
        : workspace === "composite"
          ? "Composite · Layers"
          : viewTab === "dome"
            ? "Cycles · LUMIX dome"
            : viewTab === "camera"
              ? "Cycles · Live camera"
              : "Cycles · Camera view"

  const showLeftColumn = !focusMode && (panels.lights || panels.presets)
  const showRightColumn = !focusMode

  return (
    <div className="studio-shell relative isolate flex h-dvh min-h-[540px] w-full select-none flex-col overflow-hidden bg-[var(--st-base)] text-[11px] text-[var(--st-text)] antialiased">
      <TitleBar
        fileName="Product scene.blend"
        edited={edited}
        focusMode={focusMode}
        onToggleFocus={() => {
          setFocusMode((v) => !v)
          flash(focusMode ? "Focus mode off" : "Focus mode on — panels hidden")
        }}
        onFullscreen={() => void toggleFullscreen()}
        onResetScene={resetScene}
      />
      <MenuBar menus={menus} workspace={workspace} onWorkspace={changeWorkspace} />
      <Toolbar
        liveRender={liveRender}
        onToggleLive={toggleLive}
        onSnapshot={doSnapshot}
        onBake={doBake}
        onSave={doSave}
        abCompare={abCompare}
        onToggleAb={toggleAb}
        falseColor={falseColor}
        onToggleFalseColor={toggleFalseColor}
        zoneSystem={zoneSystem}
        onToggleZone={toggleZone}
        paintMode={paintMode}
        onPaint={togglePaint}
        onDuplicate={duplicateLight}
        onDelete={deleteLight}
        renderLabel={renderLabel}
      />

      <div className="flex min-h-0 flex-1 gap-1 bg-[var(--st-deep)] p-1">
        <IconRail
          tool={tool}
          onTool={selectTool}
          paintMode={paintMode}
          onBrush={toggleBrush}
          falseColor={falseColor}
          onFalseColor={toggleFalseColor}
          isolate={selected.isolate}
          onToggleIsolate={toggleIsolate}
          onResetLight={resetSelected}
          onAdd={addLight}
        />

        {showLeftColumn ? (
          <div className="hidden w-[292px] flex-none flex-col gap-1 lg:flex">
            {panels.lights ? (
              <LightListPanel
                lights={lights}
                selectedId={selectedIdSafe}
                onSelect={setSelectedId}
                collapsed={!!sections["panel-lights"]}
                onCollapse={() => toggleSection("panel-lights")}
                onClose={() => togglePanel("lights")}
                onToggleVisible={toggleVisible}
                onToggleLock={toggleLock}
                onAdd={() => addLight("Card")}
                onDuplicate={duplicateLight}
                onDelete={deleteLight}
              />
            ) : null}
            {panels.presets ? (
              <PresetLibraryPanel
                tab={leftTab}
                onTab={setLeftTab}
                query={query}
                onQuery={setQuery}
                activePresetId={activePresetId}
                onApply={applyPreset}
                collapsed={!!sections["panel-presets"]}
                onCollapse={() => toggleSection("panel-presets")}
                onClose={() => togglePanel("presets")}
                onSaveSetup={doSave}
              />
            ) : null}
          </div>
        ) : null}

        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-1">
          <Viewport
            workspace={workspace}
            viewTab={viewTab}
            onViewTab={setViewTab}
            look={look}
            selectedId={selectedIdSafe}
            abCompare={abCompare}
            abPos={abPos}
            onAbPos={setAbPos}
            paintMode={paintMode}
            paintMarks={paintMarks}
            onPaintMark={addPaintMark}
            onClearPaint={clearPaint}
            zoom={zoom}
            onZoomCycle={cycleZoom}
            samples={samples}
            target={settings.samples}
            onToggleLayer={toggleLayer}
            className="min-h-[190px]"
          />

          <div className="flex h-[40%] max-h-[340px] min-h-[224px] flex-none flex-col gap-1 lg:hidden">
            <div role="group" aria-label="Studio panels" className="flex flex-none gap-[3px]">
              {MOBILE_PANELS.map((item) => (
                <TextButton
                  key={item.id}
                  active={mobilePanel === item.id}
                  onClick={() => setMobilePanel(item.id)}
                  className="flex-1"
                >
                  {item.label}
                </TextButton>
              ))}
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-1">
              {mobilePanel === "lights" ? (
                <LightListPanel
                  lights={lights}
                  selectedId={selectedIdSafe}
                  onSelect={setSelectedId}
                  collapsed={!!sections["panel-lights"]}
                  onCollapse={() => toggleSection("panel-lights")}
                  onClose={() => setMobilePanel("props")}
                  onToggleVisible={toggleVisible}
                  onToggleLock={toggleLock}
                  onAdd={() => addLight("Card")}
                  onDuplicate={duplicateLight}
                  onDelete={deleteLight}
                  className="flex-1"
                />
              ) : null}
              {mobilePanel === "presets" ? (
                <PresetLibraryPanel
                  tab={leftTab}
                  onTab={setLeftTab}
                  query={query}
                  onQuery={setQuery}
                  activePresetId={activePresetId}
                  onApply={applyPreset}
                  collapsed={!!sections["panel-presets"]}
                  onCollapse={() => toggleSection("panel-presets")}
                  onClose={() => setMobilePanel("props")}
                  onSaveSetup={doSave}
                />
              ) : null}
              {mobilePanel === "map" ? (
                <LightMapPanel
                  lights={lights}
                  selectedId={selectedIdSafe}
                  tool={tool}
                  onSelect={setSelectedId}
                  onEditStart={beginChange}
                  onPatch={patchLight}
                  onBlocked={flash}
                  collapsed={!!sections["panel-map"]}
                  onCollapse={() => toggleSection("panel-map")}
                  onClose={() => setMobilePanel("props")}
                  className="flex-1"
                />
              ) : null}
              {mobilePanel === "props" ? (
                <PropertiesPanel
                  selected={selected}
                  tab={rightTab}
                  onTab={setRightTab}
                  onPatch={patchSelected}
                  onEditStart={beginChange}
                  onResetLight={resetSelected}
                  settings={settings}
                  onSettings={patchSettings}
                  onBake={doBake}
                  sections={sections}
                  onToggleSection={toggleSection}
                />
              ) : null}
            </div>
          </div>
        </main>

        {showRightColumn ? (
          <div className="hidden w-[336px] flex-none flex-col gap-1 lg:flex">
            {panels.map ? (
              <LightMapPanel
                lights={lights}
                selectedId={selectedIdSafe}
                tool={tool}
                onSelect={setSelectedId}
                onEditStart={beginChange}
                onPatch={patchLight}
                onBlocked={flash}
                collapsed={!!sections["panel-map"]}
                onCollapse={() => toggleSection("panel-map")}
                onClose={() => togglePanel("map")}
              />
            ) : null}
            <PropertiesPanel
              selected={selected}
              tab={rightTab}
              onTab={setRightTab}
              onPatch={patchSelected}
              onEditStart={beginChange}
              onResetLight={resetSelected}
              settings={settings}
              onSettings={patchSettings}
              onBake={doBake}
              sections={sections}
              onToggleSection={toggleSection}
            />
          </div>
        ) : null}
      </div>

      <StatusBar tool={tool} liveRender={liveRender} samples={samples} target={settings.samples} message={message} />

      {toast ? (
        <div className="pointer-events-none fixed bottom-[62px] left-1/2 z-[70] -translate-x-1/2">
          <div
            className="st-toast flex items-center gap-[7px] whitespace-nowrap border border-[var(--st-ink)] bg-[#202022] px-[12px] py-[6px] text-[11px] text-[var(--st-text)] shadow-[0_10px_26px_rgba(0,0,0,0.55)]"
            role="status"
            aria-live="polite"
          >
            <span aria-hidden className="h-[6px] w-[6px] flex-none bg-[var(--st-accent)]" />
            {toast.text}
          </div>
        </div>
      ) : null}

      {shortcutsOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-[14px]"
          role="presentation"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setShortcutsOpen(false)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="st-shortcuts-title"
            className="st-pop max-h-full w-full max-w-[660px] select-text overflow-y-auto border border-[var(--st-ink)] bg-[#232325] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="st-panelhead">
              <span id="st-shortcuts-title">Keyboard shortcuts</span>
              <button
                type="button"
                className="st-headbtn"
                aria-label="Close shortcuts"
                onClick={() => setShortcutsOpen(false)}
                autoFocus
              >
                <SvgIcon name="close" size={10} />
              </button>
            </div>
            <div className="grid gap-[16px] p-[12px] sm:grid-cols-3">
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
            <div className="flex items-center justify-between gap-[8px] border-t border-[var(--st-deep)] px-[12px] py-[8px] text-[10.5px] text-[var(--st-faint)]">
              <span className="hidden sm:inline">Shortcuts work when focus is not inside a field.</span>
              <span className="flex items-center gap-[5px]">
                <Kbd>Esc</Kbd> close
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
