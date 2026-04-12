"use client"

import { useState, useCallback } from "react"
import { HelpCircle, Search, Book, MessageCircle, Lightbulb, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"

interface HelpTopic {
  id: string
  title: string
  description: string
  category: string
  content: string
}

const helpTopics: HelpTopic[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Learn the basics of using Cygnova Nexus",
    category: "Basics",
    content: "Cygnova Nexus is an advanced AI-powered download system..."
  },
  {
    id: "voice-commands",
    title: "Voice Commands",
    description: "Control the system with voice commands",
    category: "Features",
    content: "Use voice commands to download, pause, resume, and manage content..."
  },
  {
    id: "ai-dubbing",
    title: "AI Dubbing",
    description: "Automatic voice dubbing and subtitle generation",
    category: "AI Features",
    content: "Our neural AI dubbing system now includes realistic emotion-aware voice modeling, lip-sync planning, and adaptive realism tiers for cinematic results."
  },
  {
    id: "federated-learning",
    title: "Federated Learning",
    description: "Privacy-preserving distributed intelligence",
    category: "Advanced",
    content: "Federated learning allows the system to learn from community data..."
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Common issues and solutions",
    category: "Support",
    content: "If you encounter issues, try these troubleshooting steps..."
  }
]

export default function HelpSystemPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTopic, setSelectedTopic] = useState<HelpTopic | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", ...Array.from(new Set(helpTopics.map(t => t.category)))]

  const filteredTopics = helpTopics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || topic.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleTopicSelect = useCallback((topic: HelpTopic) => {
    setSelectedTopic(topic)
  }, [])

  return (
    <div className="theme-help studio-page p-6 lg:p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Help System"
        description="Context-aware help and AI-powered assistance for all Cygnova Nexus features."
        icon={HelpCircle}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        {/* Help Navigation */}
        <div className="space-y-6">
          {/* Search */}
          <div className="studio-panel-soft p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search help topics..."
                className="pl-9"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="studio-panel-soft p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    selectedCategory === category
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Topics List */}
          <div className="studio-panel p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Help Topics</h3>
            <div className="space-y-2">
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleTopicSelect(topic)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-all",
                    selectedTopic?.id === topic.id
                      ? "border-primary/30 bg-primary/5"
                      : "border-border/50 studio-panel-soft hover:border-border"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{topic.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{topic.description}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground mt-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Help Content */}
        <div className="studio-panel p-6">
          {selectedTopic ? (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Book className="h-5 w-5 text-primary" />
                  <span className="text-xs uppercase tracking-[0.3em] text-primary">
                    {selectedTopic.category}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-foreground">{selectedTopic.title}</h2>
                <p className="text-muted-foreground mt-1">{selectedTopic.description}</p>
              </div>

              <div className="prose prose-sm max-w-none">
                <p className="text-foreground leading-relaxed">{selectedTopic.content}</p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border/50">
                <Button variant="outline" size="sm">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Related Topics
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Ask AI Assistant
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Select a Help Topic</h3>
              <p className="text-muted-foreground">
                Choose a topic from the list to view detailed help and guidance.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
