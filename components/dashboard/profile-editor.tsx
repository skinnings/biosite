"use client"

import { Plus, X } from "lucide-react"
import type { BioConfig } from "@/lib/biosite-types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function ProfileEditor({
  config,
  update,
}: {
  config: BioConfig
  update: (patch: Partial<BioConfig>) => void
}) {
  const setBioLine = (idx: number, value: string) => {
    update({ bio: config.bio.map((l, i) => (i === idx ? value : l)) })
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-sm font-medium">Profile</h2>
        <p className="text-xs text-muted-foreground">Your identity and bio lines.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label className="mb-1.5">Display name</Label>
          <Input
            value={config.displayName}
            onChange={(e) => update({ displayName: e.target.value })}
          />
        </div>
        <div>
          <Label className="mb-1.5">Username</Label>
          <Input
            value={config.username}
            onChange={(e) => update({ username: e.target.value })}
          />
        </div>
      </div>

      <div>
        <Label className="mb-1.5">Avatar URL</Label>
        <Input
          value={config.avatar}
          onChange={(e) => update({ avatar: e.target.value })}
          placeholder="/avatar.png or https://..."
        />
      </div>

      <div>
        <Label className="mb-1.5">Location</Label>
        <Input
          value={config.location}
          onChange={(e) => update({ location: e.target.value })}
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <Label>Bio lines (typewriter)</Label>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => update({ bio: [...config.bio, "new line"] })}
          >
            <Plus className="size-4" />
            Add line
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          {config.bio.map((line, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {idx + 1}
              </span>
              <Input value={line} onChange={(e) => setBioLine(idx, e.target.value)} />
              <Button
                size="icon"
                variant="ghost"
                aria-label="Remove line"
                onClick={() =>
                  update({ bio: config.bio.filter((_, i) => i !== idx) })
                }
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
