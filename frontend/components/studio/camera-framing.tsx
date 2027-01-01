"use client"

import { cn } from "@/lib/utils"
import { CheckField, SliderRow, TextButton } from "./primitives"
import { SvgIcon } from "./icons"
import { FRAMING_PRESETS, FRAMING_RANGES, framingScale } from "./data"
import type { CameraFraming, FramingPresetId } from "./types"

const noop = () => {}

function lensClass(lens: number) {
  if (lens < 40) return "Wide"
  if (lens < 70) return "Standard"
  if (lens < 110) return "Short tele"
  return "Tele"
}

export function CameraFramingPanel({
  framing,
  onFraming,
  onReset,
  onPreset,
  onClose,
  className,
}: {
  framing: CameraFraming
  onFraming: (patch: Partial<CameraFraming>) => void
  onReset: () => void
  onPreset: (id: FramingPresetId) => void
  onClose: () => void
  className?: string
}) {
  const scale = framingScale(framing)
  const activePreset = FRAMING_PRESETS.find(
    (preset) =>
      preset.framing.lens === framing.lens &&
      preset.framing.distance === framing.distance &&
      preset.framing.panX === framing.panX &&
      preset.framing.panY === framing.panY &&
      preset.framing.roll === framing.roll,
  )
  const panned = framing.panX !== 0 || framing.panY !== 0
  const rolled = framing.roll !== 0
  const locked = framing.locked

  return (
    <div
      id="st-framing-panel"
      data-stage-ui
      role="group"
      aria-label="Camera framing"
      className={cn(
        "w-[264px] max-w-[calc(100%-20px)] border border-[var(--st-ink)] bg-[#202022]/95 shadow-[0_10px_24px_rgba(0,0,0,0.55)] backdrop-blur-[2px]",
        className,
      )}
    >
      <div className="flex h-[26px] items-center gap-[6px] border-b border-[var(--st-deep)] pl-[8px] pr-[4px]">
        <SvgIcon name="camera" size={12} className="flex-none text-[var(--st-text-2)]" />
        <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.14em] text-[var(--st-text-2)]">
          Camera framing
        </span>
        <span className="ml-auto whitespace-nowrap font-mono text-[10px] tabular-nums text-[var(--st-faint)]">
          {framing.lens} mm · {scale.toFixed(2)}×
        </span>
        <button
          type="button"
          className="st-headbtn flex-none"
          aria-label={locked ? "Unlock camera framing" : "Lock camera framing"}
          aria-pressed={locked}
          title={locked ? "Unlock framing" : "Lock framing"}
          data-active={locked ? "true" : undefined}
          onClick={() => onFraming({ locked: !locked })}
        >
          <SvgIcon name={locked ? "lock" : "unlock"} size={11} />
        </button>
        <button
          type="button"
          className="st-headbtn flex-none"
          aria-label="Reset camera framing"
          title={locked ? "Framing is locked" : "Reset framing"}
          disabled={locked}
          onClick={onReset}
        >
          <SvgIcon name="reset" size={11} />
        </button>
        <button
          type="button"
          className="st-headbtn flex-none"
          aria-label="Hide camera framing"
          title="Hide framing controls"
          onClick={onClose}
        >
          <SvgIcon name="close" size={10} />
        </button>
      </div>

      <div className="px-[8px] pb-[7px] pt-[7px]">
        <div role="group" aria-label="Framing presets" className="grid grid-cols-4 gap-[3px]">
          {FRAMING_PRESETS.map((preset) => (
            <TextButton
              key={preset.id}
              active={activePreset?.id === preset.id}
              disabled={locked}
              onClick={() => onPreset(preset.id)}
              title={locked ? "Framing is locked" : preset.hint}
              className="justify-center"
            >
              {preset.label}
            </TextButton>
          ))}
        </div>

        <div className="mt-[7px] flex flex-col gap-[2px]">
          <SliderRow
            def={FRAMING_RANGES.lens}
            value={framing.lens}
            disabled={locked}
            onChange={(lens) => onFraming({ lens })}
            onEditStart={noop}
            resetValue={FRAMING_RANGES.lens.defaultValue}
          />
          <SliderRow
            def={FRAMING_RANGES.distance}
            value={framing.distance}
            disabled={locked}
            onChange={(distance) => onFraming({ distance })}
            onEditStart={noop}
            resetValue={FRAMING_RANGES.distance.defaultValue}
          />
          <SliderRow
            def={FRAMING_RANGES.panX}
            value={framing.panX}
            disabled={locked}
            onChange={(panX) => onFraming({ panX })}
            onEditStart={noop}
            resetValue={0}
          />
          <SliderRow
            def={FRAMING_RANGES.panY}
            value={framing.panY}
            disabled={locked}
            onChange={(panY) => onFraming({ panY })}
            onEditStart={noop}
            resetValue={0}
          />
          <SliderRow
            def={FRAMING_RANGES.roll}
            value={framing.roll}
            disabled={locked}
            onChange={(roll) => onFraming({ roll })}
            onEditStart={noop}
            resetValue={0}
          />
        </div>
      </div>

      <div className="flex h-[26px] items-center gap-[8px] border-t border-[var(--st-deep)] px-[8px]">
        <CheckField
          label="Frame guides"
          checked={framing.guides}
          onChange={(guides) => onFraming({ guides })}
          onEditStart={noop}
        />
        <span className="ml-auto whitespace-nowrap text-[10px] text-[var(--st-faint)]">
          {locked ? "Locked · " : ""}
          {lensClass(framing.lens)}
          {panned && !activePreset ? " · panned" : ""}
          {rolled ? ` · ${framing.roll > 0 ? "+" : ""}${framing.roll.toFixed(1)}°` : ""}
        </span>
      </div>
    </div>
  )
}
