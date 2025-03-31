"use client"

import * as React from "react"

export function useScrollLock() {
  const [isLocked, setIsLocked] = React.useState(false)

  React.useEffect(() => {
    if (isLocked) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isLocked])

  return { isLocked, setIsLocked }
} 