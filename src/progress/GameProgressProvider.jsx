import { useCallback, useEffect, useMemo, useState } from 'react'
import rooms from '../data/rooms'
import { isRoomUnlocked as isRoomUnlockedInCore } from './progress'
import {
  loadSolvedPuzzleIds,
  SAVE_RESULT,
  saveSolvedPuzzleIds,
} from './progressStorage'
import GameProgressContext from './useGameProgress'

function GameProgressProvider({ children }) {
  const [solvedPuzzleIds, setSolvedPuzzleIds] = useState(loadSolvedPuzzleIds)
  const [saveResult, setSaveResult] = useState(SAVE_RESULT.SAVED)

  useEffect(() => {
    setSaveResult(saveSolvedPuzzleIds(solvedPuzzleIds))
  }, [solvedPuzzleIds])

  const solve = useCallback((puzzleId) => {
    setSolvedPuzzleIds((current) =>
      current.includes(puzzleId) ? current : [...current, puzzleId],
    )
  }, [])

  const reset = useCallback(() => {
    const result = saveSolvedPuzzleIds([])
    setSaveResult(result)

    // Another tab may have saved from a newer version since the last save here.
    // That save isn't cleared, so don't make it look as if it was.
    if (result !== SAVE_RESULT.NEWER_SAVE) {
      setSolvedPuzzleIds([])
    }
  }, [])

  const value = useMemo(() => {
    const isSolved = (puzzleId) => solvedPuzzleIds.includes(puzzleId)

    const isRoomUnlocked = (roomId) => {
      // Keep every room open in development so rooms can be built without
      // playing through the earlier ones first. Only this hook skips the locks;
      // the core rules and the production build still enforce them.
      if (import.meta.env.DEV) {
        return true
      }

      return isRoomUnlockedInCore(rooms, roomId, solvedPuzzleIds)
    }

    return { saveResult, isRoomUnlocked, isSolved, solve, reset }
  }, [saveResult, solvedPuzzleIds, solve, reset])

  return (
    <GameProgressContext.Provider value={value}>
      {children}
    </GameProgressContext.Provider>
  )
}

export default GameProgressProvider
