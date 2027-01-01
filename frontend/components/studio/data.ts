import type {
  AccentId,
  CameraFraming,
  EditorSettings,
  FramingPresetId,
  GradientType,
  LeftTab,
  Light,
  LightKind,
  LightShape,
  MotionPath,
  NumKey,
  Preset,
  RangeDef,
  RenderSettings,
  ToneMap,
  ViewTransform,
} from "./types"

/* ── color helpers ────────────────────────────────────────── */

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
export const clamp01 = (v: number) => clamp(v, 0, 1)
export const round2 = (v: number) => Math.round(v * 100) / 100

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim()
  if (h.length === 3) h = h.split("").map((c) => c + c).join("")
  const n = parseInt(h.slice(0, 6), 16)
  if (Number.isNaN(n)) return [255, 255, 255]
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0")

export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${clamp01(alpha).toFixed(3)})`
}

export function mixHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a)
  const [r2, g2, b2] = hexToRgb(b)
  const k = clamp01(t)
  return `#${toHex(r1 + (r2 - r1) * k)}${toHex(g1 + (g2 - g1) * k)}${toHex(b1 + (b2 - b1) * k)}`
}

const KELVIN_STOPS: [number, string][] = [
  [2000, "#ff6a2a"],
  [3200, "#ffb267"],
  [4800, "#ffd9ad"],
  [5600, "#fff3e4"],
  [7000, "#dfe9ff"],
  [9000, "#aec4ff"],
  [10000, "#94b0ff"],
]

export function kelvinColor(kelvin: number): string {
  const k = clamp(kelvin, 2000, 10000)
  for (let i = 1; i < KELVIN_STOPS.length; i++) {
    const [k1, c1] = KELVIN_STOPS[i - 1]
    const [k2, c2] = KELVIN_STOPS[i]
    if (k <= k2) return mixHex(c1, c2, (k - k1) / (k2 - k1))
  }
  return KELVIN_STOPS[KELVIN_STOPS.length - 1][1]
}

/** Effective light color: the painted tint pulled toward the Kelvin temperature. */
export const lightTint = (light: Light) => mixHex(light.color, kelvinColor(light.kelvin), 0.55)

export const LIGHT_PALETTE = [
  { color: "#fff1dc", name: "Warm white" },
  { color: "#ffffff", name: "Pure white" },
  { color: "#ffe2b8", name: "Amber" },
  { color: "#ffc9a3", name: "Peach" },
  { color: "#cfdcff", name: "Ice" },
  { color: "#b9d0ff", name: "Sky" },
  { color: "#a6c8ff", name: "Cool blue" },
  { color: "#e6e9f5", name: "Soft grey" },
  { color: "#ffd7e6", name: "Rose" },
  { color: "#d9ffe9", name: "Mint" },
]

/* ── property ranges ──────────────────────────────────────── */

export const RANGES: Record<NumKey, RangeDef> = {
  power: { label: "Power", min: 0, max: 500, step: 5, decimals: 0, unit: " W", defaultValue: 250 },
  kelvin: { label: "Kelvin", min: 2000, max: 10000, step: 100, decimals: 0, track: "kelvin", defaultValue: 5600 },
  size: { label: "Size", min: 0.1, max: 4, step: 0.01, decimals: 2, unit: " m", defaultValue: 1.2 },
  distance: { label: "Distance", min: 0.5, max: 6, step: 0.01, decimals: 2, unit: " m", defaultValue: 2.17 },
  featherX: { label: "Feather X", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.2 },
  featherY: { label: "Feather Y", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.2 },
  radial: { label: "Radial falloff", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.35 },
  gradient: { label: "Gradient", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0 },
  gradientAngle: { label: "Angle", min: -180, max: 180, step: 1, decimals: 0, unit: "°", defaultValue: 0 },
  gradientOpacity: { label: "Opacity", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.85 },
  offsetX: { label: "Offset X", min: -1, max: 1, step: 0.01, decimals: 2, defaultValue: 0 },
  offsetY: { label: "Offset Y", min: -1, max: 1, step: 0.01, decimals: 2, defaultValue: 0 },
  scaleX: { label: "Scale X", min: 0.1, max: 3.1, step: 0.01, decimals: 2, defaultValue: 1 },
  scaleY: { label: "Scale Y", min: 0.1, max: 3.1, step: 0.01, decimals: 2, defaultValue: 1 },
  white: { label: "White level", min: 0, max: 2, step: 0.01, decimals: 2, defaultValue: 1 },
  black: { label: "Black level", min: 0, max: 0.5, step: 0.01, decimals: 2, defaultValue: 0 },
  edge: { label: "Edge tint", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.1 },
  hotspot: { label: "Hotspot", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.25 },
  hueShift: { label: "Hue shift", min: -180, max: 180, step: 1, decimals: 0, unit: "°", defaultValue: 0 },
  saturation: { label: "Saturation", min: 0, max: 2, step: 0.01, decimals: 2, defaultValue: 1 },
}

export const PROP_SECTIONS: { id: "light" | "shaping" | "colour" | "levels"; title: string; keys: NumKey[] }[] = [
  { id: "light", title: "Light", keys: ["power", "kelvin", "size", "distance"] },
  {
    id: "shaping",
    title: "Shaping",
    keys: ["featherX", "featherY", "radial", "gradient", "offsetX", "offsetY", "scaleX", "scaleY"],
  },
  { id: "colour", title: "Colour", keys: ["hueShift", "saturation", "edge", "hotspot"] },
  { id: "levels", title: "Levels", keys: ["white", "black"] },
]

export const GRADIENT_TYPES: GradientType[] = ["Linear", "Radial", "Angular"]
export const MOTION_PATHS: { value: MotionPath; label: string }[] = [
  { value: "orbit", label: "Orbit" },
  { value: "sway", label: "Sway" },
  { value: "pulse", label: "Pulse" },
]
export const GRADIENT_DEFAULTS = {
  gradTop: "#ffffff",
  gradBottom: "#2e2e2e",
  gradType: "Linear" as GradientType,
}
export const MOTION_DEFAULTS = {
  motion: "none" as MotionPath,
  motionAmount: 0.3,
  motionSpeed: 4,
}

