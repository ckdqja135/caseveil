import { parseCase } from './parseCase'
import type { CaseData } from './types'

const docs = import.meta.glob<string>('../../../docs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function doc(name: string): string {
  const text = docs[`../../../docs/${name}.md`]
  if (text === undefined) throw new Error(`Missing docs/${name}.md`)
  return text
}

/** Every docs/NN-slug-ui.md paired with its host script docs/NN-slug.md, in case order. */
export const cases: CaseData[] = Object.keys(docs)
  .map((path) => /\/(\d\d-[^/]+)-ui\.md$/.exec(path)?.[1])
  .filter((slug): slug is string => slug !== undefined)
  .sort()
  .map((slug) => parseCase(slug, doc(`${slug}-ui`), doc(slug)))

export function findCase(slug: string): CaseData | undefined {
  return cases.find((c) => c.slug === slug)
}
