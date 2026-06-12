import {
  SiGithub,
  SiX,
  SiInstagram,
  SiYoutube,
  SiTwitch,
  SiDiscord,
  SiSpotify,
  SiTelegram,
  SiTiktok,
} from "react-icons/si"
import { Globe, Mail, Link as LinkIcon } from "lucide-react"
import type { LinkIconId } from "@/lib/biosite-types"
import type { ComponentType } from "react"

const MAP: Record<LinkIconId, ComponentType<{ className?: string }>> = {
  github: SiGithub,
  twitter: SiX,
  instagram: SiInstagram,
  youtube: SiYoutube,
  twitch: SiTwitch,
  discord: SiDiscord,
  spotify: SiSpotify,
  telegram: SiTelegram,
  tiktok: SiTiktok,
  globe: Globe,
  mail: Mail,
  link: LinkIcon,
}

export function LinkGlyph({
  icon,
  className,
}: {
  icon: LinkIconId
  className?: string
}) {
  const Icon = MAP[icon] ?? LinkIcon
  return <Icon className={className} aria-hidden="true" />
}
