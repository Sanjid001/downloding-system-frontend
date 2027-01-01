"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { SvgIcon, type IconName } from "./icons"
import { clamp, clamp01, formatValue, quantizeValue } from "./data"
import type { RangeDef } from "./types"

/* ── buttons ──────────────────────────────────────────────── */

export function IconButton({
  icon,
  label,
  active,
  onClick,
  size = 28,
  iconSize = 16,
  className,
  disabled,
  title,
}: {
  icon: IconName
  label: string
  active?: boolean
  onClick?: () => void
  size?: number
  iconSize?: number
  className?: string
  disabled?: boolean
  title?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={title ?? label}
      aria-pressed={active === undefined ? undefined : active}
      data-active={active ? "true" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn("st-iconbtn", className)}
      style={{ width: size, height: size }}
    >
      <SvgIcon name={icon} size={iconSize} />
    </button>
  )
}

export function TextButton({
  icon,
  iconSize = 13,
  children,
  active,
  onClick,
  title,
  className,
  disabled,
}: {
  icon?: IconName
  iconSize?: number
  children: ReactNode
  active?: boolean
  onClick?: () => void
  title?: string
  className?: string
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={active === undefined ? undefined : active}
      data-active={active ? "true" : undefined}
      disabled={disabled}
      onClick={onClick}
      title={title}
      className={cn("st-btn", className)}
    >
      {icon ? <SvgIcon name={icon} size={iconSize} /> : null}
      {children}
    </button>
  )
}

/* ── panel chrome ─────────────────────────────────────────── */

export function PanelHeader({
  title,
  meta,
  actions,
  collapsed,
  onCollapse,
  onClose,
}: {
  title: string
  meta?: ReactNode
  actions?: ReactNode
  collapsed?: boolean
  onCollapse?: () => void
  onClose?: () => void
}) {
  return (
    <div className="st-panelhead">
      <span className="truncate">{title}</span>
      <span className="st-panelhead-meta">
        {meta}
        {actions}
        {onCollapse ? (
          <button
            type="button"
            className="st-headbtn"
            aria-label={collapsed ? `Expand ${title}` : `Collapse ${title}`}
            title={collapsed ? "Expand" : "Collapse"}
            onClick={onCollapse}
          >
            <SvgIcon name={collapsed ? "chevronright" : "collapse"} size={12} />
          </button>
        ) : null}
        {onClose ? (
          <button type="button" className="st-headbtn" aria-label={`Close ${title}`} title="Close panel" onClick={onClose}>
            <SvgIcon name="close" size={10} />
          </button>
        ) : null}
      </span>
    </div>
  )
}

