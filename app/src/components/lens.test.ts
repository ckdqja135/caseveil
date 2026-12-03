import { describe, expect, it } from 'vitest'
import { lensBackground } from './lens'

/** The source pixel shown at the lens centre, read back from the CSS it produces. */
function centre(style: ReturnType<typeof lensBackground>, r: number, zoom: number, screenPerSource: number) {
  const [x, y] = style.backgroundPosition.split(' ').map(parseFloat)
  return [(r - x) / zoom / screenPerSource, (r - y) / zoom / screenPerSource]
}

describe('lensBackground', () => {
  it('centres a whole picture on the pointer', () => {
    const img = { kind: 'image', url: 'a.png', alt: '' } as const
    const style = lensBackground(img, 600, 400, 150, 100, 3, 90)
    expect(style.backgroundSize).toBe('1800px 1200px')
    expect(centre(style, 90, 3, 1)).toEqual([150, 100])
  })

  it('maps a board region back to the right spot on the whole board', () => {
    const img = {
      kind: 'sprite',
      url: 'board.png',
      alt: '',
      x: 100,
      y: 50,
      width: 200,
      height: 200,
      atlasWidth: 1000,
      atlasHeight: 800,
    } as const
    // Region shown 400px wide → 2 screen px per source px; pointer at the region's centre.
    const style = lensBackground(img, 400, 400, 200, 200, 2, 10)
    expect(style.backgroundSize).toBe('4000px 3200px')
    expect(centre(style, 10, 2, 2)).toEqual([100 + 100, 50 + 100])
  })
})