export const MOTION_RANGES: Record<"motionAmount" | "motionSpeed", RangeDef> = {
  motionAmount: { label: "Amount", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.3 },
  motionSpeed: { label: "Duration", min: 0.5, max: 10, step: 0.1, decimals: 1, unit: " s", defaultValue: 4 },
}

/** Evaluates a light's motion path at a normalized time (0..1). */
export function applyLightMotion(light: Light, t: number): Light {
  if (light.motion === "none" || light.motionAmount <= 0) return light
  const a = light.motionAmount
  const wave = Math.sin(t * Math.PI * 2)
  const lift = Math.cos(t * Math.PI * 2)
  switch (light.motion) {
    case "orbit":
      return {
        ...light,
        mapX: clamp(light.mapX + lift * 0.2 * a, 0.04, 0.96),
        mapY: clamp(light.mapY + wave * 0.16 * a, 0.06, 0.94),
      }
    case "sway":
      return { ...light, mapX: clamp(light.mapX + wave * 0.26 * a, 0.04, 0.96) }
    case "pulse":
      return { ...light, power: clamp(light.power * (1 + wave * 0.55 * a), 0, 500) }
    default:
      return light
  }
}

export const formatValue = (value: number, def: RangeDef) =>
  `${value.toFixed(def.decimals)}${def.unit ?? ""}`

/** Map a value onto the 0..1 slider track, keeping a minimum sliver so the knob stays visible. */
export const sliderRatio = (value: number, def: RangeDef) => {
  const ratio = clamp01((value - def.min) / (def.max - def.min))
  return def.track === "kelvin" ? ratio : Math.max(0.02, ratio)
}

export const quantizeValue = (ratio: number, def: RangeDef) => {
  const raw = def.min + clamp01(ratio) * (def.max - def.min)
  const stepped = Math.round(raw / def.step) * def.step
  return clamp(Number(stepped.toFixed(4)), def.min, def.max)
}

/* ── light defaults ───────────────────────────────────────── */

export const LIGHT_KINDS: LightKind[] = ["Card", "Form", "Core", "360 Dome"]
export const LIGHT_SHAPES: LightShape[] = ["Plane", "Strip", "Rect", "Disc", "Dome"]

type KindDefaults = {
  shape: LightShape
  color: string
  name: string
  map: [number, number, number, number]
  nums: Record<NumKey, number>
}

const baseNums: Record<NumKey, number> = {
  power: 250,
  kelvin: 5600,
  size: 1.2,
  distance: 2.17,
  featherX: 0.2,
  featherY: 0.2,
  radial: 0.35,
  gradient: 0,
  gradientAngle: 0,
  gradientOpacity: 0.85,
  offsetX: 0,
  offsetY: 0,
  scaleX: 1,
  scaleY: 1,
  white: 1,
  black: 0,
  edge: 0.1,
  hotspot: 0.25,
  hueShift: 0,
  saturation: 1,
}

export const KIND_DEFAULTS: Record<LightKind, KindDefaults> = {
  Card: {
    shape: "Plane",
    color: "#fff1dc",
    name: "Key softbox",
    map: [0.28, 0.34, 0.21, 0.29],
    nums: { ...baseNums },
  },
  Form: {
    shape: "Strip",
    color: "#cfdcff",
    name: "Rim strip",
    map: [0.87, 0.44, 0.032, 0.57],
    nums: {
      ...baseNums,
      power: 180,
      kelvin: 7000,
      size: 0.7,
      distance: 1.8,
      featherX: 0.08,
      featherY: 0.12,
      radial: 0.1,
      gradient: 0.1,
      offsetX: 0.35,
      scaleX: 0.6,
      scaleY: 1.25,
      white: 1.2,
      edge: 0.45,
      hotspot: 0.55,
    },
  },
  Core: {
    shape: "Disc",
    color: "#ffe4c6",
    name: "Table fill",
    map: [0.52, 0.9, 0.2, 0.2],
    nums: {
      ...baseNums,
      power: 90,
      kelvin: 4200,
      size: 2.4,
      distance: 1.35,
      featherX: 0.45,
      featherY: 0.45,
      radial: 0.6,
      gradient: 0.35,
      offsetY: 0.25,
      scaleX: 1.2,
      white: 0.8,
      black: 0.15,
      edge: 0.05,
      hotspot: 0.1,
    },
  },
  "360 Dome": {
    shape: "Dome",
    color: "#eef2ff",
    name: "Dome top",
    map: [0.53, 0.11, 0.17, 0.12],
    nums: {
      ...baseNums,
      power: 120,
      kelvin: 6000,
      size: 4,
      distance: 4.5,
      featherX: 0.5,
      featherY: 0.5,
      radial: 0.5,
      gradient: 0.5,
      offsetY: -0.3,
      scaleX: 1.4,
      white: 1,
      black: 0.05,
      edge: 0.2,
      hotspot: 0.05,
    },
  },
}

function assembleLight(id: string, kind: LightKind, name: string, overrides?: Partial<Light>): Light {
  const d = KIND_DEFAULTS[kind]
  return {
    id,
    kind,
    name,
    shape: d.shape,
    color: d.color,
    visible: true,
    locked: false,
    isolate: false,
    cameraVisible: kind === "Card",
    mapX: d.map[0],
    mapY: d.map[1],
    mapW: d.map[2],
    mapH: d.map[3],
    ...GRADIENT_DEFAULTS,
    ...MOTION_DEFAULTS,
    ...d.nums,
    ...overrides,
  }
}

export const DEFAULT_LIGHTS: Light[] = [
  assembleLight("key", "Card", "Key softbox"),
  assembleLight("rim", "Form", "Rim strip"),
  assembleLight("fill", "Core", "Table fill"),
  assembleLight("dome", "360 Dome", "Dome top"),
]

let lightSeq = 0

export function createLight(kind: LightKind, existing: Light[]): Light {
  lightSeq += 1
  const d = KIND_DEFAULTS[kind]
  const baseName = kind === "360 Dome" ? "Dome light" : kind === "Card" ? "Card light" : kind === "Form" ? "Strip light" : "Core light"
  const names = new Set(existing.map((l) => l.name))
  let name = baseName
  for (let n = 2; names.has(name); n++) name = `${baseName} ${n}`
  const siblings = existing.filter((l) => l.kind === kind).length
  const spread = siblings * 0.09 * (siblings % 2 === 0 ? -1 : 1)
  const light = assembleLight(`light-${Date.now().toString(36)}-${lightSeq}`, kind, name)
  light.mapX = clamp(d.map[0] + spread, 0.08, 0.92)
  light.mapY = clamp(d.map[1] + spread * 0.4, 0.08, 0.92)
  return light
}

