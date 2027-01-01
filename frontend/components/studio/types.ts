export const NUM_KEYS = [
  "power",
  "kelvin",
  "size",
  "distance",
  "featherX",
  "featherY",
  "radial",
  "gradient",
  "gradientAngle",
  "gradientOpacity",
  "offsetX",
  "offsetY",
  "scaleX",
  "scaleY",
  "white",
  "black",
  "edge",
  "hotspot",
  "hueShift",
  "saturation",
] as const

export type NumKey = (typeof NUM_KEYS)[number]

export type LightKind = "Card" | "Form" | "Core" | "360 Dome"
export type LightShape = "Plane" | "Strip" | "Rect" | "Disc" | "Dome"
export type GradientType = "Linear" | "Radial" | "Angular"
export type MotionPath = "none" | "orbit" | "sway" | "pulse"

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
  gradTop: string
  gradBottom: string
  gradType: GradientType
  motion: MotionPath
  motionAmount: number
  motionSpeed: number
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
export type LeftTab = "lights" | "patterns" | "gradients" | "colours" | "backdrops" | "effects" | "files"
export type ViewTab = "render" | "camera" | "dome"
export type RightTab = "main" | "gradient" | "animation" | "render"
export type PanelId = "lights" | "presets" | "preview" | "map" | "env"

export type ToneMap = "Filmic" | "AgX" | "ACES" | "Linear"
export type ViewTransform = "sRGB" | "Rec.709" | "DCI-P3" | "Linear"
export type AccentId = "amber" | "cyan" | "lime" | "rose"
export type Density = "compact" | "comfortable"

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

export type CameraFraming = {
  /** Focal length in millimetres. */
  lens: number
  /** Camera-to-subject distance in centimetres. Larger values widen the shot. */
  distance: number
  /** Horizontal pan across the frame, −100..100 (% of a full frame). */
  panX: number
  /** Vertical pan across the frame, −100..100 (% of a full frame). */
  panY: number
  /** Camera roll in degrees. */
  roll: number
  /** Draw rule-of-thirds and safe-frame guides over the render view. */
  guides: boolean
  /** Freeze lens, distance, pan and roll until unlocked. */
  locked: boolean
}

export type FramingPresetId = "full" | "medium" | "close" | "macro"

export type EditorSettings = {
  accent: AccentId
  density: Density
  showHints: boolean
  showStats: boolean
  snapToGrid: boolean
  gridOverlay: boolean
  precisionDrag: boolean
  autosave: boolean
  autosaveMinutes: number
  confirmDelete: boolean
  viewTransform: ViewTransform
  startupWorkspace: WorkspaceMode
  projectFolder: string
  cacheLimit: string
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
  tags?: string[]
  /** High dynamic range preset — filters under the HDR toggle. Default true. */
  hdr?: boolean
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
