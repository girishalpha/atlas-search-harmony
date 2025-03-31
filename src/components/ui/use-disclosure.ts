"use client"

import * as React from "react"

export interface UseDisclosureProps {
  isOpen?: boolean
  defaultIsOpen?: boolean
  onOpen?(): void
  onClose?(): void
}

export function useDisclosure(props: UseDisclosureProps = {}) {
  const {
    onClose: onCloseProp,
    onOpen: onOpenProp,
    isOpen: isOpenProp,
    defaultIsOpen,
  } = props

  const [isOpenState, setIsOpen] = React.useState(defaultIsOpen || false)
  const isOpen = isOpenProp !== undefined ? isOpenProp : isOpenState

  const onClose = React.useCallback(() => {
    if (!isOpenProp) {
      setIsOpen(false)
    }
    onCloseProp?.()
  }, [isOpenProp, onCloseProp])

  const onOpen = React.useCallback(() => {
    if (!isOpenProp) {
      setIsOpen(true)
    }
    onOpenProp?.()
  }, [isOpenProp, onOpenProp])

  const onToggle = React.useCallback(() => {
    if (isOpen) {
      onClose()
    } else {
      onOpen()
    }
  }, [isOpen, onOpen, onClose])

  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  }
} 