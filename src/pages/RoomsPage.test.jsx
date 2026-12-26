import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { SAVE_RESULT } from '../progress/progressStorage'
import GameProgressContext from '../progress/useGameProgress'
import RoomsPage from './RoomsPage'

function getResetButton(saveResult) {
  const progress = {
    saveResult,
    isRoomUnlocked: () => true,
    isSolved: () => false,
    solve: () => {},
    reset: () => {},
  }

  const markup = renderToStaticMarkup(
    <MemoryRouter>
      <GameProgressContext.Provider value={progress}>
        <RoomsPage />
      </GameProgressContext.Provider>
    </MemoryRouter>,
  )

  return markup.match(/<button[^>]*>Reset progress<\/button>/)[0]
}

describe('Reset progress button', () => {
  it('is disabled when the save is from a newer version', () => {
    expect(getResetButton(SAVE_RESULT.NEWER_SAVE)).toContain('disabled')
  })

  it.each([SAVE_RESULT.SAVED, SAVE_RESULT.FAILED])(
    'can be used when the save result is "%s"',
    (saveResult) => {
      expect(getResetButton(saveResult)).not.toContain('disabled')
    },
  )
})
