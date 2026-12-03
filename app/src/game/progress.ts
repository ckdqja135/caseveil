import type { CaseData, Chapter, Line, MapEdge, MapNode } from '../content/types'

export interface Progress {
  povId: string | null
  /** Chapter on screen. */
  current: string
  /** Chapters reached, in reading order. The ending id is added when it is opened. */
  reached: string[]
  opened: string[]
  /** Characters whose alibi the reader has opened in their card. */
  alibisRead: string[]
  draft: { suspectId: string; reasoning: string }
  submitted: boolean
  endingOpened: boolean
}

export type Action =
  | { type: 'choosePov'; characterId: string }
  | { type: 'goto'; chapterId: string }
  | { type: 'next' }
  | { type: 'openCard'; cardId: string }
  | { type: 'readAlibi'; characterId: string }
  | { type: 'editDraft'; suspectId?: string; reasoning?: string }
  | { type: 'submit' }
  | { type: 'reviseSubmission' }
  | { type: 'openEnding' }

export function initialProgress(c: CaseData): Progress {
  return {
    povId: null,
    current: c.chapters[0].id,
    reached: [],
    opened: [],
    alibisRead: [],
    draft: { suspectId: '', reasoning: '' },
    submitted: false,
    endingOpened: false,
  }
}

export function chapterById(c: CaseData, id: string): Chapter | undefined {
  return c.chapters.find((ch) => ch.id === id)
}

/** Investigation chapters finish once all their cards are open; story chapters at once. */
export function isChapterComplete(p: Progress, ch: Chapter): boolean {
  if (ch.kind === 'investigation') return ch.spots.every((s) => p.opened.includes(s.cardId))
  return ch.kind === 'story'
}

export function isMet(p: Progress, condition: string[]): boolean {
  return condition.every((id) => (/-\d\d$/.test(id) ? p.reached.includes(id) : p.opened.includes(id)))
}

/** A suspect can be named only after every character's alibi has been read. */
export function unreadAlibis(c: CaseData, p: Progress): string[] {
  return c.characters.map((ch) => ch.id).filter((id) => !p.alibisRead.includes(id))
}

/** Whose alibi to read after this one: the next unread person after them, else simply the next person. */
export function nextAlibi(c: CaseData, p: Progress, characterId: string): string | null {
  const ids = c.characters.map((ch) => ch.id)
  const i = ids.indexOf(characterId)
  const rotation = [...ids.slice(i + 1), ...ids.slice(0, i)]
  return rotation.find((id) => !p.alibisRead.includes(id)) ?? ids[i + 1] ?? null
}

export function canSubmit(c: CaseData, p: Progress): boolean {
  return unreadAlibis(c, p).length === 0 && p.draft.suspectId !== '' && p.draft.reasoning.trim() !== ''
}

export function reduce(c: CaseData, p: Progress, a: Action): Progress {
  switch (a.type) {
    case 'choosePov':
      if (p.povId === null) {
        const first = c.chapters[0].id
        return { ...p, povId: a.characterId, current: first, reached: [first] }
      }
      return { ...p, povId: a.characterId }
    case 'goto':
      return p.reached.includes(a.chapterId) ? { ...p, current: a.chapterId } : p
    case 'next': {
      const index = c.chapters.findIndex((ch) => ch.id === p.current)
      const chapter = c.chapters[index]
      const next = c.chapters[index + 1]
      if (!chapter || !next || !isChapterComplete(p, chapter)) return p
      const reached = p.reached.includes(next.id) ? p.reached : [...p.reached, next.id]
      return { ...p, current: next.id, reached }
    }
    case 'openCard': {
      const inReachedChapter = c.chapters.some(
        (ch) => p.reached.includes(ch.id) && ch.spots.some((s) => s.cardId === a.cardId),
      )
      if (!inReachedChapter || p.opened.includes(a.cardId)) return p
      return { ...p, opened: [...p.opened, a.cardId] }
    }
    case 'readAlibi':
      if (!alibiFor(c, p, a.characterId) || p.alibisRead.includes(a.characterId)) return p
      return { ...p, alibisRead: [...p.alibisRead, a.characterId] }
    case 'editDraft':
      if (p.submitted) return p
      if (a.suspectId !== undefined && unreadAlibis(c, p).length > 0) return p
      return {
        ...p,
        draft: {
          suspectId: a.suspectId ?? p.draft.suspectId,
          reasoning: a.reasoning ?? p.draft.reasoning,
        },
      }
    case 'submit':
      return canSubmit(c, p) ? { ...p, submitted: true } : p
    case 'reviseSubmission':
      return p.endingOpened ? p : { ...p, submitted: false }
    case 'openEnding': {
      if (!p.submitted) return p
      const id = c.ending.id
      const reached = p.reached.includes(id) ? p.reached : [...p.reached, id]
      return { ...p, endingOpened: true, current: id, reached }
    }
  }
}

