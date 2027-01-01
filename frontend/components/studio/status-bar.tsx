"use client"

import type { ToolId } from "./types"

const TOOL_LABEL: Record<ToolId, string> = {
  select: "Select",
  move: "Move",
  scale: "Scale",
  rotate: "Rotate",
  place: "Place on product",
}

export function StatusBar({
  tool,
  liveRender,
  samples,
  target,
  message,
}: {
  tool: ToolId
  liveRender: boolean
  samples: number
  target: number
  message: string
}) {
  const rendering = liveRender && samples < target
  const status = rendering ? `Rendering ${samples}/${target}` : liveRender ? "Live" : "Paused"
  return (
    <footer className="flex h-[22px] flex-none items-center justify-between gap-[10px] bg-[var(--st-chrome)] px-[10px] text-[#9a9a9a]">
      <span className="flex min-w-0 items-center gap-[8px]">
        <span className="hidden whitespace-nowrap md:inline">
          G move · S scale · R rotate · F place on product · Shift precision · Del delete
        </span>
        <span className="whitespace-nowrap text-[var(--st-faint)] md:hidden">{TOOL_LABEL[tool]} tool</span>
        {message ? (
          <span className="hidden truncate text-[var(--st-text-2)] lg:inline" role="status" aria-live="polite">
            {message}
          </span>
        ) : null}
      </span>
      <span className="flex flex-none items-center gap-[8px] whitespace-nowrap">
        <span className="hidden items-center gap-[5px] sm:flex">
          <span
            aria-hidden
            className="h-[5px] w-[5px] rounded-full"
            style={{ background: rendering ? "var(--st-accent)" : liveRender ? "#7fc98a" : "#6d6d6d" }}
          />
          {status}
        </span>
        <span>Memory 2.4 GB · Ready</span>
      </span>
    </footer>
  )
}
