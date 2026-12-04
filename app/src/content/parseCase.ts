import {
  backtickIds,
  isTable,
  labeled,
  paragraphs,
  plainText,
  quoteParagraphs,
  section,
  sections,
  tableRows,
  tables,
} from './markdown'
import type {
  CaseData,
  Chapter,
  Character,
  Ending,
  Line,
  MapNode,
  MapPosition,
  Place,
  Spot,
} from './types'

const NARRATION_LABELS = new Set(['내레이션', '도입 내레이션'])

/** The scripts grade cases 입문/중급/고급; readers see plainer words. */
const LEVELS: Record<string, string> = { 입문: '쉬움', 중급: '보통', 고급: '어려움' }

const POSITIONS: Record<string, MapPosition> = {
  중앙: 'center',
  '왼쪽 위': 'top-left',
  '오른쪽 위': 'top-right',
  '왼쪽 아래': 'bottom-left',
  '오른쪽 아래': 'bottom-right',
  '아래 중앙': 'bottom-center',
}

/** "C4와 C5" → ["C4", "C5"] */
export function parseCondition(text: string): string[] {
  return text
    .split(/\s*(?:와|과|,|·|및)\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function splitIdTitle(heading: string) {
  const [id, ...rest] = heading.split(' · ')
  return { id: id.trim(), title: rest.join(' · ').trim() }
}

function parseMeta(line: string) {
  const imageId = backtickIds(line)[0] ?? null
  const meta = line
    .split(' · ')
    .map((seg) => seg.replace(/`[^`]*`/g, '').replace(/\*\*[^*]+\*\*/g, '').trim())
    .filter(Boolean)
  return { imageId, meta }
}

function parseCharacters(lines: string[]): Character[] {
  const [table] = tables(section(lines, 2, '인물 목록과 팝업').body)
  return table.rows.map(([id, name, role, intro, portrait]) => ({
    id,
    name,
    role,
    intro,
    portraitId: backtickIds(portrait)[0],
  }))
}

function makeLine(byName: Map<string, Character>) {
  return (label: string | null, text: string): Line => {
    if (label === null || NARRATION_LABELS.has(label)) {
      return { speaker: null, characterId: null, text }
    }
    return { speaker: label, characterId: byName.get(label)?.id ?? null, text }
  }
}

function parseChapter(
  heading: string,
  body: string[],
  toLine: ReturnType<typeof makeLine>,
): Chapter {
  const { id, title } = splitIdTitle(heading)
  const chapter: Chapter = {
    id,
    title,
    kind: 'story',
    meta: [],
    imageId: null,
    lines: [],
    spots: [],
    prompt: null,
    hint: null,
    pov: {},
  }
  let spotOrder: { place: string; cardId: string }[] = []

  for (const para of paragraphs(body)) {
    if (isTable(para)) {
      const { header, rows } = tableRows(para)
      const withCardColumn = header[0] === '카드'
      chapter.spots = rows.map((row, i): Spot => {
        const [cardId, place, discovery, images] = withCardColumn
          ? row
          : [spotOrder[i]?.cardId, ...row]
        return { cardId, place, discovery, imageIds: backtickIds(images) }
      })
      continue
    }
    const block = labeled(para)
    if (!block) {
      chapter.lines.push(toLine(null, plainText(para)))
      continue
    }
    switch (block.label) {
      case '장소':
        Object.assign(chapter, parseMeta(para[0]))
        break
      case '장소 선택':
        chapter.kind = 'investigation'
        spotOrder = block.text.split(' · ').map((seg) => {
          const m = /^(.*\S)\s+([A-Z]\d+)$/.exec(seg.trim())
          if (!m) throw new Error(`${id}: cannot read spot "${seg}"`)
          return { place: m[1], cardId: m[2] }
        })
        break
      case '화면 문구':
        chapter.kind = 'submit'
        chapter.prompt = block.text
        break
      case '막혔을 때':
        chapter.hint = block.text
        break
      default:
        chapter.lines.push(toLine(block.label, block.text))
    }
  }
  return chapter
}

function parsePov(lines: string[], chapters: Chapter[], byName: Map<string, Character>) {
  for (const sub of sections(section(lines, 2, '인물별 연재 본문').body, 3)) {
    const { id } = splitIdTitle(sub.heading)
    const chapter = chapters.find((c) => c.id === id)
    if (!chapter) throw new Error(`POV for unknown chapter ${id}`)
    for (const [name, text] of tables(sub.body)[0].rows) {
      const character = byName.get(name)
      if (!character) throw new Error(`${id}: unknown POV character ${name}`)
      chapter.pov[character.id] = text
    }
  }
}

function parseMap(lines: string[], characters: Character[], fallbackImageId: string | null) {
  const body = section(lines, 2, '인물 관계도').body
  const [nodeTable, edgeTable] = tables(body)
  let place: Place | null = null
  const nodes = nodeTable.rows.map(([id, position, content]): MapNode => {
    const pos = POSITIONS[position]
    if (!pos) throw new Error(`Unknown map position "${position}"`)
    const character = characters.find((c) => c.id === id)
    if (character) {
      return { id, position: pos, characterId: id, name: character.name, description: '' }
    }
    const [name, ...rest] = content.split(' · ')
    let description = rest.join(' · ').trim()
    if (pos === 'center') {
      const prose = paragraphs(body).filter((p) => !isTable(p)).map(plainText).join(' ')
      place = {
        nodeId: id,
        name: name.trim(),
        description,
        imageId: backtickIds(prose)[0] ?? fallbackImageId,
      }
    } else {
      // The rest of an extra node's cell is layout notes for the screen, not player text.
      description = description.split(/(?<=\.)\s/)[0]
    }
    return { id, position: pos, characterId: null, name: name.trim(), description }
  })
  if (!place) throw new Error('Map has no center node')
  const edges = edgeTable.rows.map(([from, to, label, kind, condition]) => ({
    from,
    to,
    label,
    kind,
    condition: parseCondition(condition),
  }))
  return { place: place as Place, nodes, edges }
}

function parseHost(hostLines: string[], byName: Map<string, Character>, toLine: ReturnType<typeof makeLine>) {
  const cardTable = tables(section(hostLines, 2, '진행과 단서').body).find((t) => t.header[0] === '카드')
  if (!cardTable) throw new Error('Host script has no card table')
  const cards = Object.fromEntries(
    cardTable.rows.map(([id, round, place, text]) => [id, { id, round, place, text }]),
  )

  const body = section(hostLines, 2, '결말').body
  const split = body.findIndex((l) => l.startsWith('#### 화면용 결말'))
  if (split < 0) throw new Error('Host script has no screen ending')
  const explanation = paragraphs(body.slice(0, split)).map(plainText)

  const culpritName = explanation
    .flatMap((p) => [...p.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]))
    .find((name) => byName.has(name))
  if (!culpritName) throw new Error('Cannot find the culprit in the ending')

  const ending: Ending = {
    id: '',
    title: '',
    lines: [],
    lastWords: {},
    culpritId: byName.get(culpritName)!.id,
    explanation,
    status: { characterId: '', label: '' },
  }
  for (const para of paragraphs(body.slice(split + 1))) {
    if (isTable(para)) {
      for (const [name, text] of tableRows(para).rows) {
        const character = byName.get(name)
        if (!character) throw new Error(`Unknown last-words character ${name}`)
        ending.lastWords[character.id] = text
      }
      continue
    }
    const status = /-50에서 (.+?) 노드에 ‘(.+?)’/.exec(para.join(' '))
    if (status) {
      const character = byName.get(status[1])
      if (!character) throw new Error(`Unknown status character ${status[1]}`)
      ending.status = { characterId: character.id, label: status[2] }
      continue
    }
    const block = labeled(para)
    if (block && /^[A-Z]-50\b/.test(block.label)) {
      const { id, title } = splitIdTitle(block.label)
      ending.id = id
      ending.title = title.split(' · ')[0]
    } else if (block?.label === '인물별 마지막 글') {
      continue
    } else {
      ending.lines.push(block ? toLine(block.label, block.text) : toLine(null, plainText(para)))
    }
  }
  return { cards, ending }
}

export function parseCase(slug: string, uiText: string, hostText: string): CaseData {
  const lines = uiText.split('\n')
  const titleLine = lines.find((l) => l.startsWith('# '))
  if (!titleLine) throw new Error(`${slug}: missing title`)

  const characters = parseCharacters(lines)
  const byName = new Map(characters.map((c) => [c.name, c]))
  const toLine = makeLine(byName)

  const chapters = sections(section(lines, 2, '본문').body, 3).map((s) =>
    parseChapter(s.heading, s.body, toLine),
  )
  parsePov(lines, chapters, byName)

  const coverImageId = chapters.find((c) => c.imageId)?.imageId ?? null
  const { place, nodes, edges } = parseMap(lines, characters, coverImageId)
  const questions = tables(section(lines, 2, '단서로 다시 묻기').body)[0].rows.map(
    ([name, question, condition, answer]) => {
      const character = byName.get(name)
      if (!character) throw new Error(`${slug}: unknown question character ${name}`)
      return { characterId: character.id, question, condition: parseCondition(condition), answer }
    },
  )
  const hostLines = hostText.split('\n')
  const { cards, ending } = parseHost(hostLines, byName, toLine)
  const header = hostLines.find((l) => l.startsWith('진행자'))
  if (!header) throw new Error(`${slug}: missing play-time line`)
  const [, duration = '', level = ''] = header.split(' · ').map((s) => s.trim())
  const synopsis = quoteParagraphs(section(hostLines, 2, '도입').body).join('\n\n')

  return {
    slug,
    number: slug.slice(0, 2),
    title: titleLine.slice(2).split(' · ')[0].trim(),
    duration,
    level: LEVELS[level] ?? level,
    synopsis,
    coverImageId,
    characters,
    chapters,
    cards,
    questions,
    place,
    nodes,
    edges,
    ending,
  }
}
