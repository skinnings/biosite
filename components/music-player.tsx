"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import type { BioConfig } from "@/lib/biosite-types"
import { cn } from "@/lib/utils"

export function MusicPlayer({
  music,
  autoStart,
}: {
  music: BioConfig["music"]
  autoStart?: boolean
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    if (!autoStart || !music.url) return
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.4
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }, [autoStart, music.url])

  if (!music.enabled) return null

  const toggle = () => {
    const audio = audioRef.current
    if (!audio || !music.url) {
      setPlaying((p) => !p)
      return
    }
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    const next = !muted
    setMuted(next)
    if (audio) audio.muted = next
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border card-blur px-3 py-2">
      {music.url && (
        <audio ref={audioRef} src={music.url} loop preload="none" />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95",
        )}
      >
        {playing ? (
          <Pause className="size-4" />
        ) : (
          <Play className="size-4 translate-x-px" />
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium leading-tight">
          {music.title || "Untitled"}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {music.artist || "Unknown"}
        </p>
      </div>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute" : "Mute"}
        className="text-muted-foreground transition-colors hover:text-foreground"
      >
        {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      </button>
    </div>
  )
}
