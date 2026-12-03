import { Fragment, useState, type ReactNode } from 'react'
import type { Chapter, Line } from '../content/types'
import { canSubmit, isChapterComplete, povPassage, unreadAlibis } from '../game/progress'
import { useStoredFlag } from '../game/storage'
import { anchorOf } from './anchor'
import { resolveImage } from '../content/assets'
import { AssetImage, Rich } from './common'
import { useImages } from './prefs'
import { useReader } from './ReaderContext'

// ---- chat pieces -------------------------------------------------------------

export function Bubble({ children, turn = false }: { children: ReactNode; turn?: boolean }) {
  return (
    <div className={`u ${turn ? 'turn' : ''}`}>
      <div className="bub">{children}</div>
    </div>
  )
}

/** A picture that opens larger when pressed, for clues the reader is told to look closely at. */
function Zoomable({ id, className }: { id: string; className: string }) {
  const { open } = useReader()
  return (
    <button
      type="button"
      className="zoom"
      onClick={() => open({ type: 'image', id })}
      aria-label={`${resolveImage(id)?.alt ?? '이미지'} 크게 보기`}
    >
      <AssetImage id={id} className={className} />
      <span className="zoom-hint">크게 보기</span>
    </button>
  )
}

/** Stands where a picture would be while images are off, with a way back on. */
function ImagesOffTip({ label = '이미지를 꺼 두었어요.' }: { label?: string }) {
  const { setImages } = useImages()
  const { setFaces } = useReader()
  return (
    <div className="tip img-off">
      <span>{label}</span>
      <button
        type="button"
        className="tip-b"
        onClick={() => {
          setFaces(true)
          setImages(true)
        }}
      >
        켜기
      </button>
    </div>
  )
}

export function Answer({
  title,
  sub,
  imageId,
  children,
}: {
  title: string
  sub?: string
  imageId?: string | null
  children?: ReactNode
}) {
  const { images } = useImages()
  return (
    <div className="a">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
      {children}
      {imageId && (images ? <Zoomable id={imageId} className="scene" /> : <ImagesOffTip />)}
    </div>
  )
}

export function Chips({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="chips">
      {label && <small>{label}</small>}
      <div className="chip-row">{children}</div>
    </div>
  )
}

export function Face({ characterId, size }: { characterId: string; size: number }) {
  const { c } = useReader()
  const ch = c.characters.find((x) => x.id === characterId)
  if (!ch) return null
  return (
    <span className="face" style={{ width: size }}>
      <AssetImage id={ch.portraitId} alt={ch.name} />
    </span>
  )
}

function Nar({ text }: { text: string }) {
  const { find } = useReader()
  return (
    <div className="nar">
      <div className="txt">
        <p>
          <Rich text={text} find={find} />
        </p>
      </div>
    </div>
  )
}

function Say({ line, showRole }: { line: Line; showRole: boolean }) {
  const { c, open, faces, find } = useReader()
  const ch = c.characters.find((x) => x.id === line.characterId)
  const openCard = (el: Element) => ch && open({ type: 'character', id: ch.id, anchor: anchorOf(el) })
  return (
    <div className={`say ${faces ? '' : 'no-face'} ${showRole ? '' : 'tail'}`}>
      {faces &&
        (ch ? (
          <button type="button" className="av" onClick={(e) => openCard(e.currentTarget)} aria-label={`${ch.name} 소개`}>
            <Face characterId={ch.id} size={36} />
          </button>
        ) : (
          <span className="av blank">{line.speaker?.[0]}</span>
        ))}
      <div className="body">
        <div className="who">
          {ch ? (
            <button type="button" className="who-n" onClick={(e) => openCard(e.currentTarget)}>
              {ch.name}
            </button>
          ) : (
            <span className="who-n">{line.speaker}</span>
          )}
          {faces && showRole && ch && <small>{ch.role}</small>}
        </div>
        <div className="txt">
          <p>
            <Rich text={line.text} find={find} />
          </p>
        </div>
      </div>
    </div>
  )
}

export function Lines({ lines }: { lines: Line[] }) {
  return (
    <>
      {lines.map((line, i) =>
        line.speaker === null ? (
          <Nar key={i} text={line.text} />
        ) : (
          <Say key={i} line={line} showRole={lines[i - 1]?.speaker !== line.speaker} />
        ),
      )}
    </>
  )
}

