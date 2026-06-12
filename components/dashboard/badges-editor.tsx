"use client"

import { type BioConfig, ALL_BADGES } from "@/lib/biosite-types"
import { Badge } from "@/components/profile-badge"
import { cn } from "@/lib/utils"

export function BadgesEditor({
  config,
  update,
}: {
  config: BioConfig
  update: (patch: Partial<BioConfig>) => void
}) {
  const toggle = (id: (typeof ALL_BADGES)[number]) => {
    const active = config.badges.includes(id)
    update({
      badges: active
        ? config.badges.filter((b) => b !== id)
        : [...config.badges, id],
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-sm font-medium">Badges</h2>
        <p className="text-xs text-muted-foreground">
          Tap to toggle badges shown next to your name.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ALL_BADGES.map((id) => {
          const active = config.badges.includes(id)
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              className={cn(
                "flex items-center justify-center rounded-xl border p-3 transition-all",
                active
                  ? "border-foreground bg-secondary/70 ring-glow"
                  : "border-border bg-secondary/20 opacity-60 hover:opacity-100",
              )}
            >
              <Badge id={id} size={16} showLabel />
            </button>
          )
        })}
      </div>
    </div>
  )
}
