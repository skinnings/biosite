"use client"

import { useEffect, useState } from "react"

export function Typewriter({
  lines,
  className,
}: {
  lines: string[]
  className?: string
}) {
  const [lineIdx, setLineIdx] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (lines.length === 0) return
    const current = lines[lineIdx % lines.length]
    let delay = deleting ? 40 : 75

    if (!deleting && text === current) {
      delay = 1600
    } else if (deleting && text === "") {
      delay = 350
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true)
      } else if (deleting && text === "") {
        setDeleting(false)
        setLineIdx((i) => (i + 1) % lines.length)
      } else {
        setText((prev) =>
          deleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1),
        )
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, lineIdx, lines])

  return (
    <p className={className} aria-live="polite">
      <span>{text}</span>
      <span className="caret-blink ml-0.5 inline-block w-px">|</span>
    </p>
  )
}
