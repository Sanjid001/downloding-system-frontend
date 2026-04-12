"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const DEFAULT_PARAMS = {
  pitch: 1.0,
  speed: 1.0,
  volume: 1.0,
  emotion: "neutral",
  age: "adult",
  gender: "neutral",
  accent: "neutral",
  breathing: 0.1,
  pauses: 0.2,
  emphasis: 0.5,
  prosody: 0.5,
}

const DEFAULT_ADVANCED = {
  denoise: true,
  normalize: true,
  enhance: false,
  trim_silence: true,
  add_reverb: false,
  reverb_amount: 0.2,
}

const ENGINE_REQUIREMENTS: Record<string, string> = {
  xtts: "6-30s clear audio, mono, 24kHz preferred.",
  kokoro: "3-60s clear audio, any sample rate.",
  coqui: "5-20s variety of sentences.",
}

export function VoiceProfileCreator({ 
  engines = ["xtts", "kokoro"], 
  onCreate,
  onCancel
}: { 
  engines?: string[]; 
  onCreate?: (payload: any) => void;
  onCancel?: () => void;
}) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [engine, setEngine] = useState(engines[0] || "xtts")
  const [file, setFile] = useState<File | null>(null)
  const [params, setParams] = useState({ ...DEFAULT_PARAMS })
  const [advanced, setAdvanced] = useState({ ...DEFAULT_ADVANCED })

  const requirements = useMemo(() => ENGINE_REQUIREMENTS[engine] || "3-30s clear audio sample.", [engine])

  const nextStep = () => setStep((s) => Math.min(4, s + 1))
  const prevStep = () => setStep((s) => Math.max(1, s - 1))

  const handleCreate = () => {
    if (!name || !file) return
    onCreate?.({
      name,
      engine,
      file,
      parameters: params,
      advanced: advanced
    })
  }

  return (
    <Card className="w-full max-w-2xl mx-auto border-border/40 bg-card/60 backdrop-blur-xl shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <CardHeader className="relative">
        <div className="flex items-center justify-between pb-2">
          <CardTitle className="text-xl font-bold tracking-tight">Voice Profile Architect</CardTitle>
          <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-widest bg-primary/10 text-primary border-primary/20">
            Phase 2.0
          </Badge>
        </div>
        <CardDescription>Step {step} of 4: {
          step === 1 ? "Discovery & Identity" :
          step === 2 ? "DNA Acquisition (Audio)" :
          step === 3 ? "Neural Refinement" :
          "Confirmation"
        }</CardDescription>
        
        <div className="mt-4 flex gap-1 h-1.5 w-full bg-secondary/30 rounded-full overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className={cn(
                "flex-1 transition-all duration-500",
                step >= i ? "bg-primary" : "bg-transparent"
              )}
            />
          ))}
        </div>
      </CardHeader>

      <CardContent className="min-h-[400px] flex flex-col justify-between py-6 relative">
        <div className="space-y-6">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <Label htmlFor="vname" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Voice Identity Name</Label>
                <Input 
                  id="vname"
                  placeholder="e.g. Cyber Narrator Alpha" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="bg-secondary/20 border-border/40 focus:border-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Neural Engine Base</Label>
                <Select value={engine} onValueChange={setEngine}>
                  <SelectTrigger className="bg-secondary/20 border-border/40">
                    <SelectValue placeholder="Select Cloning Engine" />
                  </SelectTrigger>
                  <SelectContent className="backdrop-blur-xl bg-card/95 border-border/40">
                    {engines.map((e) => (
                      <SelectItem key={e} value={e} className="capitalize">{e.toUpperCase()}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="bg-primary/5 rounded-md p-3 border border-primary/10">
                  <p className="text-[11px] text-primary/80 leading-relaxed italic">
                    Note: {engine.toUpperCase()} will be used for the base synthesis. Professional results require clean samples.
                  </p>
                </div>
                <div className="bg-blue-500/5 rounded-md p-3 border border-blue-500/10">
                  <p className="text-[11px] text-blue-400/80 leading-relaxed">
                    Only XTTS and Kokoro support voice cloning. Other engines use preset voices only.
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Voice Sample (DNA)</Label>
                <div className="border-2 border-dashed border-border/40 rounded-xl p-10 flex flex-col items-center justify-center space-y-4 bg-secondary/5 hover:bg-secondary/10 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept="audio/*" 
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">{file ? file.name : "Click to upload voice sample"}</p>
                    <p className="text-xs text-muted-foreground mt-1">WAV, MP3, FLAC accepted</p>
                  </div>
                </div>
              </div>
              <div className="space-y-1.5 p-4 rounded-lg bg-orange-500/5 border border-orange-500/10">
                <span className="text-[10px] font-bold text-orange-500/80 uppercase tracking-widest">Requirements</span>
                <p className="text-xs text-muted-foreground">{requirements}</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto max-h-[450px] pr-2 custom-scrollbar">
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                {/* Sliders */}
                {[
                  { label: "Pitch", key: "pitch", min: 0.5, max: 2.0 },
                  { label: "Speed", key: "speed", min: 0.5, max: 2.0 },
                  { label: "Volume", key: "volume", min: 0.0, max: 2.0 },
                  { label: "Breathing", key: "breathing", min: 0.0, max: 1.0 },
                  { label: "Prosody", key: "prosody", min: 0.0, max: 1.0 },
                ].map((s) => (
                  <div key={s.key} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</Label>
                      <span className="text-[11px] font-mono text-primary">{Number(params[s.key as keyof typeof params] ?? 0).toFixed(2)}</span>
                    </div>
                    <Slider 
                      value={[Number(params[s.key as keyof typeof params] ?? 0)]} 
                      min={s.min} 
                      max={s.max} 
                      step={0.01} 
                      onValueChange={(v) => setParams(p => ({ ...p, [s.key]: v[0] }))} 
                    />
                  </div>
                ))}

                {/* Dropdowns */}
                {[
                  { label: "Emotion", key: "emotion", options: ["neutral", "happy", "sad", "angry", "excited", "whispering"] },
                  { label: "Age", key: "age", options: ["child", "teen", "adult", "elderly"] },
                ].map((d) => (
                  <div key={d.key} className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{d.label}</Label>
                    <Select value={String(params[d.key as keyof typeof params])} onValueChange={(v) => setParams(p => ({ ...p, [d.key]: v }))}>
                      <SelectTrigger className="bg-secondary/20 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card/95 backdrop-blur-xl">
                        {d.options.map(o => <SelectItem key={o} value={o} className="text-xs capitalize">{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border/40">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70 block mb-4">Post-Processing DNA Cache</span>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Denoise DNA", key: "denoise", desc: "Remove background static" },
                    { label: "Enhance Clarity", key: "enhance", desc: "Super-resolution audio" },
                  ].map((sw) => (
                    <div key={sw.key} className="flex items-center justify-between p-3 rounded-lg bg-secondary/5 border border-border/20 transition-all hover:bg-secondary/10">
                      <div className="space-y-0.5">
                        <Label className="text-xs font-semibold">{sw.label}</Label>
                        <p className="text-[10px] text-muted-foreground leading-tight">{sw.desc}</p>
                      </div>
                      <Switch 
                        checked={advanced[sw.key as keyof typeof advanced] as boolean} 
                        onCheckedChange={(v) => setAdvanced(a => ({ ...a, [sw.key]: v }))} 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-20 h-20">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-4.625 3.353 3.75 3.75 0 0 0 4.13 4.115Z" />
                  </svg>
                </div>
                <div className="space-y-4 relative">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-primary/70 font-bold block mb-1">Identity</span>
                    <p className="text-xl font-bold tracking-tight text-foreground">{name || "Legacy Voice_001"}</p>
                    <Badge variant="secondary" className="mt-2 uppercase text-[9px] tracking-widest">{engine} Core</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
                    <div>
                      <span className="text-[9px] uppercase text-muted-foreground block">Parameters</span>
                      <p className="text-xs mt-1">Tone: {params.pitch.toFixed(1)}x | Pace: {params.speed.toFixed(1)}x</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-muted-foreground block">Sample File</span>
                      <p className="text-xs mt-1 truncate max-w-[150px]">{file?.name || "Missing DNA"}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-secondary/20 border border-border/40 text-[11px] text-muted-foreground italic flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 text-primary/60">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
                Once created, the DNA profile is locked. You can adjust neural parameters later in the selector interface.
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-8 border-t border-border/30 pt-6">
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={onCancel}
              className="border-border/40 hover:bg-secondary/40 h-9"
            >
              Discard
            </Button>
            {step > 1 && (
              <Button 
                variant="secondary" 
                onClick={prevStep}
                className="h-9"
              >
                Previous Step
              </Button>
            )}
          </div>
          
          <Button 
            onClick={step < 4 ? nextStep : handleCreate}
            disabled={step === 1 && !name || step === 2 && !file}
            className={cn(
              "h-9 px-8 transition-all duration-300",
              step === 4 ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)]" : ""
            )}
          >
            {step === 4 ? "Initialize Profile" : "Continue to Nexu"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
