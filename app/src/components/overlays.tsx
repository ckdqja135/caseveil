import { useState, type CSSProperties, type PointerEvent } from 'react'
import { alibiFor, nextAlibi, questionsFor, search, visibleEdges } from '../game/progress'
import type { Anchor } from './anchor'
import { resolveImage } from '../content/assets'
import type { CaseData } from '../content/types'
import { AssetImage, Modal, SheetHead } from './common'
import { IconCheck, IconClose, IconSearch } from './icons'
import { lensBackground } from './lens'
import { usePrefs } from './prefs'
import { useReader } from './ReaderContext'
import { EvidenceBlock, Face } from './Thread'

export function CharacterCard({ id, anchor, initial }: { id: string; anchor?: Anchor; initial?: 'alibi' }) {
  const { c, progress, dispatch, close, replace, faces, setFaces } = useReader()
  const { images } = usePrefs()
  const [show, setShow] = useState<'alibi' | 'questions' | null>(initial ?? null)
  const ch = c.characters.find((x) => x.id === id)!
  const alibi = alibiFor(c, progress, id)
  const questions = questionsFor(c, progress, id)
  const isPov = progress.povId === id
  const status = progress.endingOpened && c.ending.status.characterId === id ? c.ending.status.label : null

  return (
    <Modal label={`${ch.name} 소개`} onClose={close} anchor={anchor} className="card">
      {faces && <Face characterId={id} size={132} />}
      <b>{ch.name}</b>
      <small>{ch.role}</small>
      {status && <span className="status">{status}</span>}
      <p>{ch.intro}</p>

      <button
        type="button"
        className="card-btn"
        disabled={!alibi}
        aria-expanded={show === 'alibi'}
        onClick={() => {
          setShow(show === 'alibi' ? null : 'alibi')
          dispatch({ type: 'readAlibi', characterId: id })
        }}
      >
        {!alibi ? '알리바이 · 첫 진술 뒤' : progress.alibisRead.includes(id) ? '알리바이 · 읽음 ✓' : '이 인물의 알리바이 읽기'}
      </button>
      {show === 'alibi' && alibi && (
        <AlibiEnd id={id} text={alibi} onNext={(next) => {
          dispatch({ type: 'readAlibi', characterId: next })
          replace({ type: 'character', id: next, anchor, show: 'alibi' })
        }} />
      )}

      <button
        type="button"
        className="card-btn"
        disabled={questions.length === 0}
        aria-expanded={show === 'questions'}
        onClick={() => setShow(show === 'questions' ? null : 'questions')}
      >
        {questions.length ? `단서로 다시 묻기 · ${questions.length}` : '다시 묻기 · 단서 찾은 뒤'}
      </button>
      {show === 'questions' &&
        questions.map((q) => (
          <div key={q.question} className="card-q">
            <b>{q.question}</b>
            <span>{q.answer}</span>
          </div>
        ))}

      <button
        type="button"
        className="card-btn"
        disabled={isPov}
        onClick={() => dispatch({ type: 'choosePov', characterId: id })}
      >
        {isPov ? '지금 이 인물 시점으로 읽는 중' : '이 인물 시점으로 읽기'}
      </button>
      {images && (
        <button type="button" className="card-face" onClick={() => setFaces(!faces)}>
          {faces ? '얼굴 그림 끄기' : '얼굴 그림 켜기'}
        </button>
      )}
    </Modal>
  )
}

/** An alibi, closed the way a chapter ends: "… 끝." and a pill to the next one. */
function AlibiEnd({ id, text, onNext }: { id: string; text: string; onNext: (next: string) => void }) {
  const { c, progress } = useReader()
  const name = (x: string) => c.characters.find((ch) => ch.id === x)!.name
  const next = nextAlibi(c, progress, id)
  return (
    <div className="card-q">
      <span>{text}</span>
      <b className="end-line">{name(id)} 알리바이 끝.</b>
      {next && (
        <button type="button" className="chip next-alibi" onClick={() => onNext(next)}>
          다음 알리바이 · {name(next)}
        </button>
      )}
    </div>
  )
}

