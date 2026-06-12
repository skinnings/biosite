import {
  BadgeCheck,
  Shield,
  Code2,
  Crown,
  Gem,
  Star,
  Sparkles,
  Bug,
  type LucideIcon,
} from "lucide-react"
import { BADGE_LABELS, type BadgeId } from "@/lib/biosite-types"
import { cn } from "@/lib/utils"

const ICONS: Record<BadgeId, LucideIcon> = {
  verified: BadgeCheck,
  staff: Shield,
  developer: Code2,
  founder: Crown,
  premium: Gem,
  og: Star,
  vip: Sparkles,
  "bug-hunter": Bug,
}

export function Badge({
  id,
  size = 16,
  showLabel = false,
}: {
  id: BadgeId
  size?: number
  showLabel?: boolean
}) {
  const Icon = ICONS[id]
  return (
    <span
      title={BADGE_LABELS[id]}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md text-foreground/90",
        showLabel && "border border-border bg-secondary/60 px-2 py-1 text-xs",
      )}
    >
      <Icon
        width={size}
        height={size}
        className="text-glow"
        aria-hidden="true"
      />
      {showLabel && <span>{BADGE_LABELS[id]}</span>}
      <span className="sr-only">{BADGE_LABELS[id]} badge</span>
    </span>
  )
}
