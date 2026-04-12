"use client"

import { Brain, Atom, Target, Radar, Network, Battery, TrendingUp, Activity, Server, Zap } from "lucide-react"

interface MetricProps {
  label: string
  value: number
  unit?: string
  max?: number
  icon?: React.ReactNode
  trend?: 'up' | 'down' | 'stable'
  color?: string
  animationClass?: string
}

export function AdvancedMetricCard({ label, value, unit = "%", max = 100, icon, trend, color = "text-blue-400", animationClass = "animate-metric-glow" }: MetricProps) {
  const percentage = (value / max) * 100

  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${color} bg-opacity-20 ${animationClass}`}>
            {icon}
          </div>
          <div className="flex-1">
            <div className="text-sm text-slate-400">{label}</div>
            <div className="flex items-center gap-2">
              <span className={`text-2xl font-bold ${color}`}>{value}</span>
              <span className="text-sm text-slate-500">{unit}</span>
              {trend && (
                <span className={`text-xs font-bold ${
                  trend === 'up' ? 'text-emerald-400' :
                  trend === 'down' ? 'text-red-400' :
                  'text-slate-400'
                }`}>
                  {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="progress-container">
        <div 
          className="progress-bar"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-2 text-xs text-slate-500">
        {percentage.toFixed(1)}% of capacity
      </div>
    </div>
  )
}

interface TaskProgressProps {
  title: string
  status: 'active' | 'processing' | 'pending' | 'complete'
  progress: number
  description?: string
  details?: string
}

export function TaskProgressItem({ title, status, progress, description, details }: TaskProgressProps) {
  const statusConfig = {
    active: { bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-400', label: 'Active' },
    processing: { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400', label: 'Processing' },
    pending: { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400', label: 'Pending' },
    complete: { bg: 'bg-green-500/20', border: 'border-green-500/50', text: 'text-green-400', label: 'Complete' },
  }

  const config = statusConfig[status]

  return (
    <div className="task-item">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-white mb-1">{title}</h4>
          {description && (
            <p className="text-sm text-slate-400">{description}</p>
          )}
        </div>
        <div className={`status-badge ${status} shrink-0`}>
          {config.label}
        </div>
      </div>

      <div className="progress-container mb-2">
        <div 
          className="progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{progress}% complete</span>
        {details && (
          <span>{details}</span>
        )}
      </div>
    </div>
  )
}

interface AdvancedDashboardProps {
  title?: string
  showHeader?: boolean
  metrics?: MetricProps[]
  tasks?: TaskProgressProps[]
}

export function AdvancedDashboard({ 
  title = "System Metrics",
  showHeader = true,
  metrics = [],
  tasks = []
}: AdvancedDashboardProps) {
  
  const defaultMetrics = [
    {
      label: "Neural Load",
      value: 87,
      icon: <Brain className="h-5 w-5" />,
      trend: "up" as const,
      color: "text-purple-400",
    },
    {
      label: "Quantum Efficiency",
      value: 94.2,
      icon: <Atom className="h-5 w-5" />,
      trend: "up" as const,
      color: "text-emerald-400",
    },
    {
      label: "AI Accuracy",
      value: 96.8,
      icon: <Target className="h-5 w-5" />,
      trend: "stable" as const,
      color: "text-cyan-400",
    },
    {
      label: "System Anomalies",
      value: 2,
      max: 10,
      icon: <Radar className="h-5 w-5" />,
      trend: "down" as const,
      color: "text-red-400",
    },
    {
      label: "Federated Peers",
      value: 47,
      unit: "",
      max: 50,
      icon: <Network className="h-5 w-5" />,
      trend: "up" as const,
      color: "text-blue-400",
    },
    {
      label: "Energy Efficiency",
      value: 89.3,
      icon: <Battery className="h-5 w-5" />,
      trend: "up" as const,
      color: "text-green-400",
    },
  ]

  const defaultTasks = [
    {
      title: "Data Ingestion Pipeline",
      status: "complete" as const,
      progress: 100,
      details: "12,456 items"
    },
    {
      title: "AI Analysis & Processing",
      status: "processing" as const,
      progress: 78,
      details: "8,934 analyzed"
    },
    {
      title: "Neural Network Training",
      status: "active" as const,
      progress: 65,
      details: "Epoch 156/200"
    },
    {
      title: "Quantum Computation",
      status: "active" as const,
      progress: 52,
      details: "QPU-1: 52%, QPU-2: 48%"
    },
    {
      title: "Federated Learning Sync",
      status: "pending" as const,
      progress: 35,
      details: "12 peers waiting"
    },
  ]

  const displayMetrics = metrics.length > 0 ? metrics : defaultMetrics
  const displayTasks = tasks.length > 0 ? tasks : defaultTasks

  return (
    <div className="space-y-8">
      {/* Metrics Header */}
      {showHeader && (
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent mb-2">
            📊 {title}
          </h2>
          <p className="text-slate-400">Real-time system performance and advanced metrics</p>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayMetrics.map((metric, index) => (
          <div key={index} style={{ animationDelay: `${index * 0.05}s` }} className="animate-slide-in">
            <AdvancedMetricCard {...metric} />
          </div>
        ))}
      </div>

      {/* Tasks Section */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="h-6 w-6 text-emerald-400" />
          Processing Pipeline
        </h3>
        <div className="space-y-3">
          {displayTasks.map((task, index) => (
            <div key={index} style={{ animationDelay: `${index * 0.05}s` }} className="animate-slide-in">
              <TaskProgressItem {...task} />
            </div>
          ))}
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="metric-card">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <Server className="h-5 w-5 text-blue-400" />
              System Health
            </h4>
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">CPU Usage</span>
              <span className="value-highlight">68%</span>
            </div>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: '68%' }} />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Memory Usage</span>
              <span className="value-highlight">72%</span>
            </div>
            <div className="progress-container">
              <div className="progress-bar" style={{ width: '72%' }} />
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              Performance Stats
            </h4>
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Network I/O</span>
              <span className="value-highlight high">450 MB/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Processing Rate</span>
              <span className="value-highlight high">12.5K ops/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Latency</span>
              <span className="value-highlight">2.3ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Uptime</span>
              <span className="value-highlight high">99.1%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
