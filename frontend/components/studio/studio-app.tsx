"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { MenuBar, TitleBar, Toolbar, WORKSPACES } from "./top-chrome"
import { IconRail } from "./rail"
import { LightListPanel, PresetLibraryPanel } from "./left-panels"
import { Viewport } from "./viewport"
import { LightMapPanel, PropertiesPanel } from "./right-panels"
import { LightPreviewPanel } from "./light-preview"
import { EnvironmentCanvas } from "./env-canvas"
import { SettingsDialog } from "./settings-dialog"
import { StatusBar } from "./status-bar"
import { Kbd, TextButton } from "./primitives"
import { SvgIcon } from "./icons"
import {
  ACCENTS,
  DEFAULT_CAMERA_FRAMING,
  DEFAULT_EDITOR_SETTINGS,
  DEFAULT_LIGHTS,
  DEFAULT_RENDER_SETTINGS,
  FRAMING_GEOMETRY_KEYS,
  FRAMING_PRESETS,
  MOTION_DEFAULTS,
  PRESETS,
  SHORTCUTS,
  applyLightMotion,
  clamp,
  createLight,
  framingKey,
  resetLightToKind,
} from "./data"
import type { StageLook } from "./stage"
import type {
  CameraFraming,
  CollapsedSections,
  CompositeLayers,
  EditorSettings,
  FramingPresetId,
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

const DEFAULT_PANELS: Record<PanelId, boolean> = {
  lights: true,
  presets: true,
  preview: true,
  map: true,
  env: true,
}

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

  const [workspace, setWorkspace] = useState<WorkspaceMode>(DEFAULT_EDITOR_SETTINGS.startupWorkspace)
  const [viewTab, setViewTab] = useState<ViewTab>("render")
  const [rightTab, setRightTab] = useState<RightTab>("main")

  const [liveRender, setLiveRender] = useState(true)
  const [samples, setSamples] = useState(128)
  const [abCompare, setAbCompare] = useState(false)
  const [abPos, setAbPos] = useState(50)
  const [falseColor, setFalseColor] = useState(false)
  const [zoneSystem, setZoneSystem] = useState(false)
  const [zoom, setZoom] = useState(50)
  const [framing, setFraming] = useState<CameraFraming>(DEFAULT_CAMERA_FRAMING)

  const [panels, setPanels] = useState<Record<PanelId, boolean>>(DEFAULT_PANELS)
  const [focusMode, setFocusMode] = useState(false)
  const [sections, setSections] = useState<CollapsedSections>({})
  const [settings, setSettings] = useState<RenderSettings>(DEFAULT_RENDER_SETTINGS)
  const [editor, setEditor] = useState<EditorSettings>(DEFAULT_EDITOR_SETTINGS)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [layers, setLayers] = useState<CompositeLayers>({
    backdrop: true,
    reflections: true,
    label: true,
    grain: true,
  })

  const [animPlaying, setAnimPlaying] = useState(false)
  const [animTime, setAnimTime] = useState(0)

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
      JSON.stringify(settings) !== JSON.stringify(DEFAULT_RENDER_SETTINGS) ||
      framingKey(framing) !== framingKey(DEFAULT_CAMERA_FRAMING),
    [lights, settings, framing],
  )

  const sampleProgress = Math.min(1, samples / Math.max(1, settings.samples))
  const motionLights = useMemo(() => lights.map((l) => applyLightMotion(l, animTime)), [lights, animTime])
  const look: StageLook = useMemo(() => {
    const sceneLights = selected.isolate
      ? motionLights.map((l) => ({ ...l, visible: l.id === selected.id }))
      : motionLights
    return { lights: sceneLights, settings, sampleProgress, falseColor, zoneSystem, layers }
  }, [motionLights, selected.id, selected.isolate, settings, sampleProgress, falseColor, zoneSystem, layers])

  const hasMotion = lights.some((l) => l.motion !== "none")
  const motionSpeed = useMemo(() => {
    const focused = lights.find((l) => l.id === selectedId && l.motion !== "none") ?? lights.find((l) => l.motion !== "none")
    return focused?.motionSpeed ?? 4
  }, [lights, selectedId])

  /* ── live render convergence ───────────────────────────── */
  const sceneKey = useMemo(() => JSON.stringify([lights, settings, framingKey(framing)]), [lights, settings, framing])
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

  /* ── motion playback ───────────────────────────────────── */
  useEffect(() => {
    if (!animPlaying) return
    if (!hasMotion) {
      setAnimPlaying(false)
      return
    }
    const tick = 50
    const timer = window.setInterval(() => {
      setAnimTime((t) => (t + tick / (motionSpeed * 1000)) % 1)
    }, tick)
    return () => window.clearInterval(timer)
  }, [animPlaying, hasMotion, motionSpeed])

  /* ── autosave ──────────────────────────────────────────── */
  useEffect(() => {
    if (!editor.autosave) return
    const timer = window.setInterval(() => flash("Autosaved · Product scene.blend"), editor.autosaveMinutes * 60_000)
    return () => window.clearInterval(timer)
  }, [editor.autosave, editor.autosaveMinutes, flash])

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
      setRightTab("main")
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
    if (editor.confirmDelete && !window.confirm(`Delete ${target.name} from the scene?`)) return
    beginChange()
    const index = lightsRef.current.findIndex((l) => l.id === target.id)
    const remaining = lightsRef.current.filter((l) => l.id !== target.id)
    applyLights(() => remaining)
    const next = remaining[Math.min(Math.max(index, 0), remaining.length - 1)]
    setSelectedId(next.id)
    flash(`Deleted ${target.name}`)
  }, [applyLights, beginChange, editor.confirmDelete, flash, selected])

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

  /* ── camera framing ────────────────────────────────────── */
  const patchFraming = useCallback((patch: Partial<CameraFraming>) => {
    setFraming((prev) => {
      const touchesGeometry = FRAMING_GEOMETRY_KEYS.some((key) => patch[key] !== undefined)
      if (prev.locked && patch.locked !== false && touchesGeometry) return prev
      return { ...prev, ...patch }
    })
  }, [])

  const resetFraming = useCallback(() => {
    if (framing.locked) {
      flash("Camera framing is locked")
      return
    }
    setFraming(DEFAULT_CAMERA_FRAMING)
    flash("Camera framing reset")
  }, [flash, framing.locked])

  const applyFramingPreset = useCallback(
    (id: FramingPresetId) => {
      if (framing.locked) {
        flash("Camera framing is locked")
        return
      }
      const preset = FRAMING_PRESETS.find((p) => p.id === id)
      if (!preset) return
      setFraming((prev) => ({ ...prev, ...preset.framing }))
      flash(`${preset.label} framing · ${preset.framing.lens} mm at ${preset.framing.distance} cm`)
    },
    [flash, framing.locked],
  )

  const resetScene = useCallback(() => {
    beginChange()
    applyLights(() => DEFAULT_LIGHTS.map((l) => ({ ...l })))
    setSelectedId("key")
    setSettings(DEFAULT_RENDER_SETTINGS)
    setFraming(DEFAULT_CAMERA_FRAMING)
    setLayers({ backdrop: true, reflections: true, label: true, grain: true })
    setPaintMarks([])
    setPaintMode(null)
    setAbCompare(false)
    setFalseColor(false)
    setZoneSystem(false)
    setAnimPlaying(false)
    setAnimTime(0)
    setActivePresetId("soft-window")
    setLeftTab("lights")
    setQuery("")
    setRightTab("main")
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

  const handleDropPreset = useCallback(
    (presetId: string, lightId: string | null, x: number, y: number) => {
      const preset = PRESETS.find((p) => p.id === presetId)
      if (!preset) return
      const targetId = lightId ?? selectedIdSafe
      const targetBefore = lightsRef.current.find((l) => l.id === targetId)
      if (targetBefore?.locked) {
        flash(`${targetBefore.name} is locked — unlock it to change its texture`)
        return
      }
      beginChange()
      applyLights((prev) =>
        prev.map((l) =>
          l.id === targetId
            ? {
                ...l,
                ...(preset.patch ?? {}),
                ...(preset.shape ? { shape: preset.shape } : {}),
                ...(lightId ? {} : { mapX: clamp(x, 0.04, 0.96), mapY: clamp(y, 0.06, 0.94) }),
              }
            : l,
        ),
      )
      if (!lightId) setSelectedId(targetId)
      setActivePresetId(preset.id)
      flash(`Applied ${preset.name} to ${targetBefore?.name ?? "light"}`)
    },
    [applyLights, beginChange, flash, selectedIdSafe],
  )

  const toggleIsolate = useCallback(() => {
    beginChange()
    patchSelected({ isolate: !selected.isolate })
  }, [beginChange, patchSelected, selected.isolate])

  /* ── motion controls ───────────────────────────────────── */
  const toggleAnimPlayback = useCallback(() => {
    if (!lightsRef.current.some((l) => l.motion !== "none")) {
      flash("Turn on Animate light in the Animation tab first")
      return
    }
    setAnimPlaying((v) => !v)
  }, [flash])

  const resetMotion = useCallback(() => {
    beginChange()
    patchSelected({ ...MOTION_DEFAULTS })
    flash("Motion reset")
  }, [beginChange, flash, patchSelected])

  const bakeMotion = useCallback(() => {
    const loop = selected.motion === "none" ? "static" : selected.motion
    flash(`Baked ${selected.motionSpeed.toFixed(1)} s ${loop} loop · Product scene_0142.mp4`)
  }, [flash, selected.motion, selected.motionSpeed])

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
    setPanels(DEFAULT_PANELS)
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

  const patchEditor = useCallback((patch: Partial<EditorSettings>) => {
    setEditor((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetEditor = useCallback(() => {
    setEditor(DEFAULT_EDITOR_SETTINGS)
    flash("Preferences restored to defaults")
  }, [flash])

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
      if (settingsOpen) return
      const target = event.target as HTMLElement | null
      const typing =
        !!target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)
      const mod = event.metaKey || event.ctrlKey

      if (mod && event.key === ",") {
        event.preventDefault()
        setSettingsOpen(true)
        return
      }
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
      if (event.key === " ") {
        if (target?.closest("button, [role='button'], [role='slider'], a, select, input, textarea")) return
        event.preventDefault()
        toggleAnimPlayback()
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
        case "e":
          togglePanel("env")
          break
        case "l":
          togglePanel("preview")
          break
        default:
          break
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [
    shortcutsOpen,
    settingsOpen,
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
    toggleAnimPlayback,
    togglePanel,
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
        { label: "Save light as preset…", action: doSave },
        { divider: true },
        { label: "Snapshot", action: doSnapshot },
        { label: "Bake EXR", action: doBake },
        { label: "Bake animation", action: bakeMotion },
        { divider: true },
        { label: "Preferences…", shortcut: "⌘,", action: () => setSettingsOpen(true) },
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
        { label: "Preferences…", shortcut: "⌘,", action: () => setSettingsOpen(true) },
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
        { label: "Reset selected light", action: resetSelected },
      ],
    },
    {
      label: "Render",
      items: [
        { label: "Live render", checked: liveRender, action: toggleLive },
        { label: "Play / pause motion", shortcut: "Space", action: toggleAnimPlayback, disabled: !hasMotion },
        { label: "Snapshot", action: doSnapshot },
        { label: "Bake EXR", action: doBake },
        { divider: true },
        { label: "Light properties", action: () => setRightTab("main") },
        { label: "Gradient", action: () => setRightTab("gradient") },
        { label: "Animation", action: () => setRightTab("animation") },
        { label: "Render settings", action: () => setRightTab("render") },
      ],
    },
    {
      label: "Canvas",
      items: [
        { label: "Render view", checked: viewTab === "render", action: () => setViewTab("render") },
        { label: "Camera", checked: viewTab === "camera", action: () => setViewTab("camera") },
        { label: "LUMIX dome", checked: viewTab === "dome", action: () => setViewTab("dome") },
        { divider: true },
        { label: "A/B compare", checked: abCompare, action: toggleAb },
        { label: "False color", checked: falseColor, action: toggleFalseColor },
        { label: "Zone system", checked: zoneSystem, action: toggleZone },
        { divider: true },
        { label: "Frame guides", checked: framing.guides, action: () => patchFraming({ guides: !framing.guides }) },
        { label: "Lock camera framing", checked: framing.locked, action: () => patchFraming({ locked: !framing.locked }) },
        { label: "Reset camera framing", action: resetFraming, disabled: framing.locked },
      ],
    },
    {
      label: "View",
      items: [
        { label: "Light list", checked: panels.lights, action: () => togglePanel("lights") },
        { label: "Preset library", checked: panels.presets, action: () => togglePanel("presets") },
        { label: "Light preview", checked: panels.preview, action: () => togglePanel("preview") },
        { label: "Light map", checked: panels.map, action: () => togglePanel("map") },
        { label: "Environment 360", checked: panels.env, action: () => togglePanel("env") },
        { divider: true },
        { label: "Restore layout", action: restoreLayout },
        { label: "Grid overlay", checked: editor.gridOverlay, action: () => patchEditor({ gridOverlay: !editor.gridOverlay }) },
        { label: "Snap to grid", checked: editor.snapToGrid, action: () => patchEditor({ snapToGrid: !editor.snapToGrid }) },
      ],
    },
    {
      label: "Window",
      items: [
        { label: "Focus mode", checked: focusMode, action: () => setFocusMode((v) => !v) },
        { label: "Toggle fullscreen", action: () => void toggleFullscreen() },
        { label: "Restore layout", action: restoreLayout },
        { divider: true },
        { label: "Preferences…", shortcut: "⌘,", action: () => setSettingsOpen(true) },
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

  const accent = ACCENTS.find((a) => a.id === editor.accent) ?? ACCENTS[0]
  const shellStyle = {
    "--st-accent": accent.color,
    "--st-accent-deep": accent.deep,
    "--st-accent-ink": accent.ink,
    "--st-accent-row": accent.row,
    "--st-accent-soft": accent.soft,
  } as CSSProperties

  const commonPropsPanel = {
    selected,
    tab: rightTab,
    onTab: setRightTab,
    onPatch: patchSelected,
    onEditStart: beginChange,
    onResetLight: resetSelected,
    settings,
    onSettings: patchSettings,
    onBake: doBake,
    sections,
    onToggleSection: toggleSection,
    animPlaying,
    animTime,
    onToggleAnim: toggleAnimPlayback,
    onResetMotion: resetMotion,
    onBakeMotion: bakeMotion,
  }

  return (
    <div
      className="studio-shell relative isolate flex h-dvh min-h-[540px] w-full select-none flex-col overflow-hidden bg-[var(--st-base)] text-[11px] text-[var(--st-text)] antialiased"
      data-density={editor.density}
      style={shellStyle}
    >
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
        onSettings={() => setSettingsOpen(true)}
      />
      <MenuBar menus={menus} workspace={workspace} onWorkspace={changeWorkspace} />
      <Toolbar
        liveRender={liveRender}
        onToggleLive={toggleLive}
        onSnapshot={doSnapshot}
        onBake={doBake}
        onSave={doSave}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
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
        envOpen={panels.env}
        onToggleEnv={() => togglePanel("env")}
        onSettings={() => setSettingsOpen(true)}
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
                onAdd={addLight}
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
            framing={framing}
            onFraming={patchFraming}
            onResetFraming={resetFraming}
            onFramingPreset={applyFramingPreset}
            onToggleLayer={toggleLayer}
            className="min-h-[190px]"
          />

          {panels.env ? (
            <EnvironmentCanvas
              className="hidden lg:flex"
              lights={lights}
              selectedId={selectedIdSafe}
              collapsed={!!sections["panel-env"]}
              onCollapse={() => toggleSection("panel-env")}
              onClose={() => togglePanel("env")}
              onSelect={setSelectedId}
              onEditStart={beginChange}
              onPatch={patchLight}
              onBlocked={flash}
              onDropPreset={handleDropPreset}
              snap={editor.snapToGrid}
              showGrid={editor.gridOverlay}
              precisionDrag={editor.precisionDrag}
              showHints={editor.showHints}
            />
          ) : null}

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
                  onAdd={addLight}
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
                  snap={editor.snapToGrid}
                  showGrid={editor.gridOverlay}
                  className="flex-1"
                />
              ) : null}
              {mobilePanel === "props" ? <PropertiesPanel {...commonPropsPanel} /> : null}
            </div>
          </div>
        </main>

        {showRightColumn ? (
          <div className="hidden w-[336px] flex-none flex-col gap-1 lg:flex">
            {panels.preview ? (
              <LightPreviewPanel
                selected={selected}
                collapsed={!!sections["panel-preview"]}
                onCollapse={() => toggleSection("panel-preview")}
                onClose={() => togglePanel("preview")}
              />
            ) : null}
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
                snap={editor.snapToGrid}
                showGrid={editor.gridOverlay}
              />
            ) : null}
            <PropertiesPanel {...commonPropsPanel} />
          </div>
        ) : null}
      </div>

      <StatusBar
        tool={tool}
        liveRender={liveRender}
        samples={samples}
        target={settings.samples}
        message={message}
        viewTransform={editor.viewTransform}
        showStats={editor.showStats}
        snap={editor.snapToGrid}
        autosaveMinutes={editor.autosaveMinutes}
      />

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

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={editor}
        onChange={patchEditor}
        onReset={resetEditor}
        renderSettings={settings}
        onRenderChange={patchSettings}
        onNotify={flash}
      />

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
