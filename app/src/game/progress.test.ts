// The five checks in docs/caseveil-web-game-plan.md, "첫 사건 검증 기준", on 〈사라진 첫 음〉.
import { describe, expect, it } from 'vitest'
import { cases } from '../content'
import { fixtureCase } from '../test/fixture'
import {
  alibiFor,
  initialProgress,
  nextAlibi,
  povPassage,
  questionsFor,
  reduce,
  search,
  visibleEdges,
  visibleNodes,
  type Action,
  type Progress,
} from './progress'

const c = cases[0]
const play = (p: Progress, ...actions: Action[]) => actions.reduce((s, a) => reduce(c, s, a), p)
const chapter = (id: string) => c.chapters.find((ch) => ch.id === id)!

const start = play(initialProgress(c), { type: 'choosePov', characterId: 'A-YC' })
const atStatements = play(start, { type: 'next' })
const atFirstSearch = play(atStatements, { type: 'next' })

describe('1. 도입의 인물 소개와 첫 진술의 알리바이', () => {
  it('shows every introduction from A-00 but alibis only from A-10', () => {
    expect(start.current).toBe('A-00')
    for (const ch of c.characters) {
      expect(ch.intro).toBeTruthy()
      expect(alibiFor(c, start, ch.id)).toBeNull()
    }
    expect(atStatements.current).toBe('A-10')
    const firstStatement = chapter('A-10').lines.find((l) => l.characterId === 'A-BI')!.text
    expect(alibiFor(c, atStatements, 'A-BI')).toBe(firstStatement)
    for (const ch of c.characters) expect(alibiFor(c, atStatements, ch.id)).toBeTruthy()
  })
})

describe('2. 첫 조사 장', () => {
  it('opens A1–A3 in any order, adds 배이든’s question on A2, then unlocks the next chapter', () => {
    expect(play(atFirstSearch, { type: 'next' }).current).toBe('A-20')
    expect(povPassage(atFirstSearch, chapter('A-20'))).toBeNull()

    const afterA2 = play(atFirstSearch, { type: 'openCard', cardId: 'A2' })
    expect(questionsFor(c, atFirstSearch, 'A-BI')).toHaveLength(0)
    expect(questionsFor(c, afterA2, 'A-BI').map((q) => q.condition)).toEqual([['A2']])

    const done = play(afterA2, { type: 'openCard', cardId: 'A3' }, { type: 'openCard', cardId: 'A1' })
    expect(povPassage(done, chapter('A-20'))).toBe(chapter('A-20').pov['A-YC'])
    expect(play(done, { type: 'next' }).current).toBe('A-30')
  })

  it('does not open cards of a chapter not yet reached', () => {
    expect(play(atFirstSearch, { type: 'openCard', cardId: 'A5' }).opened).toEqual([])
  })

  it('reveals the relation tied to A6 only after A6', () => {
    const tiedToA6 = c.edges.filter((e) => e.condition.includes('A6'))
    expect(tiedToA6.length).toBeGreaterThan(0)
    const atSecond = play(
      atFirstSearch,
      { type: 'openCard', cardId: 'A1' },
      { type: 'openCard', cardId: 'A2' },
      { type: 'openCard', cardId: 'A3' },
      { type: 'next' },
    )
    expect(visibleEdges(c, atSecond).filter((e) => tiedToA6.includes(e))).toEqual([])
    const afterA6 = play(atSecond, { type: 'openCard', cardId: 'A6' })
    expect(visibleEdges(c, afterA6).filter((e) => tiedToA6.includes(e))).toEqual(tiedToA6)
  })
})

describe('3. 시점 전환', () => {
  it('keeps chapter and cards, and search follows the new POV and opened cards only', () => {
    const before = play(atFirstSearch, { type: 'openCard', cardId: 'A1' })
    const switched = play(before, { type: 'choosePov', characterId: 'A-OH' })
    expect(switched).toMatchObject({ povId: 'A-OH', current: 'A-20', opened: ['A1'], reached: before.reached })

    const yunOnly = chapter('A-00').pov['A-YC'].slice(0, 12)
    const ohOnly = chapter('A-00').pov['A-OH'].slice(0, 12)
    expect(search(c, before, yunOnly)).not.toHaveLength(0)
    expect(search(c, switched, yunOnly)).toHaveLength(0)
    expect(search(c, switched, ohOnly)).not.toHaveLength(0)

    expect(search(c, switched, c.cards.A1.text).map((h) => h.kind)).toEqual(['card'])
    expect(search(c, switched, c.cards.A5.text)).toHaveLength(0)
  })
})

