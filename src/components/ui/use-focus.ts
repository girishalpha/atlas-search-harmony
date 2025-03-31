"use client"

import * as React from "react"

export function useFocus<T extends HTMLElement = HTMLElement>(): [
  React.RefObject<T>,
  boolean
] {
  const [isFocused, setIsFocused] = React.useState(false)
  const ref = React.useRef<T>(null)

  React.useEffect(() => {
    const element = ref.current

    if (!element) return

    const onFocus = () => setIsFocused(true)
    const onBlur = () => setIsFocused(false)

    element.addEventListener("focus", onFocus)
    element.addEventListener("blur", onBlur)

    return () => {
      element.removeEventListener("focus", onFocus)
      element.removeEventListener("blur", onBlur)
    }
  }, [])

  return [ref, isFocused]
} 