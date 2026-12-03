/** Where a popover opens: under the clicked element, or to its right (sidebar rows). */
export interface Anchor {
  rect: { top: number; left: number; right: number; bottom: number }
  side: 'below' | 'right'
}

export function anchorOf(el: Element, side: Anchor['side'] = 'below'): Anchor {
  const { top, left, right, bottom } = el.getBoundingClientRect()
  return { rect: { top, left, right, bottom }, side }
}

/** Put an open popover next to its anchor, kept inside the viewport. */
export function placeAt(dialog: HTMLElement, { rect, side }: Anchor) {
  const margin = 12
  const w = dialog.offsetWidth
  const h = dialog.offsetHeight
  let left = side === 'right' ? rect.right + 8 : rect.left
  let top = side === 'right' ? rect.top : rect.bottom + 8
  if (top + h > window.innerHeight - margin) {
    top = side === 'right' ? window.innerHeight - margin - h : rect.top - 8 - h
  }
  left = Math.min(Math.max(margin, left), window.innerWidth - margin - w)
  dialog.style.left = `${left}px`
  dialog.style.top = `${Math.max(margin, top)}px`
}
