"use client"

import { Download, Upload, RotateCcw, ExternalLink, Copy, Check } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import type { BioConfig } from "@/lib/biosite-types"
import { Button } from "@/components/ui/button"

export function DashboardActions({
  config,
  onImport,
  onReset,
}: {
  config: BioConfig
  onImport: (c: BioConfig) => void
  onReset: () => void
}) {
  const [copied, setCopied] = useState(false)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "bio.config.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(config, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const importJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        onImport(JSON.parse(String(reader.result)))
      } catch {
        // ignore invalid file
      }
    }
    reader.readAsText(file)
    e.target.value = ""
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" onClick={exportJson}>
        <Download className="size-4" />
        Export config
      </Button>
      <Button size="sm" variant="secondary" onClick={copyJson}>
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        {copied ? "Copied" : "Copy JSON"}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        nativeButton={false}
        render={<label className="cursor-pointer" />}
      >
        <Upload className="size-4" />
        Import
        <input
          type="file"
          accept="application/json"
          className="hidden"
          onChange={importJson}
        />
      </Button>
      <Button size="sm" variant="ghost" onClick={onReset}>
        <RotateCcw className="size-4" />
        Reset
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="ml-auto"
        nativeButton={false}
        render={<Link href="/" target="_blank" />}
      >
        <ExternalLink className="size-4" />
        View profile
      </Button>
    </div>
  )
}