/** The chosen character's first-person passage. */
export function PovPassage({ text, label = '의 시점' }: { text: string; label?: string }) {
  const { c, progress, open, faces, find } = useReader()
  const ch = c.characters.find((x) => x.id === progress.povId)
  if (!ch) return null
  return (
    <div className="nar pov">
      <button
        type="button"
        className="pov-h"
        onClick={(e) => open({ type: 'character', id: ch.id, anchor: anchorOf(e.currentTarget) })}
      >
        {faces && <Face characterId={ch.id} size={20} />}
        {ch.name}
        {label}
      </button>
      <div className="txt">
        <p>
          <Rich text={text} find={find} />
        </p>
      </div>
    </div>
  )
}

/**
 * Under each chapter heading: a way to turn faces off, and back on once they are off.
 * With all images off, the image notice offers the way back instead.
 */
function FaceTip({ chapterHasImage }: { chapterHasImage: boolean }) {
  const { faces, setFaces } = useReader()
  const { images } = useImages()
  const [seen, setSeen] = useStoredFlag('face-tip-seen', false)
  if (!images) return chapterHasImage ? null : <ImagesOffTip />
  if (!faces) {
    return (
      <div className="tip">
        <span>대사 옆 얼굴 그림을 꺼 두었어요.</span>
        <button type="button" className="tip-b" onClick={() => setFaces(true)}>
          켜기
        </button>
      </div>
    )
  }
  if (seen) return null
  return (
    <div className="tip">
      <span>대사 옆 얼굴 그림은 끌 수 있어요.</span>
      <button type="button" className="tip-b" onClick={() => setFaces(false)}>
        끄기
      </button>
      <button type="button" className="tip-x" onClick={() => setSeen(true)} aria-label="안내 닫기">
        ×
      </button>
    </div>
  )
}

// ---- evidence -----------------------------------------------------------------

export function EvidenceBlock({ id }: { id: string }) {
  const { c, find } = useReader()
  const { images } = useImages()
  const card = c.cards[id]
  const spot = c.chapters.flatMap((ch) => ch.spots).find((s) => s.cardId === id)
  return (
    <div className="ev" id={`ev-${id}`}>
      <div className="ev-h">
        <span className="ev-id">{id}</span>
        <b>{card.place}</b>
      </div>
      {!images && spot && spot.imageIds.length > 0 && <ImagesOffTip label="사진을 꺼 두었어요." />}
      {images && spot && spot.imageIds.length > 0 && (
        <div className="ev-imgs">
          {spot.imageIds.map((imageId) => (
            <Zoomable key={imageId} id={imageId} className="ev-img" />
          ))}
        </div>
      )}
      <p>
        <Rich text={card.text} find={find} />
      </p>
    </div>
  )
}

function scrollToId(id: string) {
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
}

function Investigation({ chapter }: { chapter: Chapter }) {
  const { progress, dispatch } = useReader()
  const spotOf = (id: string) => chapter.spots.find((s) => s.cardId === id)!
  const opened = progress.opened.filter((id) => chapter.spots.some((s) => s.cardId === id))
  const left = chapter.spots.filter((s) => !opened.includes(s.cardId))
  return (
    <>
      {opened.map((id) => (
        <Fragment key={id}>
          <div id={`turn-${id}`}>
            <Bubble turn>{spotOf(id).place} 조사하기</Bubble>
          </div>
          <Nar text={spotOf(id).discovery} />
          <EvidenceBlock id={id} />
        </Fragment>
      ))}
      {left.length > 0 && (
        <Chips label={`조사할 곳 · ${left.length}곳 남음 · 모두 조사하면 다음 장면이 열려요`}>
          {left.map((s) => (
            <button
              key={s.cardId}
              type="button"
              className="chip"
              onClick={() => {
                dispatch({ type: 'openCard', cardId: s.cardId })
                scrollToId(`turn-${s.cardId}`)
              }}
            >
              <b>{s.cardId}</b> {s.place}
            </button>
          ))}
        </Chips>
      )}
    </>
  )
}

