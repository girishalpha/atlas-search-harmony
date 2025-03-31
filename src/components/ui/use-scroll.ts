"use client"

import * as React from "react"

interface ScrollPosition {
  x: number
  y: number
}

export function useScroll(): ScrollPosition {
  const [position, setPosition] = React.useState<ScrollPosition>({
    x: typeof window !== "undefined" ? window.pageXOffset : 0,
    y: typeof window !== "undefined" ? window.pageYOffset : 0,
  })

  React.useEffect(() => {
    const handleScroll = () => {
      setPosition({
        x: window.pageXOffset,
        y: window.pageYOffset,
      })
    }

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll)
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

  return position
} 