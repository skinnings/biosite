"use client"

import { Plus, Trash2, GripVertical } from "lucide-react"
import {
  type BioConfig,
  type ProfileLink,
  ALL_LINK_ICONS,
} from "@/lib/biosite-types"
import { LinkGlyph } from "@/components/link-glyph"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LinksEditor({
  config,
  update,
}: {
  config: BioConfig
  update: (patch: Partial<BioConfig>) => void
}) {
  const setLink = (id: string, patch: Partial<ProfileLink>) => {
    update({
      links: config.links.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    })
  }

  const addLink = () => {
    update({
      links: [
        ...config.links,
        {
          id: crypto.randomUUID(),
          label: "New link",
          url: "https://",
          icon: "link",
        },
      ],
    })
  }

  const removeLink = (id: string) => {
    update({ links: config.links.filter((l) => l.id !== id) })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium">Links</h2>
          <p className="text-xs text-muted-foreground">
            Social and custom links shown on your profile.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addLink}>
          <Plus className="size-4" />
          Add link
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        {config.links.map((link) => (
          <div
            key={link.id}
            className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/30 p-3 sm:flex-row sm:items-end"
          >
            <GripVertical className="hidden size-4 self-center text-muted-foreground sm:block" />
            <div className="flex-1">
              <Label className="mb-1.5 text-xs">Label</Label>
              <Input
                value={link.label}
                onChange={(e) => setLink(link.id, { label: e.target.value })}
              />
            </div>
            <div className="flex-[2]">
              <Label className="mb-1.5 text-xs">URL</Label>
              <Input
                value={link.url}
                onChange={(e) => setLink(link.id, { url: e.target.value })}
                placeholder="https://"
              />
            </div>
            <div>
              <Label className="mb-1.5 text-xs">Icon</Label>
              <div className="flex flex-wrap gap-1">
                {ALL_LINK_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    aria-label={icon}
                    onClick={() => setLink(link.id, { icon })}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-md border transition-colors",
                      link.icon === icon
                        ? "border-foreground bg-secondary text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <LinkGlyph icon={icon} className="size-4" />
                  </button>
                ))}
              </div>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => removeLink(link.id)}
              aria-label="Remove link"
              className="self-center text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
        {config.links.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No links yet. Add your first one.
          </p>
        )}
      </div>
    </div>
  )
}
