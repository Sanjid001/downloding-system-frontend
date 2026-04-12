"use client"

import { useState, useEffect } from "react"
import { Shield, AlertTriangle, CheckCircle, FileCheck, Lock, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"

export default function SecurityDashboardPage() {
  const { securityStatus, fetchSecurityStatus, anomalies, fetchAnomalies } = useNexus()
  const [scanInProgress, setScanInProgress] = useState(false)

  useEffect(() => {
    void fetchSecurityStatus()
    void fetchAnomalies()
  }, [fetchSecurityStatus, fetchAnomalies])

  const runSecurityScan = async () => {
    setScanInProgress(true)
    // Simulate security scan
    setTimeout(() => {
      setScanInProgress(false)
      void fetchSecurityStatus()
    }, 3000)
  }

  const securityMetrics = [
    {
      label: "Files Validated",
      value: securityStatus?.files_validated || 0,
      icon: FileCheck,
      color: "text-emerald-400"
    },
    {
      label: "Sources Assessed",
      value: securityStatus?.sources_assessed || 0,
      icon: Eye,
      color: "text-blue-400"
    },
    {
      label: "Threats Detected",
      value: securityStatus?.threats_detected || 0,
      icon: AlertTriangle,
      color: "text-red-400"
    },
    {
      label: "Audit Enabled",
      value: securityStatus?.audit_enabled ? "Yes" : "No",
      icon: Lock,
      color: "text-green-400"
    }
  ]

  return (
    <div className="theme-security studio-page p-6 lg:p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Security Dashboard"
        description="Comprehensive security monitoring, threat detection, and integrity validation for all downloads."
        icon={Shield}
      />

      <div className="grid gap-6">
        {/* Security Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {securityMetrics.map((metric, i) => (
            <div key={i} className="studio-metric p-4">
              <div className="flex items-center gap-3">
                <metric.icon className={cn("h-5 w-5", metric.color)} />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    {metric.label}
                  </p>
                  <p className="text-lg font-semibold text-foreground mt-1">
                    {metric.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Security Actions */}
        <div className="studio-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Security Controls</h3>
              <p className="text-sm text-muted-foreground">Run scans and manage security settings</p>
            </div>
            <Button
              onClick={runSecurityScan}
              disabled={scanInProgress}
              className="px-6"
            >
              {scanInProgress ? (
                <>
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Run Security Scan
                </>
              )}
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="studio-panel-soft p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">File Integrity</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Verify downloaded files against known hashes and signatures
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <FileCheck className="h-4 w-4 mr-2" />
                Verify Files
              </Button>
            </div>

            <div className="studio-panel-soft p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Source Reputation</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Check download source trustworthiness and history
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                Check Sources
              </Button>
            </div>

            <div className="studio-panel-soft p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">Audit Logs</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Review security events and compliance logs
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Lock className="h-4 w-4 mr-2" />
                View Logs
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Anomalies */}
        <div className="studio-panel p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Security Anomalies</h3>
          <div className="space-y-3">
            {anomalies && anomalies.length > 0 ? (
              anomalies.slice(0, 5).map((anomaly: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg studio-panel-soft">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{anomaly.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(anomaly.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    anomaly.severity === "critical" ? "bg-red-500/10 text-red-400" :
                    anomaly.severity === "high" ? "bg-orange-500/10 text-orange-400" :
                    "bg-yellow-500/10 text-yellow-400"
                  )}>
                    {anomaly.severity}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No anomalies detected</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
