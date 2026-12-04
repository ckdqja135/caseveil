// How the scripts' Markdown shapes are read, checked on a made-up case (src/test/fixture.ts).
import { describe, expect, it } from 'vitest'
import { fixtureCase } from '../test/fixture'

const c = fixtureCase()

describe('parseCase', () => {
  it('reads the case header and public background', () => {
    expect(c).toMatchObject({ number: '99', title: '시험 사건', duration: '약 30분', level: '쉬움' })
    expect(c.synopsis).toBe('첫째 문단입니다. 같은 문단의 둘째 줄입니다.\n\n둘째 문단입니다.')
    expect(c.coverImageId).toBe('archive.scene')
  })

  it('reads chapters, meta, narration and dialogue', () => {
    expect(c.chapters.map((ch) => [ch.id, ch.kind])).toEqual([
      ['Z-00', 'story'],
      ['Z-10', 'story'],
      ['Z-20', 'investigation'],
      ['Z-30', 'investigation'],
      ['Z-40', 'submit'],
    ])
    const [first] = c.chapters
    expect(first).toMatchObject({ title: '첫 장면', meta: ['시험실', '20:00'], imageId: 'archive.scene' })
    expect(first.lines).toEqual([
      { speaker: null, characterId: null, text: '문이 닫혀 있다.' },
      { speaker: '가람', characterId: 'Z-GA', text: '“처음 봤어요.”' },
    ])
    expect(c.chapters[4]).toMatchObject({ prompt: '“누가 가져갔나요?”', hint: '“발자국을 보세요.”' })
    expect(c.chapters[2].pov['Z-NA']).toBe('나래의 Z-20 글')
  })

  it('reads both investigation table layouts', () => {
    expect(c.chapters[2].spots.map((s) => [s.cardId, s.place, s.imageIds])).toEqual([
      ['Z1', '책상', ['archive.scene', 'archive.disc']],
      ['Z2', '서랍', []],
    ])
    expect(c.chapters[3].spots.map((s) => [s.cardId, s.place, s.imageIds])).toEqual([
      ['Z3', '창고', []],
      ['Z4', '계단', []],
      ['Z5', '옥상', ['archive.folder']],
    ])
    expect(c.cards.Z4).toEqual({ id: 'Z4', round: '2', place: '계단', text: '계단 카드.' })
  })

  it('reads characters, questions and compound conditions', () => {
    expect(c.characters.map((ch) => ch.id)).toEqual(['Z-GA', 'Z-NA', 'Z-DA', 'Z-RA'])
    expect(c.questions.map((q) => [q.characterId, q.condition])).toEqual([
      ['Z-NA', ['Z2']],
      ['Z-RA', ['Z4', 'Z5']],
    ])
  })

  it('reads the map, including an extra party without a portrait', () => {
    expect(c.place).toEqual({
      nodeId: 'Z-ROOM',
      name: '시험관',
      description: '시험 사건이 벌어진 곳',
      imageId: 'archive.reception',
    })
    expect(c.nodes.find((n) => n.id === 'Z-X')).toEqual({
      id: 'Z-X',
      position: 'bottom-center',
      characterId: null,
      name: '손님',
      description: '이름만 남긴 방문자.',
    })
    expect(c.edges.map((e) => [e.from, e.to, e.kind, e.condition])).toEqual([
      ['Z-GA', 'Z-ROOM', '업무', ['Z-00']],
      ['Z-NA', 'Z-RA', '갈등', ['Z2']],
      ['Z-RA', 'Z-X', '업무', ['Z3']],
    ])
  })

  it('reads the ending, the culprit and the map status', () => {
    expect(c.ending).toMatchObject({ id: 'Z-50', title: '마지막 장면', culpritId: 'Z-RA' })
    expect(c.ending.lines).toEqual([
      { speaker: null, characterId: null, text: '문이 다시 열린다.' },
      { speaker: '라희', characterId: 'Z-RA', text: '“제가 가져갔어요.”' },
    ])
    expect(c.ending.lastWords['Z-DA']).toBe('다온의 마지막 글')
    expect(c.ending.status).toEqual({ characterId: 'Z-RA', label: '깃발 반출' })
    expect(c.ending.explanation).toEqual(['범인은 **라희**다. **Z4**와 Z5가 가리킨다.', '진행자가 읽는 결말.'])
  })
})
