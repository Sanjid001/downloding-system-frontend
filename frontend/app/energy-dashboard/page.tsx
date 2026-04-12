"use client"

import { useState, useEffect } from "react"
import { Zap, Leaf, DollarSign, Clock, TrendingDown, Battery } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { useNexus } from "@/hooks/use-nexus"

export default function EnergyDashboardPage() {
  const { energyMetrics, fetchEnergyMetrics } = useNexus()
  const [ecoMode, setEcoMode] = useState(false)

  useEffect(() => {
    void fetchEnergyMetrics()
  }, [fetchEnergyMetrics])

  const energyStats = [
    {
      label: "Current Power Draw",
      value: energyMetrics?.current_power_draw || 0,
      unit: "W",
      icon: Zap,
      color: "text-yellow-400"
    },
    {
      label: "Energy Used Today",
      value: energyMetrics?.energy_today || 0,
      unit: "kWh",
      icon: Battery,
      color: "text-blue-400"
    },
    {
      label: "Carbon Footprint",
      value: energyMetrics?.carbon_today || 0,
      unit: "g CO2",
      icon: Leaf,
      color: "text-green-400"
    },
    {
      label: "Cost Savings",
      value: energyMetrics?.cost_savings || 0,
      unit: "$",
      icon: DollarSign,
      color: "text-emerald-400"
    }
  ]

  return (
    <div className="theme-energy studio-page p-6 lg:p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Energy Dashboard"
        description="Monitor energy consumption, carbon footprint, and optimize for eco-friendly downloading."
        icon={Leaf}
      />

      <div className="grid gap-6">
        {/* Energy Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {energyStats.map((stat, i) => (
            <div key={i} className="studio-metric p-4">
              <div className="flex items-center gap-3">
                <stat.icon className={cn("h-5 w-5", stat.color)} />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-lg font-semibold text-foreground mt-1">
                    {stat.value} {stat.unit}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Eco Mode Control */}
        <div className="studio-panel p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Eco Mode</h3>
              <p className="text-sm text-muted-foreground">
                Optimize downloads for minimal energy consumption and carbon footprint
              </p>
            </div>
            <Button
              onClick={() => setEcoMode(!ecoMode)}
              variant={ecoMode ? "default" : "outline"}
              className="px-6"
            >
              {ecoMode ? (
                <>
                  <Leaf className="h-4 w-4 mr-2" />
                  Eco Mode Active
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Enable Eco Mode
                </>
              )}
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="studio-panel-soft p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-green-400" />
                <h4 className="text-sm font-semibold text-foreground">Optimal Download Times</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Schedule downloads during low-energy periods
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Best time today:</span>
                  <span className="text-foreground font-medium">2:00 AM - 6:00 AM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Energy cost:</span>
                  <span className="text-foreground font-medium">$0.08/kWh</span>
                </div>
              </div>
            </div>

            <div className="studio-panel-soft p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-4 w-4 text-blue-400" />
                <h4 className="text-sm font-semibold text-foreground">Efficiency Improvements</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                AI-optimized settings for reduced consumption
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Energy saved:</span>
                  <span className="text-green-400 font-medium">23% this week</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">CO2 reduced:</span>
                  <span className="text-green-400 font-medium">156g</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Energy History */}
        <div className="studio-panel p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Energy Consumption History</h3>
          <div className="space-y-3">
            {/* Placeholder for energy history chart */}
            <div className="h-48 rounded-lg studio-panel-soft flex items-center justify-center">
              <div className="text-center">
                <Zap className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Energy usage chart</p>
                <p className="text-xs text-muted-foreground">Historical data visualization</p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-lg studio-panel-soft p-3">
                <p className="text-xs text-muted-foreground">This Week</p>
                <p className="text-lg font-semibold text-foreground">4.2 kWh</p>
                <p className="text-xs text-green-400">↓ 12% vs last week</p>
              </div>
              <div className="rounded-lg studio-panel-soft p-3">
                <p className="text-xs text-muted-foreground">This Month</p>
                <p className="text-lg font-semibold text-foreground">18.7 kWh</p>
                <p className="text-xs text-green-400">↓ 8% vs last month</p>
              </div>
              <div className="rounded-lg studio-panel-soft p-3">
                <p className="text-xs text-muted-foreground">Carbon Offset</p>
                <p className="text-lg font-semibold text-foreground">2.3 kg</p>
                <p className="text-xs text-blue-400">Equivalent to 15 trees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
