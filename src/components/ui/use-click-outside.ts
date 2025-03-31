"use client"

import * as React from "react"

export function useClickOutside<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T>,
  handler: (event: MouseEvent | TouchEvent) => void,
  mouseEvent: "mousedown" | "mouseup" = "mousedown"
): void {
  React.useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const el = ref?.current
      const target = event.target as Node

      // Do nothing if clicking ref's element or descendent elements
      if (!el || el.contains(target)) {
        return
      }

      handler(event)
    }

    document.addEventListener(mouseEvent, listener)

    return () => {
      document.removeEventListener(mouseEvent, listener)
    }
  }, [ref, handler, mouseEvent])
} 