export function resetLightToKind(light: Light): Light {
  const d = KIND_DEFAULTS[light.kind]
  return {
    ...light,
    shape: d.shape,
    color: d.color,
    cameraVisible: light.kind === "Card",
    mapW: d.map[2],
    mapH: d.map[3],
    ...GRADIENT_DEFAULTS,
    ...MOTION_DEFAULTS,
    ...d.nums,
  }
}

/* ── preset library ───────────────────────────────────────── */

const baseSwatch = { swatchSize: [46, 42] as [number, number] }

function gelPreset(name: string, color: string, kelvin: number, ext = "EXR"): Preset {
  return {
    id: `gel-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name,
    group: "colours",
    ext,
    swatch: `radial-gradient(circle at 50% 42%, #ffffff 0 12%, ${color} 58%, #050505 118%)`,
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Disc",
    patch: { color, kelvin, white: 1.05, hotspot: 0.2, saturation: 1.1 },
    tags: ["Gel"],
  }
}

const EXTRA_PRESETS: Preset[] = [
  /* Patterns — gobos & cutters */
  {
    id: "pat-window",
    name: "Window grid",
    group: "patterns",
    ext: "EXR",
    swatch:
      "repeating-linear-gradient(90deg, #f5f5f5 0 5px, transparent 5px 15px), repeating-linear-gradient(0deg, #f5f5f5 0 5px, transparent 5px 15px), #050505",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.1, gradient: 0.15, hotspot: 0.35, edge: 0.3 },
    tags: ["Window", "Gobo"],
  },
  {
    id: "pat-venetian",
    name: "Venetian",
    group: "patterns",
    ext: "EXR",
    swatch: "repeating-linear-gradient(0deg, #ededed 0 3px, #0a0a0a 3px 8px)",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.1, gradient: 0.2, hotspot: 0.35, edge: 0.3 },
    tags: ["Window", "Gobo"],
  },
  {
    id: "pat-dapple",
    name: "Dapple",
    group: "patterns",
    ext: "EXR",
    swatch:
      "radial-gradient(circle at 28% 32%, #ffffff 0 12%, transparent 15%), radial-gradient(circle at 68% 64%, #eaeaea 0 10%, transparent 13%), radial-gradient(circle at 48% 20%, #cfcfcf 0 6%, transparent 9%), #060606",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.14, featherY: 0.14, radial: 0.15, gradient: 0.1, hotspot: 0.3, edge: 0.25 },
    tags: ["Foliage", "Gobo"],
  },
  {
    id: "pat-mesh",
    name: "Mesh",
    group: "patterns",
    ext: "EXR",
    swatch:
      "repeating-linear-gradient(45deg, #e8e8e8 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(-45deg, #e8e8e8 0 1.5px, transparent 1.5px 6px), #050505",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.08, gradient: 0.15, hotspot: 0.4, edge: 0.2 },
    tags: ["Grid", "Gobo"],
  },
  {
    id: "pat-checker",
    name: "Checker",
    group: "patterns",
    ext: "EXR",
    swatch: "repeating-conic-gradient(#f0f0f0 0 25%, #0b0b0b 0 50%) 0 0 / 17px 17px",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.06, featherY: 0.06, radial: 0.08, gradient: 0.15, hotspot: 0.4, edge: 0.25 },
    tags: ["Graphic", "Gobo"],
  },
  {
    id: "pat-diagonal",
    name: "Diagonal slats",
    group: "patterns",
    ext: "EXR",
    swatch: "repeating-linear-gradient(125deg, #efefef 0 5px, #070707 5px 14px)",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.1, gradient: 0.2, hotspot: 0.35, edge: 0.3 },
    tags: ["Window", "Gobo"],
  },
  {
    id: "pat-reticle",
    name: "Reticle",
    group: "patterns",
    ext: "EXR",
    swatch:
      "linear-gradient(90deg, transparent 46%, #fff 46% 54%, transparent 54%), linear-gradient(0deg, transparent 46%, #fff 46% 54%, transparent 54%), radial-gradient(circle, transparent 0 34%, #e6e6e6 35% 38%, transparent 40%), #050505",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.2, gradient: 0.1, hotspot: 0.4, edge: 0.3 },
    tags: ["Graphic", "Gobo"],
  },
  {
    id: "pat-bars",
    name: "Bars",
    group: "patterns",
    ext: "EXR",
    swatch:
      "linear-gradient(90deg, #f4f4f4 0 12%, #000 12% 22%, #f4f4f4 22% 34%, #000 34% 44%, #f4f4f4 44% 56%, #000 56% 66%, #f4f4f4 66% 78%, #000 78% 88%, #f4f4f4 88%)",
    swatchSize: [46, 46],
    shape: "Strip",
    patch: { featherX: 0.06, featherY: 0.1, radial: 0.06, gradient: 0.1, hotspot: 0.4, edge: 0.3 },
    tags: ["Graphic", "Gobo"],
  },
  {
    id: "pat-foliage",
    name: "Foliage",
    group: "patterns",
    ext: "EXR",
    swatch:
      "radial-gradient(ellipse 30% 16% at 30% 30%, #fff 0 60%, transparent 70%), radial-gradient(ellipse 26% 12% at 68% 40%, #e2e2e2 0 60%, transparent 72%), radial-gradient(ellipse 34% 18% at 50% 72%, #cfcfcf 0 55%, transparent 70%), #040404",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.16, featherY: 0.16, radial: 0.15, gradient: 0.1, hotspot: 0.25, edge: 0.2 },
    tags: ["Foliage", "Gobo"],
  },
  {
    id: "pat-trellis",
    name: "Trellis",
    group: "patterns",
    ext: "EXR",
    swatch:
      "repeating-linear-gradient(60deg, #e5e5e5 0 3px, transparent 3px 14px), repeating-linear-gradient(-60deg, #e5e5e5 0 3px, transparent 3px 14px), #060606",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.06, featherY: 0.06, radial: 0.1, gradient: 0.15, hotspot: 0.4, edge: 0.25 },
    tags: ["Grid", "Gobo"],
  },
  {
    id: "pat-slats",
    name: "Deep slats",
    group: "patterns",
    ext: "EXR",
    swatch: "repeating-linear-gradient(100deg, #f0f0f0 0 8px, #090909 8px 20px)",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.1, gradient: 0.25, hotspot: 0.35, edge: 0.35 },
    tags: ["Window", "Gobo"],
  },
  {
    id: "pat-rings",
    name: "Gobo rings",
    group: "patterns",
    ext: "EXR",
    swatch:
      "radial-gradient(circle, transparent 0 30%, #f4f4f4 31% 36%, transparent 37%), radial-gradient(circle, transparent 0 50%, #cfcfcf 51% 53%, transparent 54%), #050505",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.25, gradient: 0.1, hotspot: 0.3, edge: 0.35 },
    tags: ["Graphic", "Gobo"],
  },

  /* Colour — gels */
  gelPreset("Tungsten 3200K", "#ffb267", 3200),
  gelPreset("Daylight 5600K", "#fff3e4", 5600),
  gelPreset("Ice 8000K", "#aec4ff", 8000),
  gelPreset("Moonlight", "#cfdcff", 9000),
  gelPreset("Golden hour", "#ffc27a", 3400),
  gelPreset("Cobalt gel", "#5a78ff", 6500),
  gelPreset("Cyan gel", "#46d5e6", 6500),
  gelPreset("Crimson gel", "#ff4a5e", 5000),
  gelPreset("Rose gel", "#ff7fae", 5000),
  gelPreset("Amber gel", "#ff9e2c", 4000),
  gelPreset("Emerald gel", "#35d68a", 6000),
  gelPreset("Magenta gel", "#ff3fd0", 6000),

  /* Backdrops — environments */
  {
    id: "bg-sweep",
    name: "Studio sweep",
    group: "backdrops",
    ext: "HDR",
    swatch: "linear-gradient(180deg, #fbfbfb 0%, #d7d7d7 42%, #4a4a4a 72%, #0a0a0a 100%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: {
      gradient: 0.7,
      radial: 0.25,
      featherX: 0.5,
      featherY: 0.5,
      gradTop: "#ffffff",
      gradBottom: "#202020",
      gradientOpacity: 0.9,
    },
    tags: ["Studio"],
  },
  {
    id: "bg-cyclorama",
    name: "Cyclorama",
    group: "backdrops",
    ext: "HDR",
    swatch: "radial-gradient(ellipse at 50% 105%, #f5f5f5 0%, #9c9c9c 44%, #111 88%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: { gradient: 0.45, radial: 0.45, featherX: 0.5, featherY: 0.5, hotspot: 0.1 },
    tags: ["Studio"],
  },
  {
    id: "bg-sunset",
    name: "Sunset",
    group: "backdrops",
    ext: "HDR",
    swatch: "linear-gradient(180deg, #ffd6a3 0%, #ff9a63 32%, #b04a7c 66%, #1a0f3a 100%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: {
      gradient: 0.8,
      radial: 0.2,
      featherX: 0.5,
      featherY: 0.5,
      gradTop: "#ffd6a3",
      gradBottom: "#1a0f3a",
      gradientOpacity: 0.95,
      color: "#ffc79a",
      saturation: 1.15,
    },
    tags: ["Outdoor"],
  },
  {
    id: "bg-horizon",
    name: "Horizon",
    group: "backdrops",
    ext: "HDR",
    swatch: "linear-gradient(180deg, #7b93b8 0%, #dfc6a0 48%, #2a2118 52%, #050505 100%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: { gradient: 0.6, radial: 0.2, featherX: 0.45, featherY: 0.45, gradTop: "#7b93b8", gradBottom: "#050505", gradientOpacity: 0.9 },
    tags: ["Outdoor"],
  },
  {
    id: "bg-concrete",
    name: "Concrete wall",
    group: "backdrops",
    ext: "HDR",
    swatch: "repeating-linear-gradient(0deg, #9a9a9a 0 15px, #858585 15px 17px), linear-gradient(180deg, #b5b5b5, #1c1c1c)",
    swatchSize: [46, 42],
    shape: "Rect",
    patch: { gradient: 0.35, radial: 0.15, featherX: 0.3, featherY: 0.3, hotspot: 0.15 },
    tags: ["Architecture"],
  },
  {
    id: "bg-night",
    name: "Night sky",
    group: "backdrops",
    ext: "HDR",
    swatch: "radial-gradient(ellipse at 50% 110%, #33477a 0%, #121a33 45%, #03040a 100%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: { gradient: 0.55, radial: 0.3, featherX: 0.5, featherY: 0.5, color: "#cfdcff", kelvin: 8000 },
    tags: ["Outdoor"],
  },
  {
    id: "bg-warehouse",
    name: "Warehouse",
    group: "backdrops",
    ext: "HDR",
    swatch: "radial-gradient(ellipse at 50% 64%, #6d6d6d 0%, #1e1e1e 42%, #050505 80%), linear-gradient(180deg, #2b2b2b, #070707)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: { gradient: 0.4, radial: 0.3, featherX: 0.45, featherY: 0.45, edge: 0.35 },
    tags: ["Architecture"],
  },
  {
    id: "bg-portrait",
    name: "Portrait vignette",
    group: "backdrops",
    ext: "HDR",
    swatch: "radial-gradient(ellipse at 50% 46%, #6b5a4a 0%, #2a211a 46%, #070505 82%)",
    swatchSize: [46, 42],
    shape: "Dome",
    patch: { gradient: 0.5, radial: 0.55, featherX: 0.5, featherY: 0.5, color: "#ffd9b8", kelvin: 4200 },
    tags: ["Studio"],
  },

  /* Effects */
  {
    id: "fx-streak",
    name: "Anamorphic streak",
    group: "effects",
    ext: "HDR",
    swatch:
      "linear-gradient(90deg, transparent 0 32%, #fff 47% 53%, transparent 68%), radial-gradient(circle at 50% 50%, #fff 0 7%, #ffd9a0 15%, transparent 36%)",
    swatchSize: [48, 30],
    shape: "Strip",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, gradient: 0.05, hotspot: 0.75, edge: 0.4, scaleX: 1.4, scaleY: 0.35 },
    tags: ["Flare"],
  },
  {
    id: "fx-prism",
    name: "Prism",
    group: "effects",
    ext: "HDR",
    swatch: "conic-gradient(from 210deg, #ff4d6d, #ffbd4a, #7cf07c, #4ad4ff, #6a5bff, #ff4dd8, #ff4d6d)",
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.4, gradient: 0.1, hotspot: 0.25, edge: 0.4, saturation: 1.4 },
    tags: ["Flare"],
  },
  {
    id: "fx-bokeh",
    name: "Bokeh",
    group: "effects",
    ext: "HDR",
    swatch:
      "radial-gradient(circle at 24% 30%, #fff 0 9%, transparent 12%), radial-gradient(circle at 62% 24%, #ffd9a0 0 7%, transparent 10%), radial-gradient(circle at 78% 68%, #bfe0ff 0 10%, transparent 13%), radial-gradient(circle at 38% 74%, #fff 0 6%, transparent 9%), #040404",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.18, featherY: 0.18, radial: 0.2, gradient: 0.1, hotspot: 0.3, edge: 0.25 },
    tags: ["Particles"],
  },
  {
    id: "fx-sparks",
    name: "Sparks",
    group: "effects",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 1.6px, transparent 2.4px) 0 0 / 9px 9px, #030303",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.04, featherY: 0.04, radial: 0.05, gradient: 0.1, hotspot: 0.6, edge: 0.2 },
    tags: ["Particles"],
  },
  {
    id: "fx-ripple",
    name: "Ripple",
    group: "effects",
    ext: "EXR",
    swatch: "repeating-radial-gradient(circle at 50% 50%, #fff 0 2px, #050505 2px 9px)",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.5, gradient: 0.1, hotspot: 0.2, edge: 0.4 },
    tags: ["Graphic"],
  },
  {
    id: "fx-neon",
    name: "Neon ring",
    group: "effects",
    ext: "HDR",
    swatch:
      "radial-gradient(circle, transparent 0 46%, #ff4fd8 47% 56%, transparent 58%), radial-gradient(circle, #5ce1ff 0 18%, transparent 22%), #06060a",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.45, gradient: 0.15, hotspot: 0.2, edge: 0.55, saturation: 1.3 },
    tags: ["Neon"],
  },
  {
    id: "fx-fire",
    name: "Fire glow",
    group: "effects",
    ext: "HDR",
    swatch: "radial-gradient(ellipse at 50% 78%, #fff7c2 0 8%, #ffb23e 26%, #e33d1c 52%, #240606 82%)",
    swatchSize: [44, 46],
    shape: "Dome",
    patch: { featherX: 0.35, featherY: 0.35, radial: 0.55, gradient: 0.45, hotspot: 0.15, edge: 0.3, color: "#ffb15e", kelvin: 2600 },
    tags: ["Atmosphere"],
  },
  {
    id: "fx-halftone",
    name: "Halftone",
    group: "effects",
    ext: "LDR",
    hdr: false,
    swatch: "radial-gradient(circle, #fff 0 2.6px, #000 3.4px) 0 0 / 12px 12px",
    swatchSize: [46, 46],
    shape: "Rect",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, gradient: 0.1, hotspot: 0.5, edge: 0.2 },
    tags: ["Graphic"],
  },
  {
    id: "fx-posterize",
    name: "Posterize",
    group: "effects",
    ext: "LDR",
    hdr: false,
    swatch: "linear-gradient(90deg, #000 0 20%, #444 20% 40%, #999 40% 60%, #ddd 60% 80%, #fff 80%)",
    swatchSize: [46, 46],
    shape: "Plane",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.1, gradient: 0.8, hotspot: 0.2, edge: 0.15 },
    tags: ["Graphic"],
  },
]

