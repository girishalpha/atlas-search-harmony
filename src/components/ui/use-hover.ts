"use client"

import * as React from "react"

export function useHover<T extends HTMLElement = HTMLElement>(): [
  (node: T | null) => void,
  boolean
] {
  const [ref, setRef] = React.useState<T | null>(null)
  const [value, setValue] = React.useState(false)

  const handleMouseEnter = () => setValue(true)
  const handleMouseLeave = () => setValue(false)

  React.useEffect(() => {
    const node = ref
    if (node) {
      node.addEventListener("mouseenter", handleMouseEnter)
      node.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        node.removeEventListener("mouseenter", handleMouseEnter)
        node.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [ref])

  return [setRef, value]
} 