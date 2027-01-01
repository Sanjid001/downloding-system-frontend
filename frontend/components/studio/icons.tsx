const PATHS = {
  save: ["M2 2h10l2 2v10H2z", "M5 2v4h5V2", "M4 14V9h8v5"],
  duplicate: ["M5 5h9v9H5z", "M2 11V2h9"],
  trash: ["M3 4h10", "M6 4V2h4v2", "M5 4l1 10h4l1-10"],
  play: ["M4 2l9 6-9 6z"],
  pause: ["M4 2v12", "M12 2v12"],
  camera: ["M2 5h3l1-2h4l1 2h3v8H2z", "M8 6.5a2.5 2.5 0 1 0 .1 0z"],
  ab: ["M2 3h12v10H2z", "M8 1v14"],
  falsecolor: ["M2 3h12v10H2z", "M6 3v10", "M10 3v10"],
  zones: ["M2 11h3v2H2z", "M6.5 7h3v6h-3z", "M11 3h3v10h-3z"],
  brush: ["M10 2l4 4-6 6-4-4z", "M4 8c-2 1-1 4-3 6 3 0 5-1 6-3"],
  paintlight: [
    "M8 5.2a2.8 2.8 0 1 0 .1 0z",
    "M8 1v2.2",
    "M8 12.8V15",
    "M1 8h2.2",
    "M12.8 8H15",
    "M3.1 3.1l1.6 1.6",
    "M11.3 11.3l1.6 1.6",
    "M12.9 3.1l-1.6 1.6",
    "M4.7 11.3l-1.6 1.6",
  ],
  paintshadow: ["M10 2a6 6 0 1 0 4 10 5 5 0 0 1-4-10z"],
  select: ["M4 2l8 6-4 1-2 4z"],
  move: ["M8 1v14", "M1 8h14", "M6 3l2-2 2 2", "M6 13l2 2 2-2", "M3 6L1 8l2 2", "M13 6l2 2-2 2"],
  scale: ["M2 7V2h5", "M14 9v5h-5", "M2 2l4.5 4.5", "M14 14l-4.5-4.5"],
  rotate: ["M13 8a5 5 0 1 1-1.6-3.7", "M13 2v3h-3", "M8 6.8a1.2 1.2 0 1 0 .1 0z"],
  place: ["M8 2a6 6 0 1 0 .1 0z", "M8 0v4", "M8 12v4", "M0 8h4", "M12 8h4"],
  addcore: ["M3 4h10v8H3z", "M5 6h6v4H5z"],
  addcard: ["M2 6h12", "M4 9v3", "M8 9v4", "M12 9v3", "M2 3h12v3H2z"],
  addform: ["M2 12C3 5 13 5 14 12", "M2 12h12", "M8 7v5"],
  adddome: ["M2 11a6 6 0 0 1 12 0", "M2 11c2 3 10 3 12 0", "M8 5v8"],
  isolate: ["M8 3a5 5 0 1 0 .1 0z", "M8 6.5a1.5 1.5 0 1 0 .1 0z"],
  reset: ["M4 5a5 5 0 1 1-1 4", "M4 2v3h3"],
  redo: ["M12 5a5 5 0 1 0 1 4", "M12 2v3H9"],
  undo: ["M4 5a5 5 0 1 1-1 4", "M4 2v3h3"],
  settings: [
    "M6.5 2h3l.4 1.7 1.5.9 1.6-.7 1.5 2.6-1.2 1.2v1.6l1.2 1.2-1.5 2.6-1.6-.7-1.5.9L9.5 14h-3l-.4-1.7-1.5-.9-1.6.7L1.5 9.5l1.2-1.2V6.7L1.5 5.5 3 2.9l1.6.7 1.5-.9z",
    "M8 5.6a2.4 2.4 0 1 0 .1 0z",
  ],
  refresh: [
    "M13 3v3h-3",
    "M3 13v-3h3",
    "M4.4 6a4.5 4.5 0 0 1 7.7-1.5L13 6",
    "M11.6 10a4.5 4.5 0 0 1-7.7 1.5L3 10",
  ],
  env: ["M1 5.6C3 4.2 5.2 3.6 8 3.6s5 .6 7 2v4.8c-2 1.4-4.2 2-7 2s-5-.6-7-2z", "M1 8h14", "M5.4 4v8", "M10.6 4v8"],
  grid: ["M2 2h12v12H2z", "M2 6h12", "M2 10h12", "M6 2v12", "M10 2v12"],
  motion: ["M2 5h7", "M2 8h10", "M2 11h6", "M12 8l2.5-2.5", "M12 8l2.5 2.5"],
  chevrondown: ["M4 6l4 4 4-4"],
  sun: ["M8 4.6a3.4 3.4 0 1 0 .1 0z", "M8 1v1.6", "M8 13.4V15", "M1 8h1.6", "M13.4 8H15", "M3 3l1.1 1.1", "M11.9 11.9L13 13", "M13 3l-1.1 1.1", "M4.1 11.9L3 13"],
  plus: ["M8 3v10", "M3 8h10"],
  eye: ["M1 8c3-5 11-5 14 0-3 5-11 5-14 0z", "M8 6.5a1.5 1.5 0 1 0 .1 0z"],
  eyeoff: [
    "M2 2l12 12",
    "M6.2 3.7A7.2 7.2 0 0 1 15 8a11.4 11.4 0 0 1-2.5 2.9",
    "M9.8 12.3A7.2 7.2 0 0 1 1 8a11.4 11.4 0 0 1 2.3-2.8",
    "M6.5 6.5a2.1 2.1 0 0 0 3 3",
  ],
  lock: ["M4 7h8v7H4z", "M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7"],
  unlock: ["M4 7h8v7H4z", "M5.5 7V4.5a2.5 2.5 0 0 1 4.8-1"],
  close: ["M4 4l8 8", "M12 4l-8 8"],
  collapse: ["M2 3h12v10H2z", "M6 3v10"],
  restore: ["M2 3h12v10H2z", "M10 3v10"],
  caretsm: ["M4 6l4 4 4-4"],
  chevronright: ["M6 4l4 4-4 4"],
  search: ["M7 1.5a5.5 5.5 0 1 0 .1 0z", "M11 11l3.5 3.5"],
  fullscreen: ["M2 6V2h4", "M14 6V2h-4", "M2 10v4h4", "M14 10v4h-4"],
  check: ["M3 8.5l3.2 3.2L13 4.5"],
  edit: ["M3 13l1-3 7-7 2 2-7 7z", "M9.5 4.5l2 2"],
  cube: ["M8 1.5l5.5 3v7L8 14.5l-5.5-3v-7z", "M2.5 4.5L8 7.5l5.5-3", "M8 7.5v7"],
  film: ["M2 3h12v10H2z", "M5 3v10", "M11 3v10", "M2 6h3", "M2 10h3", "M11 6h3", "M11 10h3"],
  layers: ["M8 2l6 3-6 3-6-3z", "M2 8l6 3 6-3", "M2 11l6 3 6-3"],
  spark: ["M8 1l1.7 4.8L14.5 7.5l-4.8 1.7L8 14l-1.7-4.8L1.5 7.5l4.8-1.7z"],
} as const

export type IconName = keyof typeof PATHS

const FILLED = new Set<IconName>(["play", "pause"])

export function SvgIcon({
  name,
  size = 16,
  strokeWidth = 1.3,
  className,
}: {
  name: IconName
  size?: number
  strokeWidth?: number
  className?: string
}) {
  const filled = FILLED.has(name)
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
    >
      {PATHS[name].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
