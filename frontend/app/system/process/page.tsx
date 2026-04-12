"use client"

import { ProcessFlowAdvanced } from "@/components/process-flow-advanced"

export default function ProcessRoute() {
  return (
    <div className="theme-process">
      <ProcessFlowAdvanced defaultMode="network" />
    </div>
  )
}