// ---- What the player can see -------------------------------------------------

/** The second chapter carries everyone's first statement. */
export function statementChapter(c: CaseData): Chapter {
  return c.chapters[1]
}

export function alibiFor(c: CaseData, p: Progress, characterId: string): string | null {
  const chapter = statementChapter(c)
  if (!p.reached.includes(chapter.id)) return null
  const lines = chapter.lines.filter((l) => l.characterId === characterId)
  return lines.length ? lines.map((l) => l.text).join(' ') : null
}

export function questionsFor(c: CaseData, p: Progress, characterId: string) {
  return c.questions.filter((q) => q.characterId === characterId && isMet(p, q.condition))
}

export function visibleEdges(c: CaseData, p: Progress): MapEdge[] {
  return c.edges.filter((e) => isMet(p, e.condition))
}

export function visibleNodes(c: CaseData, p: Progress): MapNode[] {
  const edges = visibleEdges(c, p)
  return c.nodes.filter(
    (n) =>
      n.characterId !== null ||
      n.id === c.place.nodeId ||
      edges.some((e) => e.from === n.id || e.to === n.id),
  )
}

/** The first-person passage shown under a chapter, once that chapter allows it. */
export function povPassage(p: Progress, ch: Chapter): string | null {
  if (!p.povId) return null
  if (ch.kind === 'investigation' && !isChapterComplete(p, ch)) return null
  return ch.pov[p.povId] ?? null
}

// ---- Search -----------------------------------------------------------------

export type SearchHit =
  | { kind: 'chapter'; chapterId: string; label: string; text: string }
  | { kind: 'card'; cardId: string; label: string; text: string }

function lineText(line: Line) {
  return line.speaker ? `${line.speaker} ${line.text}` : line.text
}

/** Reached chapters' shared text, the current POV's revealed passages, and opened cards. */
export function searchable(c: CaseData, p: Progress): SearchHit[] {
  const hits: SearchHit[] = []
  for (const ch of c.chapters) {
    if (!p.reached.includes(ch.id)) continue
    const label = `${ch.id} · ${ch.title}`
    const texts = ch.lines.map(lineText)
    if (ch.prompt) texts.push(ch.prompt)
    const pov = povPassage(p, ch)
    if (pov) texts.push(pov)
    for (const text of texts) hits.push({ kind: 'chapter', chapterId: ch.id, label, text })
  }
  for (const id of p.opened) {
    const card = c.cards[id]
    const spot = c.chapters.flatMap((ch) => ch.spots).find((s) => s.cardId === id)
    const label = `${id} · ${card.place}`
    if (spot) hits.push({ kind: 'card', cardId: id, label, text: spot.discovery })
    hits.push({ kind: 'card', cardId: id, label, text: card.text })
  }
  if (p.endingOpened) {
    const label = `${c.ending.id} · ${c.ending.title}`
    const texts = c.ending.lines.map(lineText)
    if (p.povId) texts.push(c.ending.lastWords[p.povId])
    for (const text of texts) hits.push({ kind: 'chapter', chapterId: c.ending.id, label, text })
  }
  return hits
}

export function search(c: CaseData, p: Progress, query: string): SearchHit[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return searchable(c, p).filter((h) => h.text.toLowerCase().includes(q))
}
