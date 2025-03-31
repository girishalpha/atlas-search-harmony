"use client"

import * as React from "react"

interface UseControlledProps<T> {
  controlled?: T
  default?: T
  name: string
  state?: string
}

export function useControlled<T>({
  controlled,
  default: defaultProp,
  name,
  state = "value",
}: UseControlledProps<T>) {
  const { current: isControlled } = React.useRef(controlled !== undefined)
  const [valueState, setValue] = React.useState(defaultProp)

  if (process.env.NODE_ENV !== "production") {
    React.useEffect(() => {
      if (isControlled !== (controlled !== undefined)) {
        console.error(
          `[useControlled] A component is changing an uncontrolled ${name} to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled ${name} for the lifetime of the component.`
        )
      }
    }, [isControlled, controlled, name])
  }

  const value = isControlled ? controlled : valueState
  const setValueIfUncontrolled = React.useCallback((newValue: T) => {
    if (!isControlled) {
      setValue(newValue)
    }
  }, [isControlled])

  return [value, setValueIfUncontrolled] as const
} 