export const PRESETS: Preset[] = [
  ...EXTRA_PRESETS,
  {
    id: "soft-window",
    name: "Soft window",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(ellipse at 50% 45%, #fff 0 25%, #d8d8d8 60%, #6d6d6d 100%)",
    swatchSize: [44, 36],
    radius: "3px",
    shape: "Plane",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.35, gradient: 0.02, hotspot: 0.25, edge: 0.1, scaleX: 1, scaleY: 1 },
  },
  {
    id: "disc",
    name: "Disc",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 40%, #cfcfcf 60%, #333 70%, #000 72%)",
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.3, featherY: 0.3, radial: 0.2, gradient: 0.02, hotspot: 0.3, edge: 0.15 },
  },
  {
    id: "spot",
    name: "Spot",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 12%, #999 30%, #000 70%)",
    swatchSize: [48, 48],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.05, gradient: 0.1, hotspot: 0.85, edge: 0.3 },
  },
  {
    id: "octa",
    name: "Octa",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 20%, #aaa 60%, #222 100%)",
    swatchSize: [46, 46],
    clipPath: "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)",
    shape: "Rect",
    patch: { featherX: 0.25, featherY: 0.25, radial: 0.3, gradient: 0.02, hotspot: 0.35, edge: 0.2 },
  },
  {
    id: "beauty-dish",
    name: "Beauty dish",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #777 0 14%, #222 16% 20%, #fff 24% 52%, #bbb 66%, #444 70%, #000 72%)",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.15, featherY: 0.15, radial: 0.15, gradient: 0.05, hotspot: 0.6, edge: 0.35 },
  },
  {
    id: "ring",
    name: "Ring",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #000 0 42%, #fff 50% 62%, #000 72%)",
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.4, gradient: 0.2, hotspot: 0.2, edge: 0.5 },
  },
  {
    id: "strip",
    name: "Strip",
    group: "lights",
    ext: "EXR",
    swatch: "linear-gradient(90deg, #666, #fff 35% 65%, #666)",
    swatchSize: [12, 50],
    radius: "2px",
    shape: "Strip",
    patch: { featherX: 0.06, featherY: 0.1, radial: 0.08, gradient: 0.08, hotspot: 0.5, edge: 0.4, scaleX: 0.55 },
  },
  {
    id: "twin-strip",
    name: "Twin strip",
    group: "lights",
    ext: "EXR",
    swatch: "linear-gradient(90deg, #eee 0 28%, #000 40% 60%, #eee 72%)",
    swatchSize: [32, 48],
    shape: "Strip",
    patch: { featherX: 0.07, featherY: 0.1, radial: 0.05, gradient: 0.1, hotspot: 0.45, edge: 0.45, scaleX: 0.8 },
  },
  {
    id: "gradient-top",
    name: "Gradient top",
    group: "lights",
    ext: "EXR",
    swatch: "linear-gradient(#fff, #777 55%, #050505)",
    ...baseSwatch,
    shape: "Plane",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.2, gradient: 0.65, hotspot: 0.2, edge: 0.15 },
  },
  {
    id: "gradient-side",
    name: "Gradient side",
    group: "lights",
    ext: "EXR",
    swatch: "linear-gradient(90deg, #fff, #666 60%, #050505)",
    ...baseSwatch,
    shape: "Plane",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.2, gradient: 0.55, offsetX: 0.25, hotspot: 0.2, edge: 0.15 },
  },
  {
    id: "grid-box",
    name: "Grid box",
    group: "lights",
    ext: "EXR",
    swatch:
      "repeating-linear-gradient(0deg, transparent 0 9px, #111 9px 11px), repeating-linear-gradient(90deg, transparent 0 9px, #111 9px 11px), #e8e8e8",
    swatchSize: [44, 44],
    shape: "Rect",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, gradient: 0.2, hotspot: 0.4, edge: 0.35 },
  },
  {
    id: "window-blinds",
    name: "Window blinds",
    group: "lights",
    ext: "EXR",
    swatch: "repeating-linear-gradient(170deg, #eee 0 5px, #080808 5px 10px)",
    ...baseSwatch,
    shape: "Rect",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.1, gradient: 0.4, hotspot: 0.3, edge: 0.25 },
  },
  {
    id: "umbrella",
    name: "Umbrella",
    group: "lights",
    ext: "EXR",
    swatch:
      "radial-gradient(circle, #fff 0 10%, transparent 40%, #000 74%), repeating-conic-gradient(#e6e6e6 0 12deg, #111 12deg 24deg)",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.45, gradient: 0.1, hotspot: 0.35, edge: 0.25 },
  },
  {
    id: "bloom",
    name: "Bloom",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle at 50% 50%, #fff 0 12%, #bfbfbf 38%, #2a2a2a 78%)",
    swatchSize: [46, 46],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.4, featherY: 0.4, radial: 0.6, gradient: 0.15, hotspot: 0.3, edge: 0.2 },
  },
  {
    id: "tube",
    name: "Tube",
    group: "lights",
    ext: "EXR",
    swatch: "linear-gradient(#777, #fff 40% 60%, #777)",
    swatchSize: [50, 9],
    radius: "6px",
    shape: "Strip",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, gradient: 0.05, hotspot: 0.3, edge: 0.3, scaleX: 1.3, scaleY: 0.35 },
  },
  {
    id: "crossbar",
    name: "Crossbar",
    group: "lights",
    ext: "EXR",
    swatch:
      "linear-gradient(90deg, transparent 0 6px, #eee 6px 20px, transparent 20px 24px, #eee 24px 38px, transparent 38px), linear-gradient(0deg, transparent 0 4px, #eee 4px 18px, transparent 18px 22px, #eee 22px 36px, transparent 36px), #0b0b0b",
    ...baseSwatch,
    shape: "Rect",
    patch: { featherX: 0.12, featherY: 0.12, radial: 0.1, gradient: 0.15, hotspot: 0.35, edge: 0.25 },
  },
  {
    id: "deep-box",
    name: "Deep box",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 18%, #bdbdbd 45%, #3a3a3a 80%, #222)",
    swatchSize: [44, 44],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.12, gradient: 0.1, hotspot: 0.4, edge: 0.3 },
  },
  {
    id: "lantern",
    name: "Lantern",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle at 40% 36%, #fff 0 15%, #d5d5d5 50%, #555 100%)",
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Dome",
    patch: { featherX: 0.35, featherY: 0.35, radial: 0.5, gradient: 0.2, hotspot: 0.25, edge: 0.2 },
  },
  {
    id: "dot-matrix",
    name: "Dot matrix",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 2.5px, #000 3.5px) 0 0 / 11.5px 11.5px",
    swatchSize: [44, 44],
    shape: "Rect",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, gradient: 0.1, hotspot: 0.5, edge: 0.1 },
  },
  {
    id: "star",
    name: "Star",
    group: "lights",
    ext: "EXR",
    swatch: "radial-gradient(circle, #fff 0 25%, #ccc 60%, #333)",
    swatchSize: [48, 48],
    clipPath: "polygon(50% 0, 61% 36%, 98% 36%, 68% 58%, 79% 94%, 50% 72%, 21% 94%, 32% 58%, 2% 36%, 39% 36%)",
    shape: "Rect",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.35, gradient: 0.1, hotspot: 0.4, edge: 0.2 },
  },
  /* Shapes tab */
  {
    id: "shape-octa",
    name: "Octa 120",
    group: "lights",
    ext: "SHAPE",
    swatch: "radial-gradient(circle, #fff 0 20%, #aaa 60%, #222 100%)",
    swatchSize: [46, 46],
    clipPath: "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)",
    shape: "Rect",
    patch: { featherX: 0.25, featherY: 0.25, radial: 0.3, hotspot: 0.35, edge: 0.2 },
  },
  {
    id: "shape-ring",
    name: "Ring 14\"",
    group: "lights",
    ext: "SHAPE",
    swatch: "radial-gradient(circle, #000 0 42%, #fff 50% 62%, #000 72%)",
    swatchSize: [44, 44],
    radius: "50%",
    shape: "Disc",
    patch: { featherX: 0.1, featherY: 0.1, radial: 0.4, hotspot: 0.2, edge: 0.5 },
  },
  {
    id: "shape-strip",
    name: "Strip 30×120",
    group: "lights",
    ext: "SHAPE",
    swatch: "linear-gradient(90deg, #666, #fff 35% 65%, #666)",
    swatchSize: [12, 50],
    radius: "2px",
    shape: "Strip",
    patch: { featherX: 0.06, featherY: 0.1, radial: 0.08, hotspot: 0.5, edge: 0.4, scaleX: 0.55 },
  },
  {
    id: "shape-tube",
    name: "Tube 60",
    group: "lights",
    ext: "SHAPE",
    swatch: "linear-gradient(#777, #fff 40% 60%, #777)",
    swatchSize: [50, 9],
    radius: "6px",
    shape: "Strip",
    patch: { featherX: 0.05, featherY: 0.05, radial: 0.05, hotspot: 0.3, edge: 0.3, scaleX: 1.3, scaleY: 0.35 },
  },
  {
    id: "shape-deep-box",
    name: "Deep box 90",
    group: "lights",
    ext: "SHAPE",
    swatch: "radial-gradient(circle, #fff 0 18%, #bdbdbd 45%, #3a3a3a 80%, #222)",
    swatchSize: [44, 44],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.12, hotspot: 0.4, edge: 0.3 },
  },
  {
    id: "shape-star",
    name: "Star 12-point",
    group: "lights",
    ext: "SHAPE",
    swatch: "radial-gradient(circle, #fff 0 25%, #ccc 60%, #333)",
    swatchSize: [48, 48],
    clipPath: "polygon(50% 0, 61% 36%, 98% 36%, 68% 58%, 79% 94%, 50% 72%, 21% 94%, 32% 58%, 2% 36%, 39% 36%)",
    shape: "Rect",
    patch: { featherX: 0.2, featherY: 0.2, radial: 0.35, hotspot: 0.4, edge: 0.2 },
  },
  {
    id: "shape-dome",
    name: "Dome 360",
    group: "lights",
    ext: "SHAPE",
    swatch: "radial-gradient(ellipse at 50% 30%, #fff 0 22%, #9a9a9a 55%, #1b1b1b 100%)",
    swatchSize: [46, 36],
    radius: "50% 50% 8px 8px",
    shape: "Dome",
    patch: { featherX: 0.5, featherY: 0.5, radial: 0.5, hotspot: 0.1, edge: 0.2 },
  },
  /* Gradients tab */
  {
    id: "grad-top",
    name: "Gradient top",
    group: "gradients",
    ext: "GRAD",
    swatch: "linear-gradient(#fff, #777 55%, #050505)",
    ...baseSwatch,
    patch: { gradient: 0.65, offsetY: -0.2, radial: 0.2 },
  },
  {
    id: "grad-side",
    name: "Gradient side",
    group: "gradients",
    ext: "GRAD",
    swatch: "linear-gradient(90deg, #fff, #666 60%, #050505)",
    ...baseSwatch,
    patch: { gradient: 0.55, offsetX: 0.25, radial: 0.2 },
  },
  {
    id: "grad-blinds",
    name: "Blinds fade",
    group: "gradients",
    ext: "GRAD",
    swatch: "repeating-linear-gradient(170deg, #eee 0 5px, #080808 5px 10px)",
    ...baseSwatch,
    patch: { gradient: 0.4, featherX: 0.1, featherY: 0.1 },
  },
  {
    id: "grad-bloom",
    name: "Bloom falloff",
    group: "gradients",
    ext: "GRAD",
    swatch: "radial-gradient(circle at 50% 50%, #fff 0 12%, #bfbfbf 38%, #2a2a2a 78%)",
    swatchSize: [46, 46],
    radius: "50%",
    patch: { gradient: 0.15, radial: 0.6, featherX: 0.4, featherY: 0.4 },
  },
  {
    id: "grad-soft",
    name: "Soft feather",
    group: "gradients",
    ext: "GRAD",
    swatch: "radial-gradient(ellipse at 50% 45%, #fff 0 25%, #d8d8d8 60%, #6d6d6d 100%)",
    swatchSize: [44, 36],
    radius: "3px",
    patch: { gradient: 0.02, radial: 0.35, featherX: 0.2, featherY: 0.2 },
  },
  {
    id: "grad-umbrella",
    name: "Umbrella ribs",
    group: "gradients",
    ext: "GRAD",
    swatch:
      "radial-gradient(circle, #fff 0 10%, transparent 40%, #000 74%), repeating-conic-gradient(#e6e6e6 0 12deg, #111 12deg 24deg)",
    swatchSize: [46, 46],
    radius: "50%",
    patch: { gradient: 0.1, radial: 0.45, hotspot: 0.35 },
  },
]

