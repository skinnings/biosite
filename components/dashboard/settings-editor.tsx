"use client"

import type { BioConfig } from "@/lib/biosite-types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

function Row({
  title,
  description,
  checked,
  onCheckedChange,
}: {
  title: string
  description: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/30 p-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

export function SettingsEditor({
  config,
  update,
}: {
  config: BioConfig
  update: (patch: Partial<BioConfig>) => void
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-sm font-medium">Settings</h2>
        <p className="text-xs text-muted-foreground">
          Toggle features and configure music & enter screen.
        </p>
      </div>

      <Row
        title="View counter"
        description="Track local profile views."
        checked={config.showViews}
        onCheckedChange={(v) => update({ showViews: v })}
      />

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Enter screen</p>
            <p className="text-xs text-muted-foreground">
              Show a click-to-enter splash first.
            </p>
          </div>
          <Switch
            checked={config.enterScreen.enabled}
            onCheckedChange={(v) =>
              update({ enterScreen: { ...config.enterScreen, enabled: v } })
            }
          />
        </div>
        {config.enterScreen.enabled && (
          <div>
            <Label className="mb-1.5 text-xs">Enter text</Label>
            <Input
              value={config.enterScreen.text}
              onChange={(e) =>
                update({
                  enterScreen: { ...config.enterScreen, text: e.target.value },
                })
              }
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Background music</p>
            <p className="text-xs text-muted-foreground">
              Plays a looped track after entering.
            </p>
          </div>
          <Switch
            checked={config.music.enabled}
            onCheckedChange={(v) =>
              update({ music: { ...config.music, enabled: v } })
            }
          />
        </div>
        {config.music.enabled && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label className="mb-1.5 text-xs">Track title</Label>
              <Input
                value={config.music.title}
                onChange={(e) =>
                  update({ music: { ...config.music, title: e.target.value } })
                }
              />
            </div>
            <div>
              <Label className="mb-1.5 text-xs">Artist</Label>
              <Input
                value={config.music.artist}
                onChange={(e) =>
                  update({ music: { ...config.music, artist: e.target.value } })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <Label className="mb-1.5 text-xs">Audio URL (mp3)</Label>
              <Input
                value={config.music.url}
                onChange={(e) =>
                  update({ music: { ...config.music, url: e.target.value } })
                }
                placeholder="/track.mp3 or https://..."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
