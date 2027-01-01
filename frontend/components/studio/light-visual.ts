import type { CSSProperties } from "react"
import { clamp, lightTint, rgba } from "./data"
import type { Light } from "./types"

/** CSS blob that approximates how a light reads in the HDRI dome. */
export function lightBlobStyle(light: Light, compact = false): CSSProperties {
  const tint = lightTint(light)
  const feather = clamp((light.featherX + light.featherY) / 2, 0, 1)
  const soft = clamp(30 + feather * 36, 24, 82)
  const core = clamp(8 + light.hotspot * 26, 4, 42)
  const blur = compact ? clamp(feather * 3, 0, 3) : clamp(feather * 6.5, 0.4, 8)
  const filter = `blur(${blur.toFixed(2)}px) saturate(${light.saturation}) hue-rotate(${light.hueShift}deg)`

  switch (light.shape) {
    case "Strip":
      return {
        filter,
        background: `linear-gradient(90deg, transparent 2%, ${rgba(tint, 0.5)} 18%, #fff 42% 58%, ${rgba(tint, 0.5)} 82%, transparent 98%)`,
      }
    case "Disc":
      return {
        filter,
        background: `radial-gradient(circle at 50% 50%, #fff 0 ${core}%, ${tint} ${core + 22}%, ${rgba(tint, 0.35)} ${soft}%, transparent ${Math.min(100, soft + 14)}%)`,
      }
    case "Dome":
      return {
        filter,
        background: `radial-gradient(ellipse 76% 96% at 50% 100%, #fff 0 ${core}%, ${tint} ${core + 26}%, ${rgba(tint, 0.22)} ${soft}%, transparent ${Math.min(100, soft + 16)}%)`,
      }
    case "Rect":
      return {
        filter,
        background: `radial-gradient(ellipse at 50% 50%, #fff 0 ${core}%, ${tint} ${core + 24}%, ${rgba(tint, 0.32)} ${soft}%, transparent ${Math.min(100, soft + 14)}%)`,
      }
    case "Plane":
    default:
      return {
        filter,
        background: `radial-gradient(ellipse at 50% 48%, #fff 0 ${core}%, ${tint} ${core + 24}%, ${rgba(tint, 0.3)} ${soft}%, transparent ${Math.min(100, soft + 16)}%)`,
      }
  }
}

export function lightShapeRadius(light: Light): string {
  switch (light.shape) {
    case "Disc":
    case "Dome":
      return "50%"
    case "Plane":
      return "10px"
    default:
      return "3px"
  }
}