export const LEFT_TABS: { id: LeftTab; label: string }[] = [
  { id: "lights", label: "Lights" },
  { id: "patterns", label: "Pattern" },
  { id: "gradients", label: "Gradients" },
  { id: "colours", label: "Colour" },
  { id: "backdrops", label: "Backdrop" },
  { id: "effects", label: "Effect" },
  { id: "files", label: "My files" },
]

export const presetTags = (preset: Preset): string[] =>
  preset.tags ?? [preset.shape ? `${preset.shape} shape` : preset.ext]

/** DataTransfer type used when dragging a preset swatch onto the environment. */
export const PRESET_MIME = "application/x-lumix-preset"

/* ── editor preferences ───────────────────────────────────── */

export const ACCENTS: {
  id: AccentId
  label: string
  color: string
  deep: string
  ink: string
  row: string
  soft: string
}[] = [
  { id: "amber", label: "Amber", color: "#e19a3c", deep: "#b87320", ink: "#17130c", row: "#8a5a1e", soft: "rgb(225 154 60 / 0.16)" },
  { id: "cyan", label: "Ice", color: "#4fb8dd", deep: "#2f86a8", ink: "#07161c", row: "#1f4f63", soft: "rgb(79 184 221 / 0.16)" },
  { id: "lime", label: "Lime", color: "#a3cf54", deep: "#759c2f", ink: "#111607", row: "#4a641c", soft: "rgb(163 207 84 / 0.16)" },
  { id: "rose", label: "Rose", color: "#e2708f", deep: "#b24463", ink: "#1b090f", row: "#73273e", soft: "rgb(226 112 143 / 0.16)" },
]

