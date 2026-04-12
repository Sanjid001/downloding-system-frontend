"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export interface VoiceProfileData {
  profile_id: string
  name: string
  engine: string
  created_at: number
  voice_sample_path: string
  parameters: any
  advanced: any
}

interface Props {
  profiles: VoiceProfileData[]
  selectedId?: string
  onSelect?: (profile: VoiceProfileData) => void
  onDelete?: (id: string) => void
  onAddNew?: () => void
}

export function VoiceProfileSelector({ 
  profiles = [], 
  selectedId,
  onSelect, 
  onDelete,
  onAddNew 
}: Props) {
  const [filter, setFilter] = useState("")
  const [search, setSearch] = useState("")

  const filteredProfiles = profiles.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesEngine = filter ? p.engine.toLowerCase() === filter.toLowerCase() : true
    return matchesSearch && matchesEngine
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24" strokeWidth={2}
            stroke="currentColor"
            className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <Input 
            placeholder="Search voice profiles..." 
            className="pl-9 h-9 text-xs bg-secondary/20 border-border/40"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 border-border/40 bg-secondary/10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                </svg>
                {filter || "All Engines"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="backdrop-blur-xl bg-card/95 border-border/40">
              <DropdownMenuItem onClick={() => setFilter("")}>All Engines</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter("xtts")}>XTTS v2</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter("kokoro")}>KOKORO</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" className="h-9 px-4" onClick={onAddNew}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add New DNA
          </Button>
        </div>
      </div>

      <ScrollArea className="h-[400px] pr-4 -mr-4">
        {filteredProfiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border border-dashed border-border/40 rounded-xl bg-secondary/5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-12 h-12 text-muted-foreground/40 mb-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
            </svg>
            <p className="text-sm font-medium text-muted-foreground">No voice profiles found</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Initialize a profile to start cloning</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredProfiles.map((p) => {
              const isSelected = selectedId === p.profile_id
              return (
                <Card 
                  key={p.profile_id}
                  className={cn(
                    "group relative border-border/30 bg-card/40 transition-all duration-300 hover:border-primary/40 hover:bg-card/60 cursor-pointer overflow-hidden",
                    isSelected && "border-primary/60 bg-primary/[0.03] ring-1 ring-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.1)]"
                  )}
                  onClick={() => onSelect?.(p)}
                >
                  <div className={cn(
                    "absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-40 transition-opacity",
                    isSelected && "opacity-100"
                  )} />
                  
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-sm tracking-tight truncate pr-2">{p.name}</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Badge variant="outline" className="text-[9px] uppercase tracking-wider h-4 px-1 py-0 border-border/40 font-mono">
                            {p.engine}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground tabular-nums">
                            {new Date(p.created_at * 1000).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-full text-destructive hover:bg-destructive/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete?.(p.profile_id);
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </Button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex gap-2">
                        {p.advanced?.denoise && (
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Denoised DNA" />
                        )}
                        {p.advanced?.enhance && (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Enhanced Clarity" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
