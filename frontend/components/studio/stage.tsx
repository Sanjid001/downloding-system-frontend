"use client"

import {
  DEFAULT_CAMERA_FRAMING,
  TONE_FILTER,
  clamp,
  clamp01,
  framingScale,
  mixHex,
  roleLight,
  rgba,
} from "./data"
import type { CameraFraming, CompositeLayers, Light, RenderSettings } from "./types"

export type StageLook = {
  lights: Light[]
  settings: RenderSettings
  /** 0..1 render convergence. */
  sampleProgress: number
  falseColor: boolean
  zoneSystem: boolean
  layers: CompositeLayers
}

const BODY_PATH =
  "M130 90h40v42c0 26 46 34 46 82v244c0 16-14 24-66 24s-66-8-66-24V214c0-48 46-56 46-82z"

function GrainOverlay({ prefix: p, opacity }: { prefix: string; opacity: number }) {
  if (opacity <= 0.001) return null
  return (
    <rect
      x="0"
      y="0"
      width="300"
      height="520"
      filter={`url(#${p}-grain)`}
      opacity={opacity}
      style={{ mixBlendMode: "overlay" }}
      pointerEvents="none"
    />
  )
}

/* ── bottle artwork ───────────────────────────────────────── */

export function BottleArt({
  look,
  prefix: p,
  guides = false,
}: {
  look: StageLook
  prefix: string
  guides?: boolean
}) {
  const { lights, layers } = look
  const visible = lights.filter((l) => l.visible)
  const key = roleLight(visible, "Card")
  const rim = roleLight(visible, "Form")
  const fill = roleLight(visible, "Core")
  const dome = roleLight(visible, "360 Dome")

  const keyTint = key?.tint ?? "#ffffff"
  const rimTint = rim?.tint ?? "#dfe6f5"
  const fillTint = fill?.tint ?? "#ffe4c6"
  const domeTint = dome?.tint ?? "#eef2ff"

  const keyI = key?.intensity ?? 0
  const rimI = rim?.intensity ?? 0
  const fillI = fill?.intensity ?? 0
  const domeI = dome?.intensity ?? 0

  const keyLight = key?.light
  const rimLight = rim?.light
  const fillLight = fill?.light
  const domeLight = dome?.light

  const showReflections = layers.reflections

  /* key reflection geometry */
  const keyLeft = keyLight ? keyLight.mapX < 0.5 : true
  const keyW = keyLight ? clamp(13 + keyLight.size * 8, 13, 38) * clamp(keyLight.scaleX, 0.4, 1.6) : 0
  const keyH = keyLight ? 214 * clamp(keyLight.scaleY, 0.45, 1.5) : 0
  const keyCx = keyLight ? clamp(keyLeft ? 103 - keyLight.offsetX * 24 : 197 + keyLight.offsetX * 24, 96, 204) : 0
  const keyCy = keyLight ? 296 + keyLight.offsetY * 76 + (keyLight.mapY - 0.5) * 130 : 0
  const keyX = clamp(keyCx - keyW / 2, 86, 214 - keyW)
  const keyY = clamp(keyCy - keyH / 2, 168, 500 - keyH)
  const keyBlur = keyLight ? 0.9 + keyLight.featherY * 6.5 : 1
  const keyOp = keyLight ? clamp01((0.22 + keyI * 0.82) * (0.55 + keyLight.white * 0.5)) : 0
  const keyTopOp = 0.9 * (1 - (keyLight?.gradient ?? 0) * 0.55)
  const keyBottomOp = 0.72 * (1 - (keyLight?.gradient ?? 0) * 0.35)

  /* rim reflection geometry */
  const rimRight = rimLight ? rimLight.mapX >= 0.5 : true
  const rimW = rimLight ? clamp(2.5 + rimLight.size * 4.5, 2.5, 11) : 0
  const rimH = rimLight ? 236 * clamp(rimLight.scaleY, 0.55, 1.3) : 0
  const rimCx = rimLight ? clamp(rimRight ? 206 - rimLight.offsetX * 12 : 94 + rimLight.offsetX * 12, 92, 208) : 0
  const rimCy = rimLight ? 316 + rimLight.offsetY * 70 + (rimLight.mapY - 0.5) * 70 : 0
  const rimX = clamp(rimCx - rimW / 2, 86, 214 - rimW)
  const rimY = clamp(rimCy - rimH / 2, 198, 500 - rimH)
  const rimBlur = rimLight ? 0.35 + rimLight.featherY * 2.2 : 1
  const rimOp = rimLight ? clamp01((0.16 + rimI * 0.9) * (0.6 + rimLight.white * 0.4)) : 0

  const fillOp = fillLight ? clamp01(0.08 + fillI * 0.75) : 0
  const domeOp = clamp01(0.1 + domeI * 0.55)
  const edgeShadeOp = clamp(0.3 + (keyLight?.black ?? rimLight?.black ?? 0) * 0.9, 0.2, 0.95)
  const edgeTintOp = clamp01(0.2 + (rimLight?.edge ?? keyLight?.edge ?? 0.1) * 1.1)
  const edgeWidth = 1.4 + (rimLight?.edge ?? keyLight?.edge ?? 0.1) * 2.6

  return (
    <g>
      <defs>
        <linearGradient id={`${p}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#050506" />
          <stop offset="0.12" stopColor={mixHex("#3a3d44", rimTint, 0.45)} />
          <stop offset="0.3" stopColor="#101114" />
          <stop offset="0.75" stopColor="#0a0a0c" />
          <stop offset="0.94" stopColor={mixHex("#6b7488", rimTint, 0.6)} />
          <stop offset="1" stopColor="#08080a" />
        </linearGradient>
        <linearGradient id={`${p}-cap`} x1="0" x2="1">
          <stop offset="0" stopColor="#3b2e18" />
          <stop offset="0.25" stopColor={mixHex("#f1d79c", keyTint, 0.25)} />
          <stop offset="0.5" stopColor="#8a6c35" />
          <stop offset="0.85" stopColor={mixHex("#d9b66e", domeTint, 0.2)} />
          <stop offset="1" stopColor="#2a2010" />
        </linearGradient>
        <linearGradient id={`${p}-gold`} x1="0" x2="1">
          <stop offset="0" stopColor="#3b2e18" />
          <stop offset="0.25" stopColor="#f1d79c" />
          <stop offset="0.5" stopColor="#8a6c35" />
          <stop offset="0.85" stopColor="#d9b66e" />
          <stop offset="1" stopColor="#2a2010" />
        </linearGradient>
        <linearGradient id={`${p}-keyv`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={keyTint} stopOpacity="0" />
          <stop offset="0.16" stopColor={keyTint} stopOpacity={keyTopOp} />
          <stop offset="0.78" stopColor={keyTint} stopOpacity={keyBottomOp} />
          <stop offset="1" stopColor={keyTint} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-rimv`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={rimTint} stopOpacity="0" />
          <stop offset="0.1" stopColor={rimTint} stopOpacity="0.95" />
          <stop offset="0.82" stopColor={rimTint} stopOpacity="0.72" />
          <stop offset="1" stopColor={rimTint} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-domev`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={domeTint} stopOpacity="0.8" />
          <stop offset="0.5" stopColor={domeTint} stopOpacity="0.14" />
          <stop offset="1" stopColor={domeTint} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-fillv`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={fillTint} stopOpacity="0.75" />
          <stop offset="0.55" stopColor={fillTint} stopOpacity="0.12" />
          <stop offset="1" stopColor={fillTint} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-edge`} x1="0" x2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0.9" />
          <stop offset="0.16" stopColor="#000000" stopOpacity="0" />
          <stop offset="0.86" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.82" />
        </linearGradient>
        <radialGradient id={`${p}-floor`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={fillTint} stopOpacity="0.9" />
          <stop offset="0.55" stopColor={mixHex(fillTint, domeTint, 0.5)} stopOpacity="0.35" />
          <stop offset="1" stopColor={fillTint} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${p}-clip`}>
          <path d={BODY_PATH} />
        </clipPath>
        <filter id={`${p}-keyblur`} x="-60%" y="-30%" width="220%" height="160%">
          <feGaussianBlur stdDeviation={keyBlur} />
        </filter>
        <filter id={`${p}-rimblur`} x="-200%" y="-30%" width="500%" height="160%">
          <feGaussianBlur stdDeviation={rimBlur} />
        </filter>
        <filter id={`${p}-soft`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${p}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" />
        </filter>
      </defs>

      {layers.backdrop ? (
        <ellipse
          cx="150"
          cy="484"
          rx={138 * clamp(fillLight?.scaleX ?? 1, 0.7, 1.3)}
          ry={26 + (fillLight?.size ?? 1.6) * 2}
          fill={`url(#${p}-floor)`}
          opacity={clamp01(fillOp * 0.9 + domeI * 0.08)}
        />
      ) : null}

      {/* cap */}
      <g>
        <rect x="124" y="28" width="52" height="62" rx="4" fill={`url(#${p}-cap)`} />
        <rect
          x={keyLeft ? 127 : 165}
          y="30"
          width="9"
          height="58"
          rx="2"
          fill={keyTint}
          opacity={clamp01(0.18 + keyI * 0.6)}
          filter={`url(#${p}-rimblur)`}
        />
        {rimLight ? (
          <rect
            x={rimRight ? 160 : 127}
            y="31"
            width="4"
            height="56"
            fill={rimTint}
            opacity={clamp01(rimI * 0.65)}
            filter={`url(#${p}-rimblur)`}
          />
        ) : null}
        <rect x="124" y="88" width="52" height="3" fill="#000000" opacity="0.55" />
      </g>

      {/* glass body */}
      <path d={BODY_PATH} fill={`url(#${p}-glass)`} />

      <g clipPath={`url(#${p}-clip)`}>
        {/* ambient dome wash */}
        {domeLight ? (
          <rect x="80" y="84" width="140" height="280" fill={`url(#${p}-domev)`} opacity={domeOp} />
        ) : null}

        {/* table fill rising from the base */}
        {fillLight ? (
          <rect
            x="78"
            y={250 - fillLight.offsetY * 40}
            width="144"
            height="270"
            fill={`url(#${p}-fillv)`}
            opacity={clamp01(fillOp * (0.45 + fillLight.black * 1.5))}
            style={{ transform: `translateX(${fillLight.offsetX * 14}px)` }}
          />
        ) : null}

        {/* key softbox reflection */}
        {showReflections && keyLight ? (
          <g filter={`url(#${p}-keyblur)`} opacity={keyOp}>
            <rect
              x={keyX + keyLight.offsetX * 8}
              y={keyY}
              width={keyW}
              height={keyH}
              rx={Math.min(8, keyW / 3)}
              fill={`url(#${p}-keyv)`}
            />
            <rect
              x={keyX + keyW * 0.3 + keyLight.offsetX * 8}
              y={keyY + keyH * 0.16}
              width={keyW * 0.4}
              height={keyH * 0.62}
              rx={4}
              fill="#ffffff"
              opacity={keyLight.hotspot * 0.9}
            />
          </g>
        ) : null}

        {/* radial falloff pool from the key light */}
        {showReflections && keyLight && keyLight.radial > 0.04 ? (
          <ellipse
            cx={keyCx}
            cy={keyCy}
            rx={keyW * (1.1 + keyLight.radial * 1.4)}
            ry={keyH * (0.42 + keyLight.radial * 0.25)}
            fill={keyTint}
            opacity={keyI * keyLight.radial * 0.12}
            filter={`url(#${p}-soft)`}
          />
        ) : null}

        {/* crisp specular line at the heart of the key reflection */}
        {showReflections && keyLight ? (
          <rect
            x={clamp(keyCx - 1.3, 88, 210)}
            y={keyY + keyH * 0.14}
            width={2.6}
            height={keyH * 0.68}
            rx={1.3}
            fill="#ffffff"
            opacity={clamp01(keyI * (0.22 + keyLight.hotspot * 0.55))}
            filter={`url(#${p}-rimblur)`}
          />
        ) : null}

        {/* rim strip reflection */}
        {showReflections && rimLight ? (
          <g filter={`url(#${p}-rimblur)`} opacity={rimOp}>
            <rect x={rimX} y={rimY} width={rimW} height={rimH} rx={rimW / 2.4} fill={`url(#${p}-rimv)`} />
          </g>
        ) : null}

        {/* edge falloff and translation plate */}
        <rect x="80" y="84" width="140" height="440" fill={`url(#${p}-edge)`} opacity={edgeShadeOp} />
      </g>

      {/* edge tint line */}
      <path
        d={rimRight ? "M209 206v252" : "M91 206v252"}
        stroke={rimTint}
        strokeWidth={edgeWidth}
        strokeLinecap="round"
        opacity={edgeTintOp}
        filter={`url(#${p}-rimblur)`}
      />

      {/* label band */}
      {layers.label ? (
        <g>
          <rect x="84" y="270" width="132" height="112" fill={rgba("#101012", 0.32)} stroke={`url(#${p}-gold)`} />
          <rect
            x="90"
            y="276"
            width="120"
            height="100"
            fill={keyTint}
            opacity={clamp01(keyI * 0.06 + domeI * 0.05)}
          />
          <rect x="114" y="312" width="72" height="3" fill={`url(#${p}-gold)`} />
          <rect x="128" y="326" width="44" height="2" fill={`url(#${p}-gold)`} />
          <rect x="139" y="342" width="22" height="1.5" fill="#b08d4a" opacity="0.7" />
          <rect
            x={rimRight ? 196 : 90}
            y="270"
            width="7"
            height="112"
            fill={rimTint}
            opacity={clamp01(rimI * 0.22)}
            filter={`url(#${p}-rimblur)`}
          />
        </g>
      ) : null}

      {/* label edges layered over the reflections */}
      <path
        d="M84 270h132v112H84z"
        fill="none"
        stroke={rgba(mixHex("#d9b66e", keyTint, 0.35), 0.75)}
        strokeWidth="0.8"
      />

      {guides && keyLight ? (
        <g pointerEvents="none">
          <rect
            x={keyX - 3}
            y={keyY - 3}
            width={keyW + 6}
            height={keyH + 6}
            fill="none"
            stroke="var(--st-accent)"
            strokeOpacity="0.9"
            strokeWidth="0.8"
          />
          <KeyCorner x={keyX - 3} y={keyY - 3} size={5} />
          <KeyCorner x={keyX + keyW + 3} y={keyY - 3} size={5} flipX />
          <KeyCorner x={keyX - 3} y={keyY + keyH + 3} size={5} flipY />
          <KeyCorner x={keyX + keyW + 3} y={keyY + keyH + 3} size={5} flipX flipY />
        </g>
      ) : null}
      {guides && rimLight ? (
        <rect
          x={rimX - 3}
          y={rimY - 2}
          width={rimW + 6}
          height={rimH + 4}
          fill="none"
          stroke="var(--st-accent)"
          strokeOpacity="0.55"
          strokeWidth="0.7"
          strokeDasharray="3 2"
        />
      ) : null}
    </g>
  )
}

function KeyCorner({
  x,
  y,
  size,
  flipX,
  flipY,
}: {
  x: number
  y: number
  size: number
  flipX?: boolean
  flipY?: boolean
}) {
  const dx = flipX ? -size : size
  const dy = flipY ? -size : size
  return (
    <path
      d={`M${x + dx} ${y}h${-dx}M${x} ${y}v${dy}`}
      stroke="var(--st-accent)"
      strokeWidth="1.6"
      fill="none"
    />
  )
}

/* ── full render scene (render / camera / A-B) ────────────── */

export function RenderScene({
  look,
  prefix,
  view = "render",
  abCompare = false,
  abPos = 50,
  stage = "render",
  framing,
}: {
  look: StageLook
  prefix: string
  view?: "render" | "camera"
  abCompare?: boolean
  abPos?: number
  stage?: "render" | "composite"
  framing?: CameraFraming
}) {
  const p = prefix
  const camera = view === "camera"
  const { settings, sampleProgress, falseColor, zoneSystem, layers } = look
  const brightness = Math.pow(2, settings.exposure).toFixed(3)
  const filterAfter = `${TONE_FILTER[settings.tone]} brightness(${brightness})`
  const frame = framing ?? DEFAULT_CAMERA_FRAMING
  const frameScale = framingScale(frame)
  // The camera view starts on its own 85 mm crop around the bottle; the render view starts at 1:1.
  const baseScale = camera ? 1.34 : 1
  const centerY = camera ? 203 : 260
  const shiftX = -frame.panX * 1.4
  const shiftY = -frame.panY * 4.6
  const transform = `translate(${150 + shiftX} ${260 + shiftY}) rotate(${frame.roll}) scale(${(
    baseScale * frameScale
  ).toFixed(4)}) translate(-150 -${centerY})`
  const splitX = clamp(abPos, 0, 100) * 3
  const grain = layers.grain
    ? clamp01(settings.grain * (0.35 + (1 - sampleProgress) * 0.65) * 0.95 + (1 - sampleProgress) * 0.05)
    : 0
  const showGuides = camera || stage === "composite"

  const art = (artPrefix: string) => (
    <g transform={transform}>
      <BottleArt look={look} prefix={artPrefix} guides={showGuides} />
    </g>
  )

  return (
    <svg
      viewBox="0 0 300 520"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      role="img"
      aria-label="Dark glass bottle rendered with the current studio lights"
    >
      <defs>
        <linearGradient id={`${p}-falsecolor`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#000004" />
          <stop offset="0.18" stopColor="#320a5e" />
          <stop offset="0.36" stopColor="#7a1c6d" />
          <stop offset="0.52" stopColor="#bc3754" />
          <stop offset="0.66" stopColor="#e85c24" />
          <stop offset="0.78" stopColor="#f9a119" />
          <stop offset="0.9" stopColor="#fcfdbf" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <clipPath id={`${p}-left`}>
          <rect x="0" y="0" width={splitX} height="520" />
        </clipPath>
        <clipPath id={`${p}-right`}>
          <rect x={splitX} y="0" width={300 - splitX} height="520" />
        </clipPath>
      </defs>

      {abCompare ? (
        <>
          <g clipPath={`url(#${p}-left)`} style={{ filter: "saturate(0.25) brightness(0.7) contrast(0.9)" }}>
            {art(`${p}-a`)}
          </g>
          <g clipPath={`url(#${p}-right)`} style={{ filter: filterAfter }}>
            {art(`${p}-b`)}
          </g>
        </>
      ) : (
        <g style={{ filter: zoneSystem ? "grayscale(1) contrast(1.4) brightness(1.05)" : filterAfter }}>
          {art(p)}
        </g>
      )}

      {!camera ? <GrainOverlay prefix={`${p}-b`} opacity={grain} /> : null}

      {zoneSystem ? <ZoneWedge prefix={p} /> : null}
      {falseColor ? <FalseColorOverlay prefix={p} /> : null}
      {camera ? <CameraOverlay prefix={p} lens={frame.lens} /> : null}
      {!camera && frame.guides ? <FrameOverlay lens={frame.lens} distance={frame.distance} /> : null}
    </svg>
  )
}

function FrameOverlay({ lens, distance }: { lens: number; distance: number }) {
  const label = `FRAME · ${lens} mm · ${distance} cm`
  return (
    <g pointerEvents="none">
      <g stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.5">
        <path d="M100 0v520M200 0v520M0 173h300M0 347h300" />
      </g>
      <g stroke="var(--st-accent)" strokeWidth="1.1" fill="none" strokeOpacity="0.9">
        <path d="M24 46V24h22M276 46V24h-22M24 474v22h22M276 474v22h-22" />
      </g>
      <rect
        x="24"
        y="24"
        width="252"
        height="472"
        fill="none"
        stroke="var(--st-accent)"
        strokeOpacity="0.4"
        strokeWidth="0.6"
        strokeDasharray="4 3"
      />
      <path d="M150 250v20M140 260h20" stroke="var(--st-accent)" strokeWidth="0.7" strokeOpacity="0.75" />
      <g fontFamily="var(--font-inter), sans-serif">
        <rect x="30" y="30" width={26 + label.length * 3.5} height="15" fill="#000000" opacity="0.55" />
        <circle cx="38" cy="37.5" r="2.4" fill="var(--st-accent)" />
        <text x="45" y="40.5" fontSize="7" fill="#f1f1f1">
          {label}
        </text>
      </g>
    </g>
  )
}

function ZoneWedge({ prefix }: { prefix: string }) {
  const steps = 10
  return (
    <g pointerEvents="none">
      {Array.from({ length: steps }, (_, i) => {
        const v = Math.round((i / (steps - 1)) * 255)
        return (
          <rect
            key={i}
            x={10 + i * 11}
            y="500"
            width="10"
            height="8"
            fill={`rgb(${v} ${v} ${v})`}
            stroke="#000000"
            strokeOpacity="0.6"
            strokeWidth="0.4"
          />
        )
      })}
      <text x="10" y="495" fontSize="6.5" fill="#d6d6d6" fontFamily="var(--font-inter), sans-serif">
        Zone 0
      </text>
      <text x="131" y="495" fontSize="6.5" fill="#d6d6d6" textAnchor="end" fontFamily="var(--font-inter), sans-serif">
        Zone X
      </text>
    </g>
  )
}

function FalseColorOverlay({ prefix }: { prefix: string }) {
  return (
    <g pointerEvents="none">
      <rect
        x="0"
        y="0"
        width="300"
        height="520"
        fill={`url(#${prefix}-falsecolor)`}
        opacity="0.86"
        style={{ mixBlendMode: "color" }}
      />
      {Array.from({ length: 8 }, (_, i) => {
        const colors = ["#000004", "#320a5e", "#7a1c6d", "#bc3754", "#e85c24", "#f9a119", "#fcfdbf", "#ffffff"]
        return (
          <rect
            key={i}
            x="286"
            y={470 - i * 10}
            width="7"
            height="9"
            fill={colors[i]}
            stroke="#000000"
            strokeOpacity="0.5"
            strokeWidth="0.4"
          />
        )
      })}
      <text
        x="283"
        y="512"
        fontSize="6"
        fill="#d6d6d6"
        textAnchor="end"
        fontFamily="var(--font-inter), sans-serif"
      >
        EV
      </text>
    </g>
  )
}

function CameraOverlay({ prefix, lens }: { prefix: string; lens: number }) {
  return (
    <g pointerEvents="none">
      <g stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.6">
        <path d="M112 0v520M188 0v520" />
        <path d="M0 173h300M0 347h300" />
      </g>
      <g stroke="var(--st-accent)" strokeWidth="1.1" fill="none" strokeOpacity="0.9">
        <path d="M22 48V22h26M278 48V22h-26M22 472v26h26M278 472v26h-26" />
      </g>
      <rect x="22" y="22" width="256" height="476" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.6" />
      <g fontFamily="var(--font-inter), sans-serif">
        <rect x="28" y="30" width={66 + String(lens).length * 5} height="16" fill="#000000" opacity="0.55" />
        <circle cx="37" cy="38" r="3" fill="var(--st-accent)" />
        <text x="44" y="41" fontSize="7.5" fill="#f1f1f1">
          {`CAM A · ${lens} mm`}
        </text>
        <rect x="190" y="478" width="82" height="16" fill="#000000" opacity="0.55" />
        <text x="266" y="489" fontSize="7.5" fill="#cfcfcf" textAnchor="end">
          f/4 · 1/125 · ISO 100
        </text>
      </g>
      <path
        d="M150 252v16M142 260h16"
        stroke="var(--st-accent)"
        strokeWidth="0.8"
        opacity="0.85"
      />
    </g>
  )
}

/* ── 360 dome environment view ────────────────────────────── */

export function DomeScene({
  look,
  prefix: p,
  selectedId,
}: {
  look: StageLook
  prefix: string
  selectedId: string
}) {
  const visible = look.lights.filter((l) => l.visible)
  return (
    <svg
      viewBox="0 0 300 520"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      role="img"
      aria-label="360 dome environment map with the scene lights wrapped around the product"
    >
      <defs>
        <radialGradient id={`${p}-sky`} cx="0.5" cy="0.36" r="0.78">
          <stop offset="0" stopColor="#1d2333" />
          <stop offset="0.5" stopColor="#0d0f15" />
          <stop offset="1" stopColor="#040405" />
        </radialGradient>
        <radialGradient id={`${p}-floor`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#25262c" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#15161a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#050506" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="300" height="520" fill={`url(#${p}-sky)`} />

      {/* dome grid */}
      <g fill="none" stroke="#7d8aa6" strokeOpacity="0.22" strokeWidth="0.6">
        <path d="M -18 404 A 190 236 0 0 1 318 404" />
        <ellipse cx="150" cy="404" rx="190" ry="206" strokeOpacity="0.16" />
        <ellipse cx="150" cy="404" rx="128" ry="206" strokeOpacity="0.12" />
        <ellipse cx="150" cy="404" rx="64" ry="206" strokeOpacity="0.1" />
        <path d="M -32 404 A 96 40 0 0 1 332 404" strokeOpacity="0.12" />
        <ellipse cx="150" cy="404" rx="184" ry="46" strokeOpacity="0.22" />
        <ellipse cx="150" cy="308" rx="156" ry="34" strokeOpacity="0.14" />
        <ellipse cx="150" cy="214" rx="104" ry="22" strokeOpacity="0.1" />
        <path d="M150 404V172" strokeOpacity="0.12" />
      </g>

      {/* horizon floor */}
      <ellipse cx="150" cy="468" rx="176" ry="52" fill={`url(#${p}-floor)`} />

      {/* product silhouette */}
      <ellipse cx="150" cy="458" rx="54" ry="9" fill="#000000" opacity="0.6" />
      <g transform="translate(102 293) scale(0.32)">
        <rect x="124" y="28" width="52" height="62" rx="4" fill="#3a3020" />
        <path d={BODY_PATH} fill="#0c0d10" stroke="#4d5566" strokeWidth="1.6" />
      </g>

      {/* lights projected onto the dome */}
      {visible.map((light) => {
        const tint = roleLight([light], light.kind)?.tint ?? "#ffffff"
        const intensity = roleLight([light], light.kind)?.intensity ?? 0.2
        const cx = 150 + (light.mapX - 0.5) * 284
        const cy = 86 + light.mapY * 296
        const r = clamp(9 + light.size * 7, 11, 34) * (light.kind === "360 Dome" ? 1.25 : 1)
        const selected = light.id === selectedId
        return (
          <g key={light.id}>
            <circle cx={cx} cy={cy} r={r * 1.9} fill={tint} opacity={0.08 + intensity * 0.14} style={{ filter: "blur(7px)" }} />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={tint}
              opacity={clamp(0.28 + intensity * 0.72, 0, 1)}
              style={{ filter: "blur(1px)" }}
            />
            <circle cx={cx} cy={cy} r={r * 0.5} fill="#ffffff" opacity={clamp(intensity * 0.7, 0, 0.8)} />
            {selected ? (
              <circle
                cx={cx}
                cy={cy}
                r={r + 6}
                fill="none"
                stroke="var(--st-accent)"
                strokeWidth="1"
                strokeDasharray="3 2.4"
              />
            ) : null}
            <text
              x={cx}
              y={cy + r + 12}
              fontSize="6.5"
              textAnchor="middle"
              fill={selected ? "#f2c078" : "#9aa6bd"}
              fontFamily="var(--font-inter), sans-serif"
            >
              {light.name}
            </text>
          </g>
        )
      })}

      <g fontFamily="var(--font-inter), sans-serif">
        <rect x="12" y="12" width="120" height="17" fill="#000000" opacity="0.5" />
        <text x="19" y="24" fontSize="7.5" fill="#d6d6d6">
          360 dome · environment wrap
        </text>
        <text x="288" y="506" fontSize="7" fill="#939393" textAnchor="end">
          N ↑ · {visible.length} active lights
        </text>
      </g>
    </svg>
  )
}

/* ── AI 3D depth mesh view ────────────────────────────────── */

export function Ai3dScene({ look, prefix: p }: { look: StageLook; prefix: string }) {
  const key = roleLight(look.lights.filter((l) => l.visible), "Card")
  const tint = key?.tint ?? "#b9d0ff"
  const scanLines = Array.from({ length: 30 }, (_, i) => 104 + i * 13)
  const verticals = Array.from({ length: 12 }, (_, i) => 94 + i * 10)
  return (
    <svg
      viewBox="0 0 300 520"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      role="img"
      aria-label="AI 3D depth mesh preview of the product being scanned"
    >
      <defs>
        <clipPath id={`${p}-clip`}>
          <path d={BODY_PATH} />
        </clipPath>
        <linearGradient id={`${p}-scan`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb6ff" stopOpacity="0" />
          <stop offset="0.75" stopColor="#a9c8ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* studio mesh floor */}
      <g stroke="#4a5d84" strokeOpacity="0.3" strokeWidth="0.5">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${400 + i * 14}H300`} opacity={0.65 - i * 0.05} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={`v${i}`} d={`M${-80 + i * 38} 400L${150 + (i - 6) * 22} 520`} opacity={0.35} />
        ))}
      </g>

      {/* product depth mesh */}
      <path d={BODY_PATH} fill={rgba(tint, 0.08)} stroke={tint} strokeWidth="1" strokeOpacity="0.9" />
      <g clipPath={`url(#${p}-clip)`} stroke={tint} fill="none">
        {scanLines.map((y, i) => (
          <path key={`l${i}`} d={`M84 ${y}Q150 ${y + (i % 2 === 0 ? 5 : -5)} 216 ${y}`} strokeOpacity="0.34" strokeWidth="0.5" />
        ))}
        {verticals.map((x, i) => (
          <path key={`m${i}`} d={`M${x} 88V508`} strokeOpacity="0.2" strokeWidth="0.5" />
        ))}
      </g>
      <rect x="124" y="28" width="52" height="62" rx="4" fill={rgba(tint, 0.1)} stroke={tint} strokeOpacity="0.85" strokeWidth="0.9" />
      <rect x="84" y="270" width="132" height="112" fill="none" stroke={tint} strokeOpacity="0.45" strokeWidth="0.7" strokeDasharray="4 3" />
      <ellipse cx="150" cy="484" rx="138" ry="22" fill="none" stroke={tint} strokeOpacity="0.3" strokeWidth="0.6" strokeDasharray="5 4" />

      {/* scanning beam */}
      <g className="st-scan">
        <rect x="0" y="0" width="300" height="26" fill={`url(#${p}-scan)`} opacity="0.55" />
        <rect x="0" y="25" width="300" height="1.2" fill="#dbe8ff" opacity="0.85" />
      </g>

      <g fontFamily="var(--font-inter), sans-serif">
        <rect x="12" y="12" width="112" height="17" fill="#000000" opacity="0.55" />
        <circle cx="21" cy="20.5" r="3" fill="var(--st-accent)" />
        <text x="28" y="23.5" fontSize="7.5" fill="#e8eefc">
          AI 3D · depth scan
        </text>
        <g fontSize="7" fill="#a8b4ca">
          <text x="16" y="352">
            MESH 48.2k tris
          </text>
          <text x="16" y="364">
            DEPTH 2.5D · 94% conf
          </text>
          <text x="16" y="376">
            ALBEDO {mixHex(tint, "#ffffff", 0.4).toUpperCase()}
          </text>
        </g>
        <g>
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x="16"
              y={392 + i * 5}
              width={52 - i * 5}
              height="4"
              fill={mixHex("#243050", tint, 0.25 + i * 0.09)}
              opacity="0.85"
            />
          ))}
        </g>
      </g>
    </svg>
  )
}