/** The venue in the center of the map, or an extra party such as an alias. */
export function NodeCard({ id, anchor }: { id: string; anchor?: Anchor }) {
  const { c, progress, close } = useReader()
  const { images } = usePrefs()
  const node = c.nodes.find((n) => n.id === id)!
  const isPlace = id === c.place.nodeId
  const name = (nodeId: string) => c.nodes.find((n) => n.id === nodeId)?.name ?? nodeId
  const links = isPlace ? [] : visibleEdges(c, progress).filter((e) => e.from === id || e.to === id)
  return (
    <Modal label={node.name} onClose={close} anchor={anchor} className="card">
      {images && isPlace && c.place.imageId && <AssetImage id={c.place.imageId} className="card-place" />}
      <b>{node.name}</b>
      <p>{node.description}</p>
      {links.map((e, i) => (
        <p key={`${e.from}-${e.to}-${i}`} className="card-q">
          {name(e.from === id ? e.to : e.from)} · {e.label}
        </p>
      ))}
    </Modal>
  )
}

/** A scene or clue picture at full size. Board regions keep their own aspect ratio. */
const LENS = 90 // magnifier radius in screen pixels

export function ImageViewer({ id }: { id: string }) {
  const { close } = useReader()
  const [magnify, setMagnify] = useState(false)
  const [zoom, setZoom] = useState(3)
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number; touch: boolean } | null>(null)
  const img = resolveImage(id)
  if (!img) return null
  const frame = img.kind === 'sprite' ? { width: `min(92vw, 960px, calc(74vh * ${img.width / img.height}))` } : undefined

  const track = (e: PointerEvent<HTMLDivElement>) => {
    if (!magnify) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    if (x < 0 || y < 0 || x > box.width || y > box.height) return setLens(null)
    setLens({ x, y, w: box.width, h: box.height, touch: e.pointerType !== 'mouse' })
  }

  return (
    <Modal label={`${img.alt} 크게 보기`} onClose={close} className="viewer">
      <SheetHead title={img.alt} onClose={close} />
      <div className="viewer-tools">
        <button
          type="button"
          className={`chip ${magnify ? 'ink' : ''}`}
          aria-pressed={magnify}
          onClick={() => {
            setMagnify(!magnify)
            setLens(null)
          }}
        >
          <IconSearch /> 돋보기
        </button>
        {magnify &&
          [2, 3, 4].map((z) => (
            <button
              key={z}
              type="button"
              className={`chip ${zoom === z ? 'ink' : ''}`}
              aria-pressed={zoom === z}
              onClick={() => setZoom(z)}
            >
              {z}배
            </button>
          ))}
        {magnify && <small>그림 위에 올리거나 손가락으로 끌어 보세요</small>}
      </div>
      <div className="viewer-b">
        <div
          className={`viewer-frame ${magnify ? 'magnifying' : ''}`}
          style={frame}
          onPointerDown={track}
          onPointerMove={track}
          onPointerLeave={() => setLens(null)}
          onPointerUp={(e) => e.pointerType !== 'mouse' && setLens(null)}
        >
          <AssetImage id={id} className="viewer-img" />
          {magnify && lens && (
            <span
              className="lens"
              style={{
                left: lens.x - LENS,
                // Under a finger the lens floats above it so the finger doesn't cover it.
                top: lens.touch ? lens.y - LENS * 2.3 : lens.y - LENS,
                width: LENS * 2,
                height: LENS * 2,
                ...lensBackground(img, lens.w, lens.h, lens.x, lens.y, zoom, LENS),
              }}
            />
          )}
        </div>
      </div>
    </Modal>
  )
}

const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green'] as const
const NOTE_TILTS = [-2, 1.5, -1, 2.2, -1.6, 0.8]

/** Each card keeps one sticky-note colour, by its place in the case's card list. */
function noteColor(c: CaseData, id: string) {
  return NOTE_COLORS[Math.max(0, Object.keys(c.cards).indexOf(id)) % NOTE_COLORS.length]
}

/** One evidence card in a plain sheet, as opened from search. */
export function EvidenceSheet({ id }: { id: string }) {
  const { close } = useReader()
  return (
    <Modal label={`증거 카드 ${id}`} onClose={close} className="narrow">
      <SheetHead title="증거 카드" onClose={close} />
      <div className="sheet-b">
        <EvidenceBlock id={id} />
      </div>
    </Modal>
  )
}

