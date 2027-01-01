export const NUM_KEYS = [
  "power",
  "kelvin",
  "size",
  "distance",
  "featherX",
  "featherY",
  "radial",
  "gradient",
  "offsetX",
  "offsetY",
  "scaleX",
  "scaleY",
  "white",
  "black",
  "edge",
  "hotspot",
] as const

export type NumKey = (typeof NUM_KEYS)[number]

export type LightKind = "Card" | "Form" | "Core" | "360 Dome"
export type LightShape = "Plane" | "Strip" | "Rect" | "Disc" | "Dome"

export type Light = {
  id: string
  kind: LightKind
  name: string
  shape: LightShape
  color: string
  visible: boolean
  locked: boolean
  isolate: boolean
  cameraVisible: boolean
  /** Normalized center inside the 360 dome map (0..1). */
  mapX: number
  mapY: number
  /** Normalized footprint inside the map (0..1). */
  mapW: number
  mapH: number
} & Record<NumKey, number>

export type RangeDef = {
  label: string
  min: number
  max: number
  step: number
  decimals: number
  unit?: string
  track?: "fill" | "kelvin"
  defaultValue: number
}

export type ToolId = "select" | "move" | "scale" | "rotate" | "place"
export type PaintMode = "reflect" | "light" | "shadow"
export type WorkspaceMode = "lighting" | "ai3d" | "aivideo" | "composite"
export type LeftTab = "lights" | "shapes" | "gradients" | "files"
export type ViewTab = "render" | "camera" | "dome"
export type RightTab = "props" | "render"
export type PanelId = "lights" | "presets" | "map"

export type ToneMap = "Filmic" | "AgX" | "ACES" | "Linear"

export type RenderSettings = {
  samples: number
  bounces: number
  exposure: number
  grain: number
  tone: ToneMap
  resolution: string
  denoise: boolean
  caustics: boolean
}

export type Preset = {
  id: string
  name: string
  group: Exclude<LeftTab, "files">
  ext: string
  /** CSS background for the thumbnail swatch. */
  swatch: string
  swatchSize: [number, number]
  radius?: string
  clipPath?: string
  shape?: LightShape
  patch?: Partial<Light>
}

export type PaintMark = {
  id: number
  /** Percent coordinates inside the viewport stage. */
  x: number
  y: number
  size: number
  mode: PaintMode
}

export type MenuItemDef = {
  label?: string
  shortcut?: string
  action?: () => void
  checked?: boolean
  disabled?: boolean
  divider?: boolean
}

export type MenuDef = {
  label: string
  items: MenuItemDef[]
}

export type CompositeLayers = {
  backdrop: boolean
  reflections: boolean
  label: boolean
  grain: boolean
}

export type CollapsedSections = Record<string, boolean>
