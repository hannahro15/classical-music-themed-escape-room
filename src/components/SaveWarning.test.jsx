import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SAVE_RESULT } from '../progress/progressStorage'
import SaveWarning from './SaveWarning'

describe('SaveWarning', () => {
  it('renders nothing when saving works', () => {
    expect(
      renderToStaticMarkup(<SaveWarning saveResult={SAVE_RESULT.SAVED} />),
    ).toBe('')
  })

  it('announces when progress cannot be saved', () => {
    const markup = renderToStaticMarkup(
      <SaveWarning saveResult={SAVE_RESULT.FAILED} />,
    )

    expect(markup).toContain('role="status"')
    expect(markup).toContain(
      'Your progress can&#x27;t be saved in this browser, so it will be lost when you close this tab.',
    )
    expect(markup).not.toContain('Refresh the page')
  })

  it('asks the player to refresh when the save is from a newer version', () => {
    const markup = renderToStaticMarkup(
      <SaveWarning saveResult={SAVE_RESULT.NEWER_SAVE} />,
    )

    expect(markup).toContain('role="status"')
    expect(markup).toContain(
      'A newer version of the game is available. Refresh the page to get your saved progress.',
    )
    expect(markup).not.toContain('saved in this browser')
  })
})