/** One evidence card as a sticky note popup, opened from the evidence board only. */
export function NoteSheet({ id }: { id: string }) {
  const { c, close } = useReader()
  const spot = c.chapters.flatMap((ch) => ch.spots).find((s) => s.cardId === id)
  return (
    <Modal label={`증거 카드 ${id}`} onClose={close} className={`postit note-${noteColor(c, id)}`}>
      <span className="tape" aria-hidden />
      <button type="button" className="icon-btn postit-close" onClick={close} aria-label="닫기">
        <IconClose />
      </button>
      <EvidenceBlock id={id} />
      {spot && <p className="postit-discovery">{spot.discovery}</p>}
    </Modal>
  )
}

/** The opened evidence pinned to a board as sticky notes. */
export function EvidenceList() {
  const { c, progress, close, open } = useReader()
  const count = progress.opened.length
  return (
    <Modal label="열린 증거" onClose={close} className="board-sheet">
      <SheetHead
        title="열린 증거"
        sub={count ? `${count}장 · 포스트잇을 누르면 자세히 볼 수 있어요` : '조사한 곳의 증거가 여기에 붙어요'}
        onClose={close}
      />
      <div className="board">
        {count === 0 && <p className="empty">아직 열어 본 증거가 없어요.</p>}
        {progress.opened.map((id, i) => (
          <button
            key={id}
            type="button"
            className={`note note-${noteColor(c, id)}`}
            style={{ '--tilt': `${NOTE_TILTS[i % NOTE_TILTS.length]}deg` } as CSSProperties}
            onClick={() => open({ type: 'note', id })}
          >
            <span className="nid">{id}</span>
            <b>{c.cards[id].place}</b>
            <span className="ntext">{c.cards[id].text}</span>
          </button>
        ))}
      </div>
    </Modal>
  )
}

function Snippet({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  const at = text.toLowerCase().indexOf(q.toLowerCase())
  const start = Math.max(0, at - 30)
  const end = Math.min(text.length, at + q.length + 50)
  return (
    <small>
      {start > 0 && '…'}
      {text.slice(start, at)}
      <mark className="hit">{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length, end)}
      {end < text.length && '…'}
    </small>
  )
}

export function SearchSheet() {
  const { c, progress, close, replace, goto } = useReader()
  const [query, setQuery] = useState('')
  const hits = search(c, progress, query)
  return (
    <Modal label="본문 검색" onClose={close} className="narrow">
      <SheetHead title="본문 검색" sub="읽은 장, 지금 시점의 글, 열어 본 증거에서 찾아요" onClose={close} />
      <div className="sheet-b list">
        <input
          className="sheet-input"
          type="search"
          data-autofocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="찾을 말"
        />
        {query.trim() && hits.length === 0 && <p className="empty">찾은 내용이 없어요.</p>}
        {hits.map((hit, i) => (
          <button
            key={i}
            type="button"
            className="list-row"
            onClick={() => (hit.kind === 'card' ? replace({ type: 'evidence', id: hit.cardId }) : goto(hit.chapterId))}
          >
            <span>
              <b>{hit.label}</b>
              <Snippet text={hit.text} query={query} />
            </span>
          </button>
        ))}
      </div>
    </Modal>
  )
}

export function ChapterMenu({ anchor }: { anchor: Anchor }) {
  const { c, progress, goto, close } = useReader()
  const items = c.chapters.map((ch) => ({ id: ch.id, title: ch.title }))
  if (progress.endingOpened) items.push({ id: c.ending.id, title: c.ending.title })
  return (
    <Modal label="목차" onClose={close} anchor={anchor} className="menu">
      <a className="menu-item two" href="#/" onClick={close}>
        <span>사건집</span>
        <small>처음 화면으로</small>
      </a>
      <div className="menu-sep" />
      <div className="menu-h">{c.title}</div>
      {items.map((item) => {
        const reached = progress.reached.includes(item.id)
        return (
          <button
            key={item.id}
            type="button"
            className="menu-item"
            disabled={!reached}
            onClick={() => goto(item.id)}
          >
            <span>{item.title}</span>
            {progress.current === item.id && <IconCheck />}
          </button>
        )
      })}
    </Modal>
  )
}