export const VIEW_TRANSFORMS: ViewTransform[] = ["sRGB", "Rec.709", "DCI-P3", "Linear"]
export const CACHE_LIMITS = ["8 GB", "16 GB", "32 GB", "64 GB"]
export const AUTOSAVE_MINUTES = [1, 2, 5, 10, 15, 30]

export const DEFAULT_EDITOR_SETTINGS: EditorSettings = {
  accent: "amber",
  density: "compact",
  showHints: true,
  showStats: true,
  snapToGrid: false,
  gridOverlay: true,
  precisionDrag: true,
  autosave: true,
  autosaveMinutes: 5,
  confirmDelete: false,
  viewTransform: "sRGB",
  startupWorkspace: "lighting",
  projectFolder: "~/LUMIX/Product scene",
  cacheLimit: "16 GB",
}

/* ── render settings ──────────────────────────────────────── */

export const DEFAULT_RENDER_SETTINGS: RenderSettings = {
  samples: 512,
  bounces: 8,
  exposure: 0,
  grain: 0.16,
  tone: "Filmic",
  resolution: "1920 × 1080",
  denoise: true,
  caustics: true,
}

export const SAMPLE_OPTIONS = [128, 256, 512, 1024]
export const RESOLUTIONS = ["1280 × 720", "1920 × 1080", "2560 × 1440", "3840 × 2160", "1080 × 1350"]
export const TONE_MAPS: ToneMap[] = ["Filmic", "AgX", "ACES", "Linear"]

