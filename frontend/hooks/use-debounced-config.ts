import { useCallback, useRef } from "react"
import { nexusApi } from "@/lib/api"

export function useDebouncedConfigUpdate(delayMs: number = 250) {
  const pendingRef = useRef<Record<string, any>>({})
  const timerRef = useRef<number | null>(null)

  return useCallback((patch: Record<string, any>) => {
    pendingRef.current = { ...pendingRef.current, ...patch }
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      const payload = { ...pendingRef.current }
      pendingRef.current = {}
      nexusApi.updateConfig(payload).catch(() => {})
    }, delayMs)
  }, [delayMs])
}
