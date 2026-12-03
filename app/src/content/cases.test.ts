import { describe, expect, it } from 'vitest'
import { resolveImage } from './assets'
import { cases } from './index'

const ID = /^[A-Z](\d+|-\d\d)$/

describe('scenario documents', () => {
  it('loads all thirteen cases', () => {
    expect(cases.map((c) => c.number)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13'])
  })

  for (const c of cases) {
    describe(`${c.number} ${c.title}`, () => {
      const charIds = c.characters.map((ch) => ch.id)
      const chapterIds = new Set(c.chapters.map((ch) => ch.id))

      it('has a public background for the case intro', () => {
        expect(c.synopsis.length).toBeGreaterThan(40)
        expect(c.synopsis).not.toMatch(/^>/)
        const paragraphs = c.synopsis.split('\n\n')
        expect(paragraphs.length).toBeGreaterThanOrEqual(3)
        expect(paragraphs.length).toBeLessThanOrEqual(4)
      })

      it('has play time and level', () => {
        expect(c.duration).toMatch(/^약 \d+분$/)
        expect(['입문', '중급', '고급']).toContain(c.level)
      })

      it('has four characters with portraits', () => {
        expect(c.characters).toHaveLength(4)
        for (const ch of c.characters) expect(resolveImage(ch.portraitId)?.kind).toBe('sprite')
      })

      it('follows intro → statements → two investigations → submission', () => {
        expect(c.chapters.map((ch) => ch.kind)).toEqual([
          'story',
          'story',
          'investigation',
          'investigation',
          'submit',
        ])
        const submit = c.chapters[4]
        expect(submit.prompt).toBeTruthy()
        expect(submit.hint).toBeTruthy()
      })

      it('has a first-person passage for every character in every chapter', () => {
        for (const ch of c.chapters) expect(Object.keys(ch.pov).sort()).toEqual([...charIds].sort())
      })

      it('lets every character give a first statement', () => {
        const spoke = new Set(c.chapters[1].lines.map((l) => l.characterId))
        for (const id of charIds) expect(spoke).toContain(id)
      })

      it('links every investigation spot to a host card and known images', () => {
        const spots = c.chapters.flatMap((ch) => ch.spots)
        expect(spots.map((s) => s.cardId).sort()).toEqual(Object.keys(c.cards).sort())
        for (const s of spots) {
          expect(s.place).toBe(c.cards[s.cardId].place)
          expect(s.discovery).toMatch(/^“/)
          for (const id of s.imageIds) expect(resolveImage(id), id).not.toBeNull()
        }
      })

      it('resolves chapter and place images', () => {
        expect(c.coverImageId).not.toBeNull()
        for (const ch of c.chapters) if (ch.imageId) expect(resolveImage(ch.imageId), ch.imageId).not.toBeNull()
        expect(resolveImage(c.place.imageId!)).not.toBeNull()
      })

      it('uses only known chapter and card ids in conditions', () => {
        const conditions = [...c.questions, ...c.edges].flatMap((q) => q.condition)
        for (const id of conditions) {
          expect(id).toMatch(ID)
          expect(chapterIds.has(id) || id in c.cards, id).toBe(true)
        }
        for (const q of c.questions) expect(charIds).toContain(q.characterId)
      })

      it('places the venue in the center and the four characters around it', () => {
        expect(c.nodes.filter((n) => n.position === 'center').map((n) => n.id)).toEqual([c.place.nodeId])
        expect(c.nodes.filter((n) => n.characterId).map((n) => n.characterId).sort()).toEqual(
          [...charIds].sort(),
        )
        const nodeIds = new Set(c.nodes.map((n) => n.id))
        for (const e of c.edges) {
          expect(nodeIds.has(e.from) && nodeIds.has(e.to), `${e.from}→${e.to}`).toBe(true)
        }
      })

      it('has a full ending', () => {
        const prefix = c.chapters[0].id[0]
        expect(c.ending.id).toBe(`${prefix}-50`)
        expect(c.ending.title).toBeTruthy()
        expect(c.ending.lines.length).toBeGreaterThan(1)
        expect(Object.keys(c.ending.lastWords).sort()).toEqual([...charIds].sort())
        expect(charIds).toContain(c.ending.culpritId)
        expect(c.ending.status.characterId).toBe(c.ending.culpritId)
        expect(c.ending.status.label).toBeTruthy()
        expect(c.ending.explanation.length).toBeGreaterThan(0)
      })
    })
  }
})

describe('사라진 첫 음 details', () => {
  const c = cases[0]

  it('reads chapter meta, dialogue and spots', () => {
    const [intro, statements, first] = c.chapters
    expect(intro).toMatchObject({ id: 'A-00', title: '빈 받침대', meta: ['청음실', '19:30'], imageId: 'archive.scene' })
    expect(intro.lines[1]).toMatchObject({ speaker: '오한결', characterId: 'A-OH' })
    expect(intro.lines[0].speaker).toBeNull()
    expect(statements.imageId).toBe('archive.reception')
    expect(first.spots.map((s) => [s.cardId, s.place, s.imageIds])).toEqual([
      ['A1', '청음실', ['archive.scene']],
      ['A2', '접수대', ['archive.receipt']],
      ['A3', '경비 데스크', []],
    ])
    expect(c.chapters[3].spots[1].imageIds).toEqual(['archive.folder', 'archive.disc'])
  })

  it('reads questions, map and ending', () => {
    expect(c.questions.find((q) => q.condition[0] === 'A2')?.characterId).toBe('A-BI')
    expect(c.edges.find((e) => e.kind === '갈등')).toMatchObject({ from: 'A-YC', to: 'A-BI', condition: ['A6'] })
    expect(c.place).toMatchObject({ nodeId: 'A-ARCHIVE', name: '시립 소리기록관', imageId: 'archive.scene' })
    expect(c.ending).toMatchObject({ id: 'A-50', title: '첫 방송', culpritId: 'A-BI' })
    expect(c.ending.status).toEqual({ characterId: 'A-BI', label: '원본 반출' })
    expect(c.ending.lines[1]).toMatchObject({ characterId: 'A-BI' })
  })

  it('splits compound conditions and reads extra map nodes', () => {
    const c3 = cases[2]
    expect(c3.questions.some((q) => q.condition.join() === 'C4,C5')).toBe(true)
    expect(c3.nodes.find((n) => n.id === 'C-SAND')).toEqual({
      id: 'C-SAND',
      position: 'bottom-center',
      characterId: null,
      name: '모래',
      description: '응찰에 쓰인 별칭.',
    })
  })
})
