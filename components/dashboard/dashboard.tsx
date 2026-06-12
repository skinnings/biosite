"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useBioConfig } from "@/hooks/use-bio-config"
import { DEFAULT_CONFIG, type BioConfig } from "@/lib/biosite-types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardActions } from "@/components/dashboard/dashboard-actions"
import { ProfileEditor } from "@/components/dashboard/profile-editor"
import { LinksEditor } from "@/components/dashboard/links-editor"
import { BadgesEditor } from "@/components/dashboard/badges-editor"
import { SettingsEditor } from "@/components/dashboard/settings-editor"
import { ProfileView } from "@/components/profile-view"
import { AnimatedBackground } from "@/components/animated-background"

export function Dashboard() {
  const { config, save, reset, hydrated } = useBioConfig()
  const [draft, setDraft] = useState<BioConfig | null>(null)

  const current = draft ?? config

  const update = useCallback(
    (patch: Partial<BioConfig>) => {
      const next = { ...current, ...patch }
      setDraft(next)
      save(next)
    },
    [current, save],
  )

  const replace = useCallback(
    (next: BioConfig) => {
      const merged = { ...DEFAULT_CONFIG, ...next }
      setDraft(merged)
      save(merged)
    },
    [save],
  )

  const doReset = () => {
    reset()
    setDraft({ ...DEFAULT_CONFIG })
    save({ ...DEFAULT_CONFIG })
  }

  if (!hydrated) return null

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <header className="border-b border-border card-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Profile
          </Link>
          <h1 className="ml-2 text-base font-semibold tracking-tight">
            Dashboard
          </h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1fr_380px]">
        <section className="flex flex-col gap-5">
          <DashboardActions config={current} onImport={replace} onReset={doReset} />

          <Tabs defaultValue="profile">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="links">Links</TabsTrigger>
              <TabsTrigger value="badges">Badges</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <div className="mt-4 rounded-2xl border border-border card-blur p-5">
              <TabsContent value="profile">
                <ProfileEditor config={current} update={update} />
              </TabsContent>
              <TabsContent value="links">
                <LinksEditor config={current} update={update} />
              </TabsContent>
              <TabsContent value="badges">
                <BadgesEditor config={current} update={update} />
              </TabsContent>
              <TabsContent value="settings">
                <SettingsEditor config={current} update={update} />
              </TabsContent>
            </div>
          </Tabs>
        </section>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Live preview
          </p>
          <div className="flex justify-center rounded-2xl border border-border bg-background/40 p-4">
            <ProfileView key={JSON.stringify(current.bio)} config={current} entered />
          </div>
        </aside>
      </div>
    </div>
  )
}
