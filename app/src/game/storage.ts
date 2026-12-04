import { useEffect, useReducer, useState } from 'react'
import type { CaseData } from '../content/types'
import { initialProgress, reduce, type Action, type Progress } from './progress'

const key = (slug: string) => `caseveil:progress:${slug}`
const RECENT = 'caseveil:recent'

/** Progress saved in this browser, or null if the case was never started. */
export function loadProgress(c: CaseData): Progress | null {
  const raw = localStorage.getItem(key(c.slug))
  if (!raw) return null
  try {
    const saved = JSON.parse(raw) as Partial<Progress>
    const base = initialProgress(c)
    // Older saves may carry a written reason as well; only the named suspect is kept.
    return { ...base, ...saved, draft: { suspectId: saved.draft?.suspectId ?? base.draft.suspectId } }
  } catch {
    return null
  }
}

export function saveProgress(c: CaseData, p: Progress) {
  localStorage.setItem(key(c.slug), JSON.stringify(p))
}

/** Slugs of started cases, most recently read first. */
export function recentSlugs(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT) ?? '[]')
    return Array.isArray(list) ? list.filter((s): s is string => typeof s === 'string') : []
  } catch {
    return []
  }
}

function touchRecent(slug: string) {
  localStorage.setItem(RECENT, JSON.stringify([slug, ...recentSlugs().filter((s) => s !== slug)]))
}

export function useProgress(c: CaseData) {
  const [progress, dispatch] = useReducer(
    (p: Progress, a: Action) => reduce(c, p, a),
    c,
    (data) => loadProgress(data) ?? initialProgress(data),
  )
  useEffect(() => {
    saveProgress(c, progress)
    if (progress.povId) touchRecent(c.slug)
  }, [c, progress])
  return [progress, dispatch] as const
}

/** A boolean reader preference kept in this browser. */
export function useStoredFlag(name: string, initial: boolean) {
  const storageKey = `caseveil:${name}`
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(storageKey)
    return raw === null ? initial : raw === '1'
  })
  useEffect(() => {
    localStorage.setItem(storageKey, value ? '1' : '0')
  }, [storageKey, value])
  return [value, setValue] as const
}

/** One of a few string choices kept in this browser. */
export function useStoredChoice<T extends string>(name: string, initial: T, allowed: readonly T[]) {
  const storageKey = `caseveil:${name}`
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(storageKey) as T | null
    return raw && allowed.includes(raw) ? raw : initial
  })
  useEffect(() => {
    localStorage.setItem(storageKey, value)
  }, [storageKey, value])
  return [value, setValue] as const
}
