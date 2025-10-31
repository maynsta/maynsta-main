"use client"

import { Play, SkipBack, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Player() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black border-t border-neutral-800 px-4">
      <div className="flex items-center justify-between h-full max-w-screen-2xl mx-auto">
        {/* Left: Currently playing */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-14 h-14 bg-neutral-800 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-neutral-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">Kein Song wird abgespielt</p>
            <p className="text-xs text-neutral-400 truncate">Wähle einen Song aus</p>
          </div>
        </div>

        {/* Center: Controls */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="flex items-center gap-4">
            <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-400 hover:text-white">
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              className="h-10 w-10 rounded-full bg-white hover:bg-white/90 text-black hover:scale-105 transition"
            >
              <Play className="h-5 w-5 fill-current" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-400 hover:text-white">
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>
          <div className="w-full max-w-md">
            <div className="h-1 bg-neutral-800 rounded-full">
              <div className="h-1 bg-white rounded-full w-0" />
            </div>
          </div>
        </div>

        {/* Right: Volume and other controls */}
        <div className="flex items-center justify-end gap-2 flex-1">
          <div className="w-24 h-1 bg-neutral-800 rounded-full">
            <div className="h-1 bg-white rounded-full w-3/4" />
          </div>
        </div>
      </div>
    </div>
  )
}
