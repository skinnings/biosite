"use client"

import useSWR from "swr"
import { useCallback, useEffect, useState } from "react"
import { DEFAULT_CONFIG, STORAGE_KEY, type BioConfig } from "@/lib/biosite-types"

const fetcher = (url: string) =>
  fetch(url)
    .then((r) => (r.ok ? r.json() : DEFAULT_CONFIG))
    .catch(() => DEFAULT_CONFIG)

/**
 * Resolution order:
 * 1. localStorage (live dashboard edits)
 * 2. /bio.config.json (committed config for GitHub hosting)
 * 3. DEFAULT_CONFIG
 */
export function useBioConfig() {
  const { data: fileConfig } = useSWR<BioConfig>("/bio.config.json", fetcher, {
    revalidateOnFocus: false,
  })
  const [local, setLocal] = useState<BioConfig | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setLocal(JSON.parse(raw))
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  const config: BioConfig = local ?? fileConfig ?? DEFAULT_CONFIG

  const save = useCallback((next: BioConfig) => {
    setLocal(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }, [])

  const reset = useCallback(() => {
    setLocal(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  return { config, save, reset, hydrated }
}
