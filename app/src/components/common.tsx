import { Fragment, useLayoutEffect, useRef, type ReactNode } from 'react'
import { resolveImage } from '../content/assets'
import { placeAt, type Anchor } from './anchor'
import { IconClose } from './icons'

/**
 * A manifest image: standalone PNGs as-is, board regions cropped to their own aspect ratio
 * (assets/README.md: scale the whole board by frame width / region width and shift by x, y).
 */
export function AssetImage({ id, className = '', alt }: { id: string; className?: string; alt?: string }) {
  const img = resolveImage(id)
  if (!img) return null
  if (img.kind === 'image') return <img className={className} src={img.url} alt={alt ?? img.alt} />
  return (
    <span
      className={`sprite ${className}`}
      style={{ aspectRatio: `${img.width} / ${img.height}` }}
      role="img"
      aria-label={alt ?? img.alt}
    >
      <img
        src={img.url}
        alt=""
        style={{
          width: `${(img.atlasWidth / img.width) * 100}%`,
          left: `${(-img.x / img.width) * 100}%`,
          top: `${(-img.y / img.height) * 100}%`,
        }}
      />
    </span>
  )
}

function highlight(text: string, find: string): ReactNode {
  const q = find.trim().toLowerCase()
  if (!q) return text
  const out: ReactNode[] = []
  const lower = text.toLowerCase()
  let from = 0
  for (let at = lower.indexOf(q); at !== -1; at = lower.indexOf(q, from)) {
    out.push(text.slice(from, at), <mark className="hit" key={at}>{text.slice(at, at + q.length)}</mark>)
    from = at + q.length
  }
  out.push(text.slice(from))
  return out
}

/** Script text: **bold** spans, and matches of the in-chapter find marked. */
export function Rich({ text, find = '' }: { text: string; find?: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        /^\*\*[^*]+\*\*$/.test(part) ? (
          <strong key={i}>{highlight(part.slice(2, -2), find)}</strong>
        ) : (
          <Fragment key={i}>{highlight(part, find)}</Fragment>
        ),
      )}
    </>
  )
}

/**
 * A modal sheet, or a popover when `anchor` is given. Native <dialog> keeps every layer on top
 * of the one below, so a character card can open over the relation map.
 */
export function Modal({
  label,
  onClose,
  className = '',
  anchor,
  children,
}: {
  label: string
  onClose: () => void
  className?: string
  anchor?: Anchor
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const anchorRef = useRef(anchor) // fixed for the life of the popover
  useLayoutEffect(() => {
    const dialog = ref.current!
    const anchor = anchorRef.current
    dialog.showModal()
    if (anchor) placeAt(dialog, anchor)
    // A popover keeps beside its anchor and inside the screen as its content grows.
    const resize = anchor ? new ResizeObserver(() => placeAt(dialog, anchor)) : null
    resize?.observe(dialog)
    // showModal() moves focus to the first control unless told otherwise.
    dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    return () => {
      resize?.disconnect()
      dialog.close()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={`${anchor ? 'popover' : 'modal'} ${className}`}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}

/** Header of a sheet: title, optional subtitle, close button. */
export function SheetHead({ title, sub, onClose }: { title: string; sub?: string; onClose: () => void }) {
  return (
    <div className="sheet-h">
      <div>
        <h2>{title}</h2>
        {sub && <small>{sub}</small>}
      </div>
      <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
        <IconClose />
      </button>
    </div>
  )
}
