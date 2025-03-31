"use client"

import * as React from "react"

export function useThrottle<T>(value: T, interval: number = 500): T {
  const [throttledValue, setThrottledValue] = React.useState<T>(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setThrottledValue(value)
    }, interval)

    return () => {
      clearTimeout(handler)
    }
  }, [value, interval])

  return throttledValue
} 