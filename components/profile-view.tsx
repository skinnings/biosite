"use client"

import { useEffect, useState } from "react"
import { MapPin, Eye } from "lucide-react"
import type { BioConfig } from "@/lib/biosite-types"
import { Badge } from "@/components/profile-badge"
import { LinkGlyph } from "@/components/link-glyph"
import { Typewriter } from "@/components/typewriter"
import { MusicPlayer } from "@/components/music-player"

const VIEW_KEY = "biosite-views"

function useViews(enabled: boolean) {
  const [views, setViews] = useState<number | null>(null)
  useEffect(() => {
    if (!enabled) return
    try {
      const raw = Number(localStorage.getItem(VIEW_KEY) || "0")
      const next = raw + 1
      localStorage.setItem(VIEW_KEY, String(next))
      setViews(next)
    } catch {
      setViews(null)
    }
  }, [enabled])
  return views
}

export function ProfileView({
  config,
  entered,
}: {
  config: BioConfig
  entered: boolean
}) {
  const views = useViews(config.showViews && entered)

  return (
    <div className="animate-float-up flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-border card-blur p-8 ring-glow">
      <div className="relative">
        <img
          src={config.avatar || "/avatar.png"}
          alt={`${config.displayName} avatar`}
          className="size-28 rounded-full border border-border object-cover ring-glow"
          crossOrigin="anonymous"
        />
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-glow">
            {config.displayName}
          </h1>
          <div className="flex items-center gap-1">
            {config.badges.map((b) => (
              <Badge key={b} id={b} size={18} />
            ))}
          </div>
        </div>

        {config.username && (
          <p className="font-mono text-sm text-muted-foreground">
            @{config.username}
          </p>
        )}

        <Typewriter
          lines={config.bio}
          className="mt-1 min-h-6 font-mono text-sm text-foreground/80"
        />

        {config.location && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {config.location}
          </p>
        )}
      </div>

      {config.links.length > 0 && (
        <nav className="flex w-full flex-col gap-2.5">
          {config.links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-border bg-secondary/40 px-4 py-3 transition-all hover:border-foreground/30 hover:bg-secondary/70"
            >
              <LinkGlyph
                icon={link.icon}
                className="size-5 text-muted-foreground transition-colors group-hover:text-foreground"
              />
              <span className="text-sm font-medium">{link.label}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                open
              </span>
            </a>
          ))}
        </nav>
      )}

      {config.music.enabled && (
        <div className="w-full">
          <MusicPlayer music={config.music} autoStart={entered} />
        </div>
      )}

      {config.showViews && (
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <Eye className="size-3.5" />
          {views === null ? "—" : views.toLocaleString()} views
        </p>
      )}
    </div>
  )
}
