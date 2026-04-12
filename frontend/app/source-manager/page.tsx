"use client"

import { useState, useEffect } from "react"
import { Server, Zap, Trophy, BarChart3, Plus, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"

interface SourceBenchmark {
  source_url: string
  avg_speed_mbps: number
  reliability_score: number
  last_tested: string
  region: string
}

export default function SourceManagerPage() {
  const { sourceBenchmarks, fetchSourceBenchmarks } = useNexus()
  const [selectedSources, setSelectedSources] = useState<string[]>([])
  const [comparisonMode, setComparisonMode] = useState(false)

  useEffect(() => {
    void fetchSourceBenchmarks()
  }, [fetchSourceBenchmarks])

  const mockBenchmarks: SourceBenchmark[] = [
    {
      source_url: "https://youtube.com",
      avg_speed_mbps: 8.5,
      reliability_score: 95,
      last_tested: new Date().toISOString(),
      region: "us-central"
    },
    {
      source_url: "https://vimeo.com",
      avg_speed_mbps: 6.2,
      reliability_score: 88,
      last_tested: new Date().toISOString(),
      region: "us-east"
    },
    {
      source_url: "https://dailymotion.com",
      avg_speed_mbps: 4.1,
      reliability_score: 76,
      last_tested: new Date().toISOString(),
      region: "eu-west"
    }
  ]

  const benchmarks = sourceBenchmarks || mockBenchmarks

  const handleSourceSelect = (sourceUrl: string) => {
    setSelectedSources(prev =>
      prev.includes(sourceUrl)
        ? prev.filter(s => s !== sourceUrl)
        : [...prev, sourceUrl]
    )
  }

  const runBenchmark = async () => {
    // Simulate benchmark run
    await new Promise(resolve => setTimeout(resolve, 2000))
    void fetchSourceBenchmarks()
  }

  return (
    <div className="theme-source studio-page p-6 lg:p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Source Manager"
        description="Manage download sources, run benchmarks, and optimize multi-source downloads with AI orchestration."
        icon={Server}
      />

      <div className="grid gap-6">
        {/* Source Controls */}
        <div className="studio-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Source Benchmarking</h3>
              <p className="text-sm text-muted-foreground">
                Test and compare download sources for optimal performance
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setComparisonMode(!comparisonMode)}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                {comparisonMode ? "Exit Compare" : "Compare Mode"}
              </Button>
              <Button onClick={runBenchmark}>
                <Zap className="h-4 w-4 mr-2" />
                Run Benchmarks
              </Button>
            </div>
          </div>

          {/* Selected Sources for Comparison */}
          {comparisonMode && selectedSources.length > 0 && (
            <div className="mb-4 p-4 rounded-lg bg-secondary/50 border border-border/50">
              <h4 className="text-sm font-semibold text-foreground mb-2">Comparing Sources:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedSources.map((source) => (
                  <span key={source} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                    {new URL(source).hostname}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Source List */}
        <div className="grid gap-4">
          {benchmarks.map((benchmark: SourceBenchmark, i: number) => (
            <div
              key={i}
              className={cn(
                "rounded-xl p-6 transition-all",
                selectedSources.includes(benchmark.source_url)
                  ? "studio-panel border-primary/30 bg-primary/5"
                  : "studio-panel hover:border-border/70"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {comparisonMode && (
                    <input
                      type="checkbox"
                      checked={selectedSources.includes(benchmark.source_url)}
                      onChange={() => handleSourceSelect(benchmark.source_url)}
                      className="rounded border-border"
                    />
                  )}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">
                      {new URL(benchmark.source_url).hostname}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Region: {benchmark.region} • Last tested: {new Date(benchmark.last_tested).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <Zap className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm font-medium text-foreground">
                        {benchmark.avg_speed_mbps} MB/s
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Avg Speed</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <Trophy className="h-4 w-4 text-emerald-400" />
                      <span className="text-sm font-medium text-foreground">
                        {benchmark.reliability_score}%
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Reliability</p>
                  </div>

                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Performance Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Performance Score</span>
                  <span>{Math.round(benchmark.avg_speed_mbps * 10 + benchmark.reliability_score)}/100</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-emerald-400 h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, benchmark.avg_speed_mbps * 10 + benchmark.reliability_score)}%`
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Source */}
        <div className="rounded-xl border border-dashed border-border/60 studio-panel-soft p-6 text-center">
          <Server className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-foreground mb-1">Add New Source</h4>
          <p className="text-xs text-muted-foreground mb-4">
            Configure additional download sources for benchmarking
          </p>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Source
          </Button>
        </div>
      </div>
    </div>
  )
}
