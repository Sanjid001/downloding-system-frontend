"use client"

import { useState, useEffect, useCallback } from "react"
import { Mic, MicOff, Volume2, Settings, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"

export default function VoiceControlPage() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [commands, setCommands] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const voiceCommands = [
    "download video from URL",
    "pause download",
    "resume download",
    "cancel download",
    "show download status",
    "open settings",
    "search for content"
  ]

  const startListening = useCallback(() => {
    setIsListening(true)
    setTranscript("")
    // In production: integrate with Web Speech API or backend STT
    setTimeout(() => {
      setTranscript("Download the latest video from YouTube")
      setIsListening(false)
      setIsProcessing(true)
      setTimeout(() => {
        setCommands(prev => [...prev, "Processing: Download the latest video from YouTube"])
        setIsProcessing(false)
      }, 2000)
    }, 3000)
  }, [])

  const stopListening = useCallback(() => {
    setIsListening(false)
  }, [])

  return (
    <div className="theme-voice studio-page p-6 lg:p-8 max-w-4xl mx-auto">
      <PageHeader
        title="Voice Control"
        description="Control downloads and system functions using voice commands powered by advanced speech recognition."
        icon={Mic}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="space-y-6">
          {/* Voice Input Section */}
          <div className="studio-panel p-6 shadow-sm backdrop-blur-sm">
            <div className="text-center space-y-4">
              <div className={cn(
                "mx-auto w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-300",
                isListening
                  ? "border-primary bg-primary/10 animate-pulse"
                  : "border-border bg-secondary/50"
              )}>
                {isListening ? (
                  <Mic className="h-8 w-8 text-primary animate-pulse" />
                ) : (
                  <MicOff className="h-8 w-8 text-muted-foreground" />
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {isListening ? "Listening..." : "Voice Commands"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isListening
                    ? "Speak a command to control the system"
                    : "Click the microphone to start voice control"
                  }
                </p>
              </div>

              <div className="flex justify-center gap-3">
                {!isListening ? (
                  <Button onClick={startListening} size="lg" className="px-8">
                    <Mic className="h-5 w-5 mr-2" />
                    Start Listening
                  </Button>
                ) : (
                  <Button onClick={stopListening} variant="destructive" size="lg" className="px-8">
                    <MicOff className="h-5 w-5 mr-2" />
                    Stop Listening
                  </Button>
                )}
                <Button variant="outline" size="lg">
                  <Settings className="h-5 w-5 mr-2" />
                  Settings
                </Button>
              </div>
            </div>

            {/* Transcript Display */}
            {transcript && (
              <div className="mt-6 p-4 rounded-lg studio-panel-soft">
                <p className="text-sm font-medium text-foreground mb-1">Heard:</p>
                <p className="text-sm text-muted-foreground">"{transcript}"</p>
                {isProcessing && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs text-primary">Processing command...</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Available Commands */}
          <div className="studio-panel p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Available Voice Commands</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {voiceCommands.map((command, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg studio-panel-soft">
                  <Volume2 className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">"{command}"</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Command History */}
        <div className="studio-panel p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Command History</h3>
          <div className="space-y-3">
            {commands.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No commands executed yet
              </p>
            ) : (
              commands.map((command, i) => (
                <div key={i} className="p-3 rounded-lg studio-panel-soft">
                  <p className="text-sm text-foreground">{command}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
