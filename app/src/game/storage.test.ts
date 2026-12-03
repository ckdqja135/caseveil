// "첫 사건 검증 기준" 5: reopening restores chapter, POV, investigation and ending state.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cases } from '../content'
import { initialProgress, reduce, type Action, type Progress } from './progress'
import { loadProgress, saveProgress } from './storage'

beforeEach(() => {
  const store = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  })
})

describe('5. 이어 읽기', () => {
  const [c1, c2] = cases
  const play = (p: Progress, ...actions: Action[]) => actions.reduce((s, a) => reduce(c1, s, a), p)

  it('restores each case separately', () => {
    const p = play(
      initialProgress(c1),
      { type: 'choosePov', characterId: 'A-JD' },
      { type: 'next' },
      { type: 'next' },
      { type: 'openCard', cardId: 'A2' },
    )
    saveProgress(c1, p)
    expect(loadProgress(c2)).toBeNull()
    saveProgress(c2, reduce(c2, initialProgress(c2), { type: 'choosePov', characterId: 'B-IS' }))

    expect(loadProgress(c1)).toEqual(p)
    expect(loadProgress(c1)).toMatchObject({ povId: 'A-JD', current: 'A-20', opened: ['A2'] })
    expect(loadProgress(c2)?.povId).toBe('B-IS')
  })

  it('ignores unreadable saved data', () => {
    localStorage.setItem(`caseveil:progress:${c1.slug}`, '{broken')
    expect(loadProgress(c1)).toBeNull()
  })
})
