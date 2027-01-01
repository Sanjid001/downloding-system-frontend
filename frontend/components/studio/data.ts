import type {
  Light,
  LightKind,
  LightShape,
  NumKey,
  Preset,
  RangeDef,
  RenderSettings,
  ToneMap,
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
  offsetX: { label: "Offset X", min: -1, max: 1, step: 0.01, decimals: 2, defaultValue: 0 },
  offsetY: { label: "Offset Y", min: -1, max: 1, step: 0.01, decimals: 2, defaultValue: 0 },
  scaleX: { label: "Scale X", min: 0.1, max: 3.1, step: 0.01, decimals: 2, defaultValue: 1 },
  scaleY: { label: "Scale Y", min: 0.1, max: 3.1, step: 0.01, decimals: 2, defaultValue: 1 },
  white: { label: "White level", min: 0, max: 2, step: 0.01, decimals: 2, defaultValue: 1 },
  black: { label: "Black level", min: 0, max: 0.5, step: 0.01, decimals: 2, defaultValue: 0 },
  edge: { label: "Edge tint", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.1 },
  hotspot: { label: "Hotspot", min: 0, max: 1, step: 0.01, decimals: 2, defaultValue: 0.25 },
}

export const PROP_SECTIONS: { id: "light" | "shaping" | "levels"; title: string; keys: NumKey[] }[] = [
  { id: "light", title: "Light", keys: ["power", "kelvin", "size", "distance"] },
  {
    id: "shaping",
    title: "Shaping",
    keys: ["featherX", "featherY", "radial", "gradient", "offsetX", "offsetY", "scaleX", "scaleY"],
  },
  { id: "levels", title: "Levels", keys: ["white", "black", "edge", "hotspot"] },
]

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
  offsetX: 0,
  offsetY: 0,
  scaleX: 1,
  scaleY: 1,
  white: 1,
  black: 0,
  edge: 0.1,
  hotspot: 0.25,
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
    ...d.nums,
  }
}

/* ── preset library ───────────────────────────────────────── */

const baseSwatch = { swatchSize: [46, 42] as [number, number] }

export const PRESETS: Preset[] = [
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
    group: "shapes",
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
    group: "shapes",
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
    group: "shapes",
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
    group: "shapes",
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
    group: "shapes",
    ext: "SHAPE",
    swatch: "radial-gradient(circle, #fff 0 18%, #bdbdbd 45%, #3a3a3a 80%, #222)",
    swatchSize: [44, 44],
    shape: "Rect",
    patch: { featherX: 0.08, featherY: 0.08, radial: 0.12, hotspot: 0.4, edge: 0.3 },
  },
  {
    id: "shape-star",
    name: "Star 12-point",
    group: "shapes",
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
    group: "shapes",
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

export const LEFT_TABS: { id: "lights" | "shapes" | "gradients" | "files"; label: string }[] = [
  { id: "lights", label: "Lights" },
  { id: "shapes", label: "Shapes" },
  { id: "gradients", label: "Gradients" },
  { id: "files", label: "My files" },
]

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
      { keys: "?", label: "Keyboard shortcuts" },
    ],
  },
]
