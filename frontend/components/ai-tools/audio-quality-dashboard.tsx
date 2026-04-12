import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Activity, Volume2, ShieldAlert, CheckCircle2, Waves, Mic2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface AudioMetrics {
  status: 'healthy' | 'warning' | 'failed' | 'processing';
  score: number;
  mean_volume: number;
  silence_gaps: number;
  engine: string;
}

export function AudioQualityDashboard() {
  const [metrics, setMetrics] = useState<AudioMetrics[]>([
    { status: 'healthy', score: 98, mean_volume: -18.4, silence_gaps: 0, engine: 'Kokoro v1.0' },
    { status: 'warning', score: 65, mean_volume: -32.1, silence_gaps: 2, engine: 'Kyutai Pocket' },
    { status: 'healthy', score: 94, mean_volume: -20.2, silence_gaps: 1, engine: 'Edge TTS' },
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" /> Audio Quality Matrix
          </h2>
          <p className="text-xs text-muted-foreground mt-1">Real-time neural audio health monitoring</p>
        </div>
        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1">
          AI Guard Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((item, idx) => (
          <Card key={idx} className="glass-morphism border-white/5 bg-white/[0.02] overflow-hidden group hover:border-primary/30 transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{item.engine}</span>
                {item.status === 'healthy' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-amber-400" />
                )}
              </div>
              <CardTitle className="text-lg font-black mt-1">
                {item.score}% <span className="text-[10px] text-muted-foreground font-normal">Health Score</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={item.score} className={cn(
                "h-1.5",
                item.status === 'healthy' ? "bg-emerald-500/20" : "bg-amber-500/20"
              )}>
                <div 
                  className={cn(
                    "h-full transition-all",
                    item.status === 'healthy' ? "bg-emerald-500" : "bg-amber-500"
                  )} 
                  style={{ width: `${item.score}%` }} 
                />
              </Progress>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                  <p className="text-[9px] text-muted-foreground uppercase">Loudness</p>
                  <p className="text-xs font-bold text-white mt-0.5">{item.mean_volume} dB</p>
                </div>
                <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                  <p className="text-[9px] text-muted-foreground uppercase">Gaps</p>
                  <p className="text-xs font-bold text-white mt-0.5">{item.silence_gaps} detected</p>
                </div>
              </div>
            </CardContent>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </Card>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.03] flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
          <Waves className="h-5 w-5 text-emerald-400 animate-pulse" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Auto-Repair Engaged</p>
          <p className="text-[10px] text-muted-foreground">Kyutai output restored from -32dB to -20dB automatically.</p>
        </div>
      </div>
    </div>
  )
}
