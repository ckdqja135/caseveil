export interface Character {
  id: string
  name: string
  role: string
  intro: string
  portraitId: string
}

/** Narration has no speaker. A speaker who is not one of the four keeps only a name. */
export interface Line {
  speaker: string | null
  characterId: string | null
  text: string
}

export interface Spot {
  cardId: string
  place: string
  discovery: string
  imageIds: string[]
}

export type ChapterKind = 'story' | 'investigation' | 'submit'

export interface Chapter {
  id: string
  title: string
  kind: ChapterKind
  meta: string[]
  imageId: string | null
  lines: Line[]
  spots: Spot[]
  prompt: string | null
  hint: string | null
  /** First-person passage by character id. */
  pov: Record<string, string>
}

export interface Card {
  id: string
  round: string
  place: string
  text: string
}

export interface Question {
  characterId: string
  question: string
  /** Chapter ids (A-10) or card ids (A3); all must be met. */
  condition: string[]
  answer: string
}

export type MapPosition =
  | 'center'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-center'

/**
 * A character node, the venue in the center, or an extra party without a portrait
 * (e.g. the alias 모래 in case 03), which appears once one of its edges is revealed.
 */
export interface MapNode {
  id: string
  position: MapPosition
  characterId: string | null
  name: string
  description: string
}

export interface MapEdge {
  from: string
  to: string
  label: string
  kind: string
  condition: string[]
}

export interface Place {
  nodeId: string
  name: string
  description: string
  imageId: string | null
}

export interface Ending {
  id: string
  title: string
  lines: Line[]
  lastWords: Record<string, string>
  culpritId: string
  /** Host-only explanation paragraphs, shown after the ending is opened. */
  explanation: string[]
  status: { characterId: string; label: string }
}

export interface CaseData {
  slug: string
  number: string
  title: string
  /** From the host script's header line, e.g. "약 35분" and "입문". */
  duration: string
  level: string
  /** The spoiler-free background read to everyone (host script, "도입 · 전체 공개"). */
  synopsis: string
  coverImageId: string | null
  characters: Character[]
  chapters: Chapter[]
  cards: Record<string, Card>
  questions: Question[]
  place: Place
  nodes: MapNode[]
  edges: MapEdge[]
  ending: Ending
}
