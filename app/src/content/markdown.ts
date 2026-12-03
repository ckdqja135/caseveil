// Minimal readers for the fixed Markdown shapes used in docs/*.md.

export interface Section {
  heading: string
  body: string[]
}

/** Sections whose heading is exactly `level`; each ends at the next heading of `level` or higher. */
export function sections(lines: string[], level: number): Section[] {
  const out: Section[] = []
  let current: Section | null = null
  for (const line of lines) {
    const m = /^(#{1,6})\s+(.*)$/.exec(line)
    if (m && m[1].length <= level) {
      if (current) out.push(current)
      current = m[1].length === level ? { heading: m[2].trim(), body: [] } : null
      continue
    }
    current?.body.push(line)
  }
  if (current) out.push(current)
  return out
}

export function section(lines: string[], level: number, heading: string): Section {
  const found = sections(lines, level).find((s) => s.heading.startsWith(heading))
  if (!found) throw new Error(`Missing section "${heading}"`)
  return found
}

/** Blank-line separated groups of lines. */
export function paragraphs(lines: string[]): string[][] {
  const out: string[][] = []
  let current: string[] = []
  for (const raw of lines) {
    const line = raw.trimEnd()
    if (line.trim() === '') {
      if (current.length) out.push(current)
      current = []
    } else {
      current.push(line)
    }
  }
  if (current.length) out.push(current)
  return out
}

export function isTable(paragraph: string[]): boolean {
  return paragraph[0].startsWith('|')
}

/** Table rows without the header and separator rows. */
export function tableRows(paragraph: string[]): { header: string[]; rows: string[][] } {
  const cells = (line: string) =>
    line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())
  const [header, , ...rows] = paragraph
  return { header: cells(header), rows: rows.map(cells) }
}

export function tables(lines: string[]) {
  return paragraphs(lines).filter(isTable).map(tableRows)
}

/** `**라벨**` on its own line followed by text, or `**라벨** 텍스트` on one line. */
export function labeled(paragraph: string[]): { label: string; text: string } | null {
  const m = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(paragraph[0])
  if (!m) return null
  const text = [m[2], ...paragraph.slice(1)].map((s) => s.trim()).filter(Boolean).join(' ')
  return { label: m[1].trim(), text }
}

export function backtickIds(text: string): string[] {
  return [...text.matchAll(/`([^`]+)`/g)].map((m) => m[1])
}

export function plainText(paragraph: string[]): string {
  return paragraph.map((l) => l.replace(/^>\s?/, '').trim()).join(' ')
}

/** Blockquote paragraphs, split at blank lines or at a bare ">" line. Other lines are skipped. */
export function quoteParagraphs(lines: string[]): string[] {
  const out: string[] = []
  let current: string[] = []
  const flush = () => {
    if (current.length) out.push(current.join(' '))
    current = []
  }
  for (const raw of lines) {
    const line = raw.trim()
    const text = line.replace(/^>\s?/, '').trim()
    if (!line.startsWith('>') || !text) flush()
    else current.push(text)
  }
  flush()
  return out
}
