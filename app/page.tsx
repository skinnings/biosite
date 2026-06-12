"use client"

import Link from "next/link"
import { useState } from "react"
import { Settings } from "lucide-react"
import { useBioConfig } from "@/hooks/use-bio-config"
import { AnimatedBackground } from "@/components/animated-background"
import { ProfileView } from "@/components/profile-view"
import { Typewriter } from "@/components/typewriter"

export default function Page() {
  const { config, hydrated } = useBioConfig()
  const [entered, setEntered] = useState(false)

  const showEnter = config.enterScreen.enabled && !entered

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16">
      <AnimatedBackground />

      {!hydrated ? null : showEnter ? (
        <button
          type="button"
          onClick={() => setEntered(true)}
          className="group flex min-h-screen w-full flex-col items-center justify-center"
          aria-label="Enter site"
        >
          <Typewriter
            lines={[config.enterScreen.text || "click to enter"]}
            className="font-mono text-lg tracking-[0.3em] text-foreground/70 uppercase transition-all group-hover:text-foreground group-hover:text-glow"
          />
        </button>
      ) : (
        <ProfileView config={config} entered={entered || !config.enterScreen.enabled} />
      )}

      <Link
        href="/dashboard"
        aria-label="Open dashboard"
        className="fixed bottom-5 right-5 z-20 flex size-11 items-center justify-center rounded-full border border-border card-blur text-muted-foreground transition-colors hover:text-foreground"
      >
        <Settings className="size-5" />
      </Link>
    </main>
  )
}
