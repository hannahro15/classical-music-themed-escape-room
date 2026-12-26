export const PROGRESS_STORAGE_KEY = 'classical-music-escape-room-progress'
export const PROGRESS_VERSION = 1

export const SAVE_RESULT = {
  SAVED: 'saved',
  // Storage is blocked or full.
  FAILED: 'failed',
  // The stored save is from a newer version of the game, so it was left alone.
  NEWER_SAVE: 'newer-save',
}

function isSavedProgress(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    value.version === PROGRESS_VERSION &&
    Array.isArray(value.solvedPuzzleIds) &&
    value.solvedPuzzleIds.every((puzzleId) => typeof puzzleId === 'string')
  )
}

export function loadSolvedPuzzleIds(storage) {
  try {
    const store = storage ?? globalThis.localStorage
    const saved = store.getItem(PROGRESS_STORAGE_KEY)

    if (!saved) {
      return []
    }

    const parsed = JSON.parse(saved)

    if (!isSavedProgress(parsed)) {
      return []
    }

    return [...new Set(parsed.solvedPuzzleIds)]
  } catch {
    return []
  }
}

export function saveSolvedPuzzleIds(solvedPuzzleIds, storage) {
  try {
    const store = storage ?? globalThis.localStorage
    const saved = store.getItem(PROGRESS_STORAGE_KEY)
    let parsed

    try {
      parsed = JSON.parse(saved)
    } catch {
      // Invalid JSON contains no progress we can preserve.
    }

    if (
      typeof parsed?.version === 'number' &&
      parsed.version > PROGRESS_VERSION
    ) {
      return SAVE_RESULT.NEWER_SAVE
    }

    store.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: PROGRESS_VERSION,
        solvedPuzzleIds,
      }),
    )
    return SAVE_RESULT.SAVED
  } catch {
    // The game keeps working in memory if storage is blocked or full.
    return SAVE_RESULT.FAILED
  }
}
