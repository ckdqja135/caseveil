import { createContext, useContext, type Dispatch } from 'react'
import type { CaseData } from '../content/types'
import type { Action, Progress } from '../game/progress'
import type { Anchor } from './anchor'

export type Overlay =
  | { type: 'character'; id: string; anchor?: Anchor; show?: 'alibi' }
  | { type: 'evidence'; id: string }
  | { type: 'note'; id: string }
  | { type: 'image'; id: string }
  | { type: 'evidenceList' }
  | { type: 'node'; id: string; anchor?: Anchor }
  | { type: 'map' }
  | { type: 'search' }
  | { type: 'chapters'; anchor: Anchor }

export interface ReaderApi {
  c: CaseData
  progress: Progress
  dispatch: Dispatch<Action>
  open: (overlay: Overlay) => void
  /** Swap the top overlay, e.g. a search result for its evidence card. */
  replace: (overlay: Overlay) => void
  close: () => void
  /** Close every overlay and show a reached chapter. */
  goto: (chapterId: string) => void
  /** Faces beside dialogue and in cards: off when the reader turns faces or all images off. */
  faces: boolean
  setFaces: (on: boolean) => void
  /** Current text of the in-chapter find box. */
  find: string
}

export const ReaderContext = createContext<ReaderApi | null>(null)

export function useReader(): ReaderApi {
  const api = useContext(ReaderContext)
  if (!api) throw new Error('useReader outside Reader')
  return api
}
