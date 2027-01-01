"use client"

import { IconButton } from "./primitives"
import type { LightKind, PaintMode, ToolId } from "./types"

const TOOL_BUTTONS: { id: ToolId; icon: Parameters<typeof IconButton>[0]["icon"]; label: string; title: string }[] = [
  { id: "select", icon: "select", label: "Select", title: "Select (V)" },
  { id: "move", icon: "move", label: "Move light", title: "Move light (G)" },
  { id: "scale", icon: "scale", label: "Scale light", title: "Scale light (S)" },
  { id: "rotate", icon: "rotate", label: "Rotate light", title: "Rotate light (R)" },
  { id: "place", icon: "place", label: "Place on product", title: "Place on product (F)" },
]

const ADD_BUTTONS: { kind: LightKind; icon: Parameters<typeof IconButton>[0]["icon"]; label: string }[] = [
  { kind: "Core", icon: "addcore", label: "Add Core light" },
  { kind: "Card", icon: "addcard", label: "Add Card light" },
  { kind: "Form", icon: "addform", label: "Add Form light" },
  { kind: "360 Dome", icon: "adddome", label: "Add 360 Dome light" },
]

export function IconRail({
  tool,
  onTool,
  paintMode,
  onBrush,
  falseColor,
  onFalseColor,
  isolate,
  onToggleIsolate,
  onResetLight,
  onAdd,
}: {
  tool: ToolId
  onTool: (tool: ToolId) => void
  paintMode: PaintMode | null
  onBrush: () => void
  falseColor: boolean
  onFalseColor: () => void
  isolate: boolean
  onToggleIsolate: () => void
  onResetLight: () => void
  onAdd: (kind: LightKind) => void
}) {
  return (
    <aside
      aria-label="Studio tools"
      className="hidden w-[36px] flex-none flex-col items-center gap-[3px] bg-[var(--st-bar)] pt-[4px] sm:flex"
    >
      {TOOL_BUTTONS.map((b) => (
        <IconButton
          key={b.id}
          icon={b.icon}
          label={b.label}
          title={b.title}
          size={30}
          active={tool === b.id && paintMode === null}
          onClick={() => onTool(b.id)}
        />
      ))}
      <RailDivider />
      {ADD_BUTTONS.map((b) => (
        <IconButton key={b.kind} icon={b.icon} label={b.label} title={b.label} size={30} onClick={() => onAdd(b.kind)} />
      ))}
      <RailDivider />
      <IconButton
        icon="brush"
        label="Light brush"
        title="Light brush — paint reflections (B)"
        size={30}
        active={paintMode !== null}
        onClick={onBrush}
      />
      <IconButton
        icon="falsecolor"
        label="False color"
        title="False color (C)"
        size={30}
        active={falseColor}
        onClick={onFalseColor}
      />
      <IconButton
        icon="isolate"
        label="Isolate light"
        title="Isolate selected light"
        size={30}
        active={isolate}
        onClick={onToggleIsolate}
      />
      <IconButton icon="reset" label="Reset light" title="Reset selected light" size={30} onClick={onResetLight} />
    </aside>
  )
}

function RailDivider() {
  return <span aria-hidden className="my-[3px] h-px w-[24px] flex-none bg-[var(--st-deep)]" />
}
