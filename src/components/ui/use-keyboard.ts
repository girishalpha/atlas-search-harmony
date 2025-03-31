"use client"

import * as React from "react"

type KeyboardEvent = {
  key: string
  keyCode: number
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
  altKey: boolean
}

type KeyboardHandler = (event: KeyboardEvent) => void

export function useKeyboard(
  handler: KeyboardHandler,
  targetKey: string | number
): void {
  React.useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (
        event.key === targetKey ||
        event.keyCode === targetKey ||
        event.code === targetKey
      ) {
        handler({
          key: event.key,
          keyCode: event.keyCode,
          metaKey: event.metaKey,
          ctrlKey: event.ctrlKey,
          shiftKey: event.shiftKey,
          altKey: event.altKey,
        })
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [handler, targetKey])
} 