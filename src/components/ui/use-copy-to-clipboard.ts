"use client"

import * as React from "react"

export function useCopyToClipboard() {
  const [copied, setCopied] = React.useState(false)

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy text: ", error)
    }
  }

  return { copied, copy }
} 