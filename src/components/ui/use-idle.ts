"use client"

import * as React from "react"

export function useIdle(ms: number): boolean {
  const [isIdle, setIsIdle] = React.useState(false)

  React.useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const handleActivity = () => {
      setIsIdle(false)
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => setIsIdle(true), ms)
    }

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "touchstart",
      "scroll",
      "wheel",
    ]

    events.forEach((event) => {
      window.addEventListener(event, handleActivity)
    })

    timeoutId = setTimeout(() => setIsIdle(true), ms)

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity)
      })
      clearTimeout(timeoutId)
    }
  }, [ms])

  return isIdle
} 