/** "제목 끝." and a pill onward, as chapters end in the reference. */
function EndBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="end-block">
      <b>{title} 끝.</b>
      <div className="chip-row">{children}</div>
    </div>
  )
}

function NextChip({ chapter }: { chapter: Chapter }) {
  const { c, progress, dispatch } = useReader()
  const next = c.chapters[c.chapters.indexOf(chapter) + 1]
  if (!next || !isChapterComplete(progress, chapter)) return null
  return (
    <EndBlock title={chapter.title}>
      <button type="button" className="chip" onClick={() => dispatch({ type: 'next' })}>
        다음 장 · {next.title}
      </button>
    </EndBlock>
  )
}

// ---- submission ---------------------------------------------------------------

function Submission({ chapter }: { chapter: Chapter }) {
  const { c, progress, dispatch, goto, faces, open } = useReader()
  const [hint, setHint] = useState(false)
  const { draft, submitted, endingOpened } = progress
  const suspect = c.characters.find((ch) => ch.id === draft.suspectId)
  const unread = unreadAlibis(c, progress)

  if (submitted) {
    return (
      <>
        <Bubble turn>
          <b>{suspect?.name}</b>
          <span className="pre">{draft.reasoning}</span>
        </Bubble>
        <div className="a">
          <p>
            {endingOpened
              ? '결말을 열었어요.'
              : '제출을 확정했어요. 결말을 열면 판정과 증거 해설이 공개돼요. 그 전에는 앞 장과 증거를 다시 읽거나 제출을 고칠 수 있어요.'}
          </p>
        </div>
        <Chips>
          {endingOpened ? (
            <button type="button" className="chip ink" onClick={() => goto(c.ending.id)}>
              결말 보기
            </button>
          ) : (
            <>
              <button type="button" className="chip ink" onClick={() => dispatch({ type: 'openEnding' })}>
                결말 열기
              </button>
              <button type="button" className="chip" onClick={() => dispatch({ type: 'reviseSubmission' })}>
                다시 고치기
              </button>
            </>
          )}
        </Chips>
      </>
    )
  }

  return (
    <div className="form">
      <small>누구를 지목할까요?</small>
      {unread.length > 0 && (
        <div className="gate">
          <p>네 사람의 알리바이를 모두 읽어야 범인을 지목할 수 있어요. 남은 사람을 눌러 인물 소개에서 알리바이를 읽어 주세요.</p>
          <div className="chip-row">
            {unread.map((id) => {
              const ch = c.characters.find((x) => x.id === id)!
              return (
                <button
                  key={id}
                  type="button"
                  className="chip face-chip"
                  onClick={(e) => open({ type: 'character', id, anchor: anchorOf(e.currentTarget) })}
                >
                  {faces && <Face characterId={id} size={22} />}
                  {ch.name} 알리바이
                </button>
              )
            })}
          </div>
        </div>
      )}
      <div className="chip-row" role="radiogroup" aria-label="지목할 인물">
        {c.characters.map((ch) => (
          <button
            key={ch.id}
            type="button"
            role="radio"
            aria-checked={draft.suspectId === ch.id}
            disabled={unread.length > 0}
            className={`chip face-chip ${draft.suspectId === ch.id ? 'ink' : ''}`}
            onClick={() => dispatch({ type: 'editDraft', suspectId: ch.id })}
          >
            {faces && <Face characterId={ch.id} size={22} />}
            {ch.name}
          </button>
        ))}
      </div>
      <textarea
        rows={5}
        value={draft.reasoning}
        aria-label="근거"
        placeholder="근거를 적어 주세요. 앞 장과 열린 증거를 다시 봐도 작성한 내용은 남아요."
        onChange={(e) => dispatch({ type: 'editDraft', reasoning: e.target.value })}
      />
      <div className="form-row">
        <button type="button" className="chip" aria-expanded={hint} onClick={() => setHint(!hint)}>
          막혔을 때
        </button>
        <span className="sp" />
        <button
          type="button"
          className="btn-ink"
          disabled={!canSubmit(c, progress)}
          onClick={() => dispatch({ type: 'submit' })}
        >
          제출 확정
        </button>
      </div>
      {hint && chapter.hint && <p className="hint">{chapter.hint}</p>}
    </div>
  )
}

// ---- views ----------------------------------------------------------------------

