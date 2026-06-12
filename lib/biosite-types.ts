export type BadgeId =
  | "verified"
  | "staff"
  | "developer"
  | "founder"
  | "premium"
  | "og"
  | "vip"
  | "bug-hunter"

export type LinkIconId =
  | "github"
  | "twitter"
  | "instagram"
  | "youtube"
  | "twitch"
  | "discord"
  | "spotify"
  | "globe"
  | "mail"
  | "link"
  | "telegram"
  | "tiktok"

export type ProfileLink = {
  id: string
  label: string
  url: string
  icon: LinkIconId
}

export type BioConfig = {
  username: string
  displayName: string
  bio: string[]
  avatar: string
  location: string
  accent: string
  badges: BadgeId[]
  links: ProfileLink[]
  music: {
    enabled: boolean
    title: string
    artist: string
    url: string
  }
  enterScreen: {
    enabled: boolean
    text: string
  }
  showViews: boolean
}

export const BADGE_LABELS: Record<BadgeId, string> = {
  verified: "Verified",
  staff: "Staff",
  developer: "Developer",
  founder: "Founder",
  premium: "Premium",
  og: "OG",
  vip: "VIP",
  "bug-hunter": "Bug Hunter",
}

export const ALL_BADGES: BadgeId[] = [
  "verified",
  "staff",
  "developer",
  "founder",
  "premium",
  "og",
  "vip",
  "bug-hunter",
]

export const ALL_LINK_ICONS: LinkIconId[] = [
  "github",
  "twitter",
  "instagram",
  "youtube",
  "twitch",
  "discord",
  "spotify",
  "telegram",
  "tiktok",
  "globe",
  "mail",
  "link",
]

export const DEFAULT_CONFIG: BioConfig = {
  username: "nocturne",
  displayName: "nocturne",
  bio: ["digital ghost.", "building in the dark.", "always online."],
  avatar: "/avatar.png",
  location: "somewhere offline",
  accent: "#ffffff",
  badges: ["verified", "developer", "og"],
  links: [
    { id: "1", label: "GitHub", url: "https://github.com", icon: "github" },
    { id: "2", label: "Twitter", url: "https://twitter.com", icon: "twitter" },
    { id: "3", label: "Discord", url: "https://discord.com", icon: "discord" },
  ],
  music: {
    enabled: true,
    title: "Midnight",
    artist: "Unknown",
    url: "",
  },
  enterScreen: {
    enabled: true,
    text: "click to enter",
  },
  showViews: true,
}

export const STORAGE_KEY = "biosite-config-v1"
