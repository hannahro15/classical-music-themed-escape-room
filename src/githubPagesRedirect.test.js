import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it, vi } from 'vitest'

const notFoundHtml = readFileSync(
  new URL('../public/404.html', import.meta.url),
  'utf8',
)
const indexHtml = readFileSync(
  new URL('../index.html', import.meta.url),
  'utf8',
)
const scriptFrom = (html) => html.match(/<script>([\s\S]*?)<\/script>/)[1]
const notFoundScript = scriptFrom(notFoundHtml)
const indexScript = scriptFrom(indexHtml)
const origin = 'https://example.github.io'
const base = '/classical-music-themed-escape-room/'

function redirectFromNotFound(path) {
  const url = new URL(path, origin)
  const location = {
    origin: url.origin,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    replace: vi.fn(),
  }
  runInNewContext(notFoundScript, { location, URL })
  expect(location.replace).toHaveBeenCalledOnce()
  return new URL(location.replace.mock.calls[0][0])
}

function restoreAtIndex(url, SearchParamsClass = URLSearchParams) {
  const history = { replaceState: vi.fn() }

  runInNewContext(indexScript, {
    location: url,
    history,
    URLSearchParams: SearchParamsClass,
  })

  return history.replaceState
}

describe('GitHub Pages deep links', () => {
  it.each([
    `${base}rooms`,
    `${base}rooms/practice-room`,
    `${base}rooms/practice-room?hint=a%26b&next=%2Frooms#puzzle`,
    `${base}no-such-page`,
  ])('restores %s without adding history entries', (path) => {
    const redirected = redirectFromNotFound(path)

    expect(redirected.pathname).toBe(base)
    expect(restoreAtIndex(redirected)).toHaveBeenCalledExactlyOnceWith(
      null,
      '',
      path,
    )
  })

  it('restores direct links when URLSearchParams.size is unavailable', () => {
    class URLSearchParamsWithoutSize extends URLSearchParams {
      get size() {
        return undefined
      }
    }

    const path = `${base}rooms/practice-room`
    const redirected = redirectFromNotFound(path)

    expect(
      restoreAtIndex(redirected, URLSearchParamsWithoutSize),
    ).toHaveBeenCalledExactlyOnceWith(null, '', path)
  })
  it('does not interpret ordinary queries or redirects outside the app', () => {
    expect(
      restoreAtIndex(new URL(`${base}?room=practice-room`, origin)),
    ).not.toHaveBeenCalled()
    const outsideApp = new URL(base, origin)
    outsideApp.searchParams.set('__spa_redirect', '//other.example/path')
    expect(restoreAtIndex(outsideApp)).not.toHaveBeenCalled()
  })
})