export const RENDER_RANGES: Record<"bounces" | "exposure" | "grain", RangeDef> = {
  bounces: { label: "Max bounces", min: 1, max: 16, step: 1, decimals: 0, defaultValue: 8 },
  exposure: { label: "Exposure", min: -3, max: 3, step: 0.05, decimals: 2, defaultValue: 0 },
  grain: { label: "Film grain", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.16 },
}

/* ── camera framing ───────────────────────────────────────── */

export const DEFAULT_CAMERA_FRAMING: CameraFraming = {
  lens: 50,
  distance: 110,
  panX: 0,
  panY: 0,
  roll: 0,
  guides: true,
  locked: false,
}

export const FRAMING_RANGES: Record<"lens" | "distance" | "panX" | "panY" | "roll", RangeDef> = {
  lens: { label: "Lens", min: 24, max: 200, step: 1, decimals: 0, unit: " mm", defaultValue: 50 },
  distance: { label: "Distance", min: 45, max: 180, step: 1, decimals: 0, unit: " cm", defaultValue: 110 },
  panX: { label: "Pan X", min: -100, max: 100, step: 1, decimals: 0, unit: "%", defaultValue: 0 },
  panY: { label: "Pan Y", min: -100, max: 100, step: 1, decimals: 0, unit: "%", defaultValue: 0 },
  roll: { label: "Roll", min: -15, max: 15, step: 0.5, decimals: 1, unit: "°", defaultValue: 0 },
}

