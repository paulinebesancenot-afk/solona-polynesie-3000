import { useState, useCallback } from 'react'
import { islands } from '../data/islands'
import type { Island } from '../types/island'

interface UseDartThrowReturn {
  selectedIsland: Island | null
  isThrowing: boolean
  throwDart: () => void
  reset: () => void
}

export function useDartThrow(): UseDartThrowReturn {
  const [selectedIsland, setSelectedIsland] = useState<Island | null>(null)
  const [isThrowing, setIsThrowing] = useState(false)

  const throwDart = useCallback(() => {
    if (isThrowing) return
    setIsThrowing(true)
    setSelectedIsland(null)

    setTimeout(() => {
      const pick = islands[Math.floor(Math.random() * islands.length)]
      setSelectedIsland(pick)
      setIsThrowing(false)
    }, 1500)
  }, [isThrowing])

  const reset = useCallback(() => {
    setSelectedIsland(null)
  }, [])

  return { selectedIsland, isThrowing, throwDart, reset }
}
