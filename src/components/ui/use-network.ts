"use client"

import * as React from "react"

interface NetworkState {
  online: boolean
  effectiveType: string | undefined
  downlink: number | undefined
  rtt: number | undefined
}

export function useNetwork(): NetworkState {
  const [state, setState] = React.useState<NetworkState>({
    online: typeof navigator !== "undefined" ? navigator.onLine : true,
    effectiveType: undefined,
    downlink: undefined,
    rtt: undefined,
  })

  React.useEffect(() => {
    const handleOnline = () => {
      setState((prevState) => ({ ...prevState, online: true }))
    }

    const handleOffline = () => {
      setState((prevState) => ({ ...prevState, online: false }))
    }

    const handleConnectionChange = () => {
      const connection =
        (navigator as any).connection ||
        (navigator as any).mozConnection ||
        (navigator as any).webkitConnection

      if (connection) {
        setState({
          online: navigator.onLine,
          effectiveType: connection.effectiveType,
          downlink: connection.downlink,
          rtt: connection.rtt,
        })
      }
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    const connection =
      (navigator as any).connection ||
      (navigator as any).mozConnection ||
      (navigator as any).webkitConnection

    if (connection) {
      connection.addEventListener("change", handleConnectionChange)
      handleConnectionChange()
    }

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)

      if (connection) {
        connection.removeEventListener("change", handleConnectionChange)
      }
    }
  }, [])

  return state
} 