export const FRAMING_PRESETS: {
  id: FramingPresetId
  label: string
  hint: string
  framing: Pick<CameraFraming, "lens" | "distance" | "panX" | "panY" | "roll">
}[] = [
  {
    id: "full",
    label: "Full",
    hint: "Whole bottle with headroom",
    framing: { lens: 35, distance: 100, panX: 0, panY: 0, roll: 0 },
  },
  {
    id: "medium",
    label: "Medium",
    hint: "Hero product framing",
    framing: { lens: 50, distance: 110, panX: 0, panY: 0, roll: 0 },
  },
  {
    id: "close",
    label: "Close",
    hint: "Label and body detail",
    framing: { lens: 65, distance: 90, panX: 0, panY: 23, roll: 0 },
  },
  {
    id: "macro",
    label: "Macro",
    hint: "Cap and shoulder",
    framing: { lens: 70, distance: 72, panX: 0, panY: -93, roll: 0 },
  },
]

/** Effective magnification of a framing relative to the default render view (1 = default). */
export const framingScale = (framing: CameraFraming) => clamp((framing.lens / 50) * (110 / framing.distance), 0.4, 4)

/** Framing values that affect the image, excluding the lock flag. */
export const FRAMING_GEOMETRY_KEYS = ["lens", "distance", "panX", "panY", "roll"] as const

/** Stable key for framing changes that invalidate the render, ignoring the lock toggle. */
export const framingKey = (framing: CameraFraming) =>
  JSON.stringify([framing.lens, framing.distance, framing.panX, framing.panY, framing.roll, framing.guides])

export const TONE_FILTER: Record<ToneMap, string> = {
  Filmic: "contrast(1.06) saturate(1.04)",
  AgX: "contrast(1.12) saturate(0.94)",
  ACES: "contrast(1.16) saturate(1.08)",
  Linear: "contrast(1) saturate(1)",
}

/* ── scene lighting model ─────────────────────────────────── */

export type SceneLight =
  | {
      light: Light
      tint: string
      intensity: number
      size: number
    }
  | undefined

export function roleLight(lights: Light[], kind: LightKind): SceneLight {
  const light = lights.find((l) => l.kind === kind && l.visible)
  if (!light) return undefined
  const falloff = clamp(1.5 - light.distance * 0.16, 0.35, 1.5)
  return {
    light,
    tint: lightTint(light),
    intensity: clamp01((light.power / 500) * falloff * 1.45),
    size: light.size,
  }
}

/* ── shortcuts reference ──────────────────────────────────── */

export const SHORTCUTS: { group: string; items: { keys: string; label: string }[] }[] = [
  {
    group: "Tools",
    items: [
      { keys: "V", label: "Select tool" },
      { keys: "G", label: "Move light" },
      { keys: "S", label: "Scale light" },
      { keys: "R", label: "Rotate light" },
      { keys: "F", label: "Place on product" },
      { keys: "B", label: "Light brush" },
      { keys: "P", label: "Cycle paint mode" },
    ],
  },
  {
    group: "Edit",
    items: [
      { keys: "Ctrl / ⌘ Z", label: "Undo" },
      { keys: "Ctrl / ⌘ ⇧ Z", label: "Redo" },
      { keys: "Ctrl / ⌘ D", label: "Duplicate light" },
      { keys: "Del / ⌫", label: "Delete light" },
      { keys: "Shift", label: "Precision drag" },
    ],
  },
  {
    group: "View",
    items: [
      { keys: "A", label: "A/B compare" },
      { keys: "C", label: "False color" },
      { keys: "Z", label: "Zone system" },
      { keys: "E", label: "Toggle environment panel" },
      { keys: "L", label: "Toggle light preview" },
      { keys: "Space", label: "Play / pause motion" },
      { keys: "Ctrl / ⌘ ,", label: "Preferences" },
      { keys: "?", label: "Keyboard shortcuts" },
    ],
  },
]