function finishInvestigation(p: Progress) {
  return play(
    p,
    ...['A1', 'A2', 'A3'].map((cardId): Action => ({ type: 'openCard', cardId })),
    { type: 'next' },
    ...['A4', 'A5', 'A6'].map((cardId): Action => ({ type: 'openCard', cardId })),
    { type: 'next' },
  )
}

const readAllAlibis = (p: Progress) =>
  play(p, ...c.characters.map((ch): Action => ({ type: 'readAlibi', characterId: ch.id })))

describe('알리바이를 모두 읽어야 지목', () => {
  const atSubmit = finishInvestigation(atFirstSearch)

  it('points to the next unread alibi, wrapping around', () => {
    const read = (...ids: string[]) => ({ ...atSubmit, alibisRead: ids })
    expect(nextAlibi(c, read('A-YC'), 'A-YC')).toBe('A-BI')
    expect(nextAlibi(c, read('A-YC', 'A-BI'), 'A-OH')).toBe('A-JD')
    expect(nextAlibi(c, read('A-YC', 'A-BI', 'A-JD', 'A-OH'), 'A-JD')).toBe('A-OH')
    expect(nextAlibi(c, read('A-YC', 'A-BI', 'A-JD', 'A-OH'), 'A-OH')).toBeNull()
  })

  it('ignores alibis before the statement chapter', () => {
    expect(play(start, { type: 'readAlibi', characterId: 'A-BI' }).alibisRead).toEqual([])
  })

  it('blocks naming a suspect and submitting until all four alibis are read', () => {
    const threeRead = play(
      atSubmit,
      ...['A-YC', 'A-BI', 'A-JD'].map((id): Action => ({ type: 'readAlibi', characterId: id })),
    )
    const tried = play(threeRead, { type: 'editDraft', suspectId: 'A-BI', reasoning: '근거' }, { type: 'submit' })
    expect(tried.draft).toEqual({ suspectId: '', reasoning: '' })
    expect(tried.submitted).toBe(false)
    expect(play(threeRead, { type: 'editDraft', reasoning: '초안' }).draft.reasoning).toBe('초안')

    const allRead = play(threeRead, { type: 'readAlibi', characterId: 'A-OH' })
    const done = play(allRead, { type: 'editDraft', suspectId: 'A-BI', reasoning: '근거' }, { type: 'submit' })
    expect(done.submitted).toBe(true)
  })
})

describe('4. 추리 초안과 결말 열기', () => {
  const atSubmit = readAllAlibis(finishInvestigation(atFirstSearch))

  it('keeps the draft while rereading earlier chapters', () => {
    expect(atSubmit.current).toBe('A-40')
    const drafted = play(atSubmit, { type: 'editDraft', suspectId: 'A-BI', reasoning: '영수증은 발급 순간뿐' })
    const back = play(drafted, { type: 'goto', chapterId: 'A-20' }, { type: 'goto', chapterId: 'A-40' })
    expect(back.draft).toEqual({ suspectId: 'A-BI', reasoning: '영수증은 발급 순간뿐' })
  })

  it('needs a suspect and reasoning to submit, and submission before the ending', () => {
    expect(play(atSubmit, { type: 'submit' }).submitted).toBe(false)
    expect(play(atSubmit, { type: 'editDraft', suspectId: 'A-BI' }, { type: 'submit' }).submitted).toBe(false)
    expect(play(atSubmit, { type: 'openEnding' }).endingOpened).toBe(false)

    const submitted = play(atSubmit, { type: 'editDraft', suspectId: 'A-BI', reasoning: '폴더' }, { type: 'submit' })
    expect(submitted.submitted).toBe(true)
    expect(play(submitted, { type: 'editDraft', reasoning: 'x' }).draft.reasoning).toBe('폴더')

    const ended = play(submitted, { type: 'openEnding' })
    expect(ended).toMatchObject({ endingOpened: true, current: 'A-50' })
    expect(play(ended, { type: 'reviseSubmission' }).submitted).toBe(true)
    expect(search(c, ended, chapter('A-00').pov['A-YC'].slice(0, 8))).not.toHaveLength(0)
  })
})

describe('extra map node', () => {
  it('shows a party without a portrait only once one of its relations is revealed', () => {
    const f = fixtureCase()
    const p = reduce(f, initialProgress(f), { type: 'choosePov', characterId: 'Z-GA' })
    expect(visibleNodes(f, p).some((n) => n.id === 'Z-X')).toBe(false)
    expect(visibleNodes(f, { ...p, opened: ['Z3'] }).some((n) => n.id === 'Z-X')).toBe(true)
  })
})