/** "사건 읽어 줘" and the case background; it stays at the top of the first chapter once reading starts. */
function CaseIntro({ withImage }: { withImage: boolean }) {
  const { c } = useReader()
  return (
    <>
      <Bubble>{c.title} 읽어 줘</Bubble>
      <Answer title={c.title} sub={`${c.duration} · ${c.level}`} imageId={withImage ? c.coverImageId : null}>
        {c.synopsis.split('\n\n').map((para, i) => (
          <p key={i} className="synopsis">
            {para}
          </p>
        ))}
      </Answer>
    </>
  )
}

export function ChapterThread({ chapter }: { chapter: Chapter }) {
  const { c, progress } = useReader()
  const pov = povPassage(progress, chapter)
  const isFirst = chapter === c.chapters[0]
  const reader = c.characters.find((ch) => ch.id === progress.povId)
  const sub =
    chapter.kind === 'investigation'
      ? `조사 · ${chapter.spots.map((s) => s.place).join(', ')}`
      : chapter.kind === 'submit'
        ? '추리 제출'
        : chapter.meta.join(' · ')
  return (
    <>
      {isFirst && reader ? (
        <>
          <CaseIntro withImage={false} />
          <Bubble turn>{reader.name}의 시점으로 읽어 줘</Bubble>
        </>
      ) : (
        <Bubble>
          {c.title} · {chapter.title} 읽어 줘
        </Bubble>
      )}
      <Answer title={chapter.title} sub={sub} imageId={chapter.imageId} />
      <FaceTip chapterHasImage={!!chapter.imageId} />
      <Lines lines={chapter.lines} />
      {chapter.prompt && <Nar text={chapter.prompt} />}
      {chapter.kind === 'investigation' && <Investigation chapter={chapter} />}
      {pov && <PovPassage text={pov} />}
      {chapter.kind === 'submit' ? <Submission chapter={chapter} /> : <NextChip chapter={chapter} />}
    </>
  )
}

/** Korean particle after a name: 배이든이 / 주단비가 style. */
function josa(word: string, withFinal: string, withoutFinal: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00
  return word + (code >= 0 && code <= 11171 && code % 28 !== 0 ? withFinal : withoutFinal)
}

export function EndingThread() {
  const { c, progress } = useReader()
  const { ending } = c
  const name = (id: string) => c.characters.find((ch) => ch.id === id)?.name ?? ''
  const picked = name(progress.draft.suspectId)
  const culprit = name(ending.culpritId)
  const correct = progress.draft.suspectId === ending.culpritId
  const lastWords = progress.povId ? ending.lastWords[progress.povId] : null
  return (
    <>
      <Bubble>결말 열어 줘</Bubble>
      <Answer title={ending.title} sub="결말" imageId={c.coverImageId} />
      <div className="a verdict">
        <p>
          <b className={correct ? 'ok' : 'bad'}>{correct ? '정답' : '오답'}</b>{' '}
          {correct
            ? `${josa(picked, '이', '가')} 범인이 맞아요.`
            : `${josa(picked, '은', '는')} 범인이 아니에요. 범인은 ${josa(culprit, '이에요', '예요')}.`}
        </p>
      </div>
      <div className="cmp">
        <div>
          <small>내가 제출한 근거</small>
          <p className="pre">{progress.draft.reasoning}</p>
        </div>
        <div>
          <small>증거 해설</small>
          {ending.explanation.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </div>
      <Lines lines={ending.lines} />
      {lastWords && <PovPassage text={lastWords} label="의 마지막 글" />}
      <EndBlock title={c.title}>
        <a className="chip" href="#/">
          사건집으로
        </a>
      </EndBlock>
    </>
  )
}

export function PovChoice() {
  const { c, dispatch, faces } = useReader()
  return (
    <>
      <CaseIntro withImage />
      <Chips label="누구의 시점으로 읽을까요? 읽는 중에도 인물 소개에서 시점을 바꿀 수 있어요.">
        {c.characters.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className="chip face-chip"
            onClick={() => dispatch({ type: 'choosePov', characterId: ch.id })}
          >
            {faces && <Face characterId={ch.id} size={22} />}
            <b>{ch.name}</b> <small>{ch.role}</small>
          </button>
        ))}
      </Chips>
    </>
  )
}