export function TabStrip<T extends string>({
  tabs,
  value,
  onChange,
  label,
  className,
}: {
  tabs: readonly { id: T; label: string }[]
  value: T
  onChange: (id: T) => void
  label: string
  className?: string
}) {
  return (
    <div role="tablist" aria-label={label} className={cn("st-tabs", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={value === tab.id}
          data-active={value === tab.id ? "true" : undefined}
          className="st-tab"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function SectionBar({ title, open, onToggle }: { title: string; open: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="st-section" aria-expanded={open} onClick={onToggle}>
      <span aria-hidden className="inline-block w-[8px] text-[8px] leading-none">
        {open ? "▼" : "▶"}
      </span>
      {title}
    </button>
  )
}

/* ── form fields ──────────────────────────────────────────── */

export function NumberField({
  label,
  def,
  value,
  onChange,
  onEditStart,
  disabled,
}: {
  label: string
  def: RangeDef
  value: number
  onChange: (v: number) => void
  onEditStart: () => void
  disabled?: boolean
}) {
  const [draft, setDraft] = useState<string | null>(null)

  const stepBy = (dir: number, mult = 1) => {
    if (disabled) return
    onEditStart()
    onChange(clamp(Number((value + def.step * dir * mult).toFixed(4)), def.min, def.max))
  }

  const commit = (raw: string) => {
    const parsed = Number.parseFloat(raw.replace(",", "."))
    if (Number.isFinite(parsed)) {
      onEditStart()
      onChange(clamp(Number((Math.round(parsed / def.step) * def.step).toFixed(4)), def.min, def.max))
    }
    setDraft(null)
  }

  return (
    <span className="st-numfield" data-disabled={disabled ? "true" : undefined}>
      <input
        aria-label={label}
        inputMode="decimal"
        disabled={disabled}
        value={draft ?? formatValue(value, def)}
        onFocus={(e) => {
          if (disabled) return
          onEditStart()
          setDraft(formatValue(value, def))
          e.currentTarget.select()
        }}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => {
          if (draft !== null) commit(e.currentTarget.value)
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === "Enter") {
            commit(e.currentTarget.value)
            e.currentTarget.blur()
          } else if (e.key === "Escape") {
            setDraft(null)
            e.currentTarget.blur()
          } else if (e.key === "ArrowUp") {
            e.preventDefault()
            setDraft(null)
            stepBy(1, e.shiftKey ? 10 : 1)
          } else if (e.key === "ArrowDown") {
            e.preventDefault()
            setDraft(null)
            stepBy(-1, e.shiftKey ? 10 : 1)
          }
        }}
      />
      <span className="st-steppers">
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Increase ${label}`}
          className="st-stepper"
          disabled={disabled}
          onClick={() => stepBy(1)}
        >
          <svg viewBox="0 0 6 4" aria-hidden="true">
            <path d="M0 4l3-4 3 4z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Decrease ${label}`}
          className="st-stepper"
          disabled={disabled}
          onClick={() => stepBy(-1)}
        >
          <svg viewBox="0 0 6 4" aria-hidden="true">
            <path d="M0 0l3 4 3-4z" fill="currentColor" />
          </svg>
        </button>
      </span>
    </span>
  )
}

export function SliderRow({
  label,
  def,
  value,
  onChange,
  onEditStart,
  resetValue,
  disabled,
  className,
}: {
  label?: string
  def: RangeDef
  value: number
  onChange: (v: number) => void
  onEditStart: () => void
  resetValue?: number
  disabled?: boolean
  className?: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const text = label ?? def.label
  const raw = clamp01((value - def.min) / (def.max - def.min))
  const ratio = def.track === "kelvin" ? raw : Math.max(0.02, raw)

  const setFromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    onChange(quantizeValue((clientX - rect.left) / rect.width, def))
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    e.preventDefault()
    onEditStart()
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus()
    setFromClientX(e.clientX)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    setFromClientX(e.clientX)
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    const mult = e.shiftKey ? 10 : 1
    let next: number
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = value + def.step * mult
        break
      case "ArrowLeft":
      case "ArrowDown":
        next = value - def.step * mult
        break
      case "PageUp":
        next = value + def.step * 10
        break
      case "PageDown":
        next = value - def.step * 10
        break
      case "Home":
        next = def.min
        break
      case "End":
        next = def.max
        break
      default:
        return
    }
    e.preventDefault()
    onEditStart()
    onChange(clamp(Number(next.toFixed(4)), def.min, def.max))
  }

  return (
    <div className={cn("flex h-[21px] flex-none items-center gap-[7px]", className)}>
      <span className="w-[82px] flex-none text-right text-[var(--st-text-2)]">{text}</span>
      <NumberField label={text} def={def} value={value} onChange={onChange} onEditStart={onEditStart} disabled={disabled} />
      <div
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={text}
        aria-valuemin={def.min}
        aria-valuemax={def.max}
        aria-valuenow={value}
        aria-valuetext={formatValue(value, def)}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "true" : undefined}
        className="st-slider"
        style={
          def.track === "kelvin"
            ? { background: "linear-gradient(90deg, #ff8a2b, #ffd2a1 35%, #fff 55%, #b9d0ff)" }
            : undefined
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={() => {
          draggingRef.current = false
        }}
        onKeyDown={onKeyDown}
        onDoubleClick={() => {
          if (disabled) return
          onEditStart()
          onChange(clamp(resetValue ?? def.defaultValue, def.min, def.max))
        }}
      >
        {def.track === "kelvin" ? null : (
          <span
            className="st-slider-fill"
            style={{ width: `${ratio * 100}%`, background: "linear-gradient(var(--st-accent), var(--st-accent-deep))" }}
          />
        )}
        <span className="st-slider-knob" style={{ left: `${ratio * 100}%` }} />
      </div>
    </div>
  )
}

export function CheckField({
  label,
  checked,
  onChange,
  onEditStart,
  disabled,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  onEditStart: () => void
  disabled?: boolean
}) {
  return (
    <label className={cn("flex items-center gap-[5px]", disabled ? "opacity-50" : "cursor-pointer")}>
      <input
        type="checkbox"
        className="st-check"
        checked={checked}
        disabled={disabled}
        onChange={(e) => {
          onEditStart()
          onChange(e.target.checked)
        }}
      />
      {label}
    </label>
  )
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  onEditStart,
  className,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  onEditStart: () => void
  className?: string
}) {
  return (
    <span className={cn("st-selectwrap", className)}>
      <select
        aria-label={label}
        className="st-select"
        value={value}
        onChange={(e) => {
          onEditStart()
          onChange(e.target.value)
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span aria-hidden className="st-select-caret">
        ▾
      </span>
    </span>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[17px] items-center rounded-[2px] border border-[#101011] bg-[#141415] px-[5px] text-[10px] text-[#d0d0d0] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      {children}
    </span>
  )
}
