"use client"

import * as React from "react"

export interface UseControlledProps<T = unknown> {
  controlled: T | undefined
  default: T | undefined
  name: string
  state?: string
}

export function useControlled<T = unknown>({
  controlled,
  default: defaultProp,
  name,
  state = "value",
}: UseControlledProps<T>): [T, (newValue: T | ((prevValue: T) => T)) => void] {
  const { current: isControlled } = React.useRef(controlled !== undefined)
  const [valueState, setValue] = React.useState(defaultProp)
  const value = isControlled ? controlled : valueState

  if (process.env.NODE_ENV !== "production") {
    React.useEffect(() => {
      if (isControlled !== (controlled !== undefined)) {
        console.error(
          [
            `A component is changing ${
              isControlled ? "a " : "an un"
            }controlled ${state} to be ${
              isControlled ? "un" : ""
            }controlled.`,
            "Elements should not switch from uncontrolled to controlled (or vice versa).",
            `Decide between using a controlled or uncontrolled ${state} ` +
              "element for the lifetime of the component.",
            "The nature of the state is determined during the first render.",
            "More info: https://fb.me/react-controlled-components",
          ].join("\n")
        )
      }
    }, [state, name, controlled])

    const { current: defaultValue } = React.useRef(defaultProp)

    React.useEffect(() => {
      if (!isControlled && defaultValue !== defaultProp) {
        console.error(
          [
            `A component is changing the default ${state} state of an uncontrolled form field.`,
            "This is likely caused by the value changing from undefined to a defined value, which should not happen.",
            "Decide between using a controlled or uncontrolled form field for the lifetime of the component.",
            "More info: https://fb.me/react-controlled-components",
          ].join("\n")
        )
      }
    }, [JSON.stringify(defaultProp)])
  }

  const setValueIfUncontrolled = React.useCallback(
    (newValue: T | ((prevValue: T) => T)) => {
      if (!isControlled) {
        setValue(newValue)
      }
    },
    []
  )

  return [value as T, setValueIfUncontrolled]
} 