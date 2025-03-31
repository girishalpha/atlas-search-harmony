"use client"

import * as React from "react"

export function useResizeObserver<T extends HTMLElement = HTMLElement>(): [
  React.RefObject<T>,
  { width: number; height: number }
] {
  const [dimensions, setDimensions] = React.useState({ width: 0, height: 0 })
  const ref = React.useRef<T>(null)

  React.useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        const { width, height } = entry.contentRect
        setDimensions({ width, height })
      })
    })

    const currentRef = ref.current

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return [ref, dimensions]
} 