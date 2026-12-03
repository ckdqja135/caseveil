import { useEffect, useMemo, useRef, useState, type Dispatch } from 'react'
import type { CaseData } from '../content/types'
import { chapterById, type Action, type Progress } from '../game/progress'
import { useStoredFlag } from '../game/storage'
import { anchorOf } from './anchor'
import { IconCards, IconChevron, IconImage, IconMap, IconUp } from './icons'
import { ChapterMenu, CharacterCard, EvidenceList, EvidenceSheet, ImageViewer, NodeCard, SearchSheet } from './overlays'
import { ReaderContext, useReader, type Overlay, type ReaderApi } from './ReaderContext'
import { RelationMap } from './RelationMap'
import { useBoss } from './boss'
import { useImages } from './prefs'
import { BossButton } from './BossButton'
import { RecentList, Shell, TopNav } from './Shell'
import { ChapterThread, EndingThread, Face, PovChoice } from './Thread'

function OverlayView({ overlay }: { overlay: Overlay }) {
  switch (overlay.type) {
    case 'character':
      return <CharacterCard id={overlay.id} anchor={overlay.anchor} initial={overlay.show} />
    case 'node':
      return <NodeCard id={overlay.id} anchor={overlay.anchor} />
    case 'evidence':
      return <EvidenceSheet id={overlay.id} />
    case 'image':
      return <ImageViewer id={overlay.id} />
    case 'evidenceList':
      return <EvidenceList />
    case 'map':
      return <RelationMap />
    case 'search':
      return <SearchSheet />
    case 'chapters':
      return <ChapterMenu anchor={overlay.anchor} />
  }
}

function CastList() {
  const { c, progress, open, faces } = useReader()
  return (
    <div>
      <div className="side-h">등장인물</div>
      {c.characters.map((ch) => (
        <button
          key={ch.id}
          type="button"
          className={`row ${progress.povId === ch.id ? 'on' : ''}`}
          onClick={(e) => open({ type: 'character', id: ch.id, anchor: anchorOf(e.currentTarget, 'right') })}
        >
          {faces && <Face characterId={ch.id} size={24} />}
          <span>{ch.name}</span>
          <small>{ch.role}</small>
        </button>
      ))}
    </div>
  )
}

function ChapterList() {
  const { c, progress, goto } = useReader()
  const items = c.chapters.map((ch) => ({ id: ch.id, title: ch.title }))
  if (progress.endingOpened) items.push({ id: c.ending.id, title: c.ending.title })
  return (
    <div>
      <div className="side-h">목차</div>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`chat-row ${progress.current === item.id && progress.povId ? 'on' : ''}`}
          disabled={!progress.reached.includes(item.id)}
          onClick={() => goto(item.id)}
        >
          {item.title}
        </button>
      ))}
    </div>
  )
}

export function Reader({ c, progress, dispatch }: { c: CaseData; progress: Progress; dispatch: Dispatch<Action> }) {
  const [stack, setStack] = useState<Overlay[]>([])
  const { boss } = useBoss()
  const { images, setImages } = useImages()
  const [faceSetting, setFaces] = useStoredFlag('faces', true)
  // The in-chapter find box belongs to one chapter and empties when the chapter changes.
  const [findState, setFindState] = useState({ chapter: progress.current, text: '', hit: 0 })
  const sameChapter = findState.chapter === progress.current
  const find = sameChapter ? findState.text : ''
  const hit = sameChapter ? findState.hit : 0
  const scrollRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const marks = () => scrollRef.current?.querySelectorAll('.thread mark.hit') ?? []

  const api = useMemo<ReaderApi>(
    () => ({
      c,
      progress,
      dispatch,
      open: (o) => setStack((s) => [...s, o]),
      replace: (o) => setStack((s) => [...s.slice(0, -1), o]),
      close: () => setStack((s) => s.slice(0, -1)),
      goto: (chapterId) => {
        setStack([])
        dispatch({ type: 'goto', chapterId })
      },
      faces: faceSetting && images,
      setFaces,
      find,
    }),
    [c, progress, dispatch, faceSetting, images, setFaces, find],
  )

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [progress.current])

  // After every render, show "n/total" for the matches in the thread and outline the current one.
  useEffect(() => {
    const all = marks()
    all.forEach((m, i) => m.classList.toggle('cur', i === hit % all.length))
    if (countRef.current) countRef.current.textContent = all.length ? `${(hit % all.length) + 1}/${all.length}` : '0'
  })
  useEffect(() => {
    const all = marks()
    all[hit % Math.max(all.length, 1)]?.scrollIntoView({ block: 'center' })
  }, [find, hit])

  const chapter = chapterById(c, progress.current)
  const pov = c.characters.find((ch) => ch.id === progress.povId)
  const sub = !pov ? '' : chapter?.title ?? c.ending.title

  return (
    <ReaderContext.Provider value={api}>
      <Shell
        logoHref="#/"
        scrollRef={scrollRef}
        footNote={pov ? `${pov.name} 시점` : '시점 고르는 중'}
        nav={
          <>
            <TopNav onSearch={() => api.open({ type: 'search' })} />
            <button type="button" className="nav-item" onClick={() => api.open({ type: 'map' })}>
              <IconMap />
              <span>인물 관계도</span>
            </button>
            <button type="button" className="nav-item" onClick={() => api.open({ type: 'evidenceList' })}>
              <IconCards />
              <span>열린 증거</span>
            </button>
          </>
        }
        side={
          <>
            <RecentList currentSlug={c.slug} currentLabel={sub ? `${c.title} · ${sub}` : undefined} />
            <CastList />
            <ChapterList />
          </>
        }
        header={
          <>
            <button
              type="button"
              className="model"
              onClick={(e) => api.open({ type: 'chapters', anchor: anchorOf(e.currentTarget) })}
            >
              <span>{c.title}</span>
              {sub && <span className="sub">{sub}</span>}
              <IconChevron />
            </button>
            <div className="top-sp" />
            {pov && (
              <button
                type="button"
                className="pill"
                onClick={(e) => api.open({ type: 'character', id: pov.id, anchor: anchorOf(e.currentTarget) })}
              >
                {api.faces && <Face characterId={pov.id} size={20} />}
                {pov.name} 시점
              </button>
            )}
            <button type="button" className="icon-btn" onClick={() => api.open({ type: 'map' })} aria-label="인물 관계도">
              <IconMap size={20} />
            </button>
            <button
              type="button"
              className="pill img-pill"
              aria-pressed={images}
              onClick={() => {
                if (!images) setFaces(true) // turning pictures back on brings the faces with them
                setImages(!images)
              }}
              title={images ? '이미지 끄기' : '이미지 켜기'}
            >
              <IconImage />
              <span>이미지 보기</span>
            </button>
            <BossButton />
          </>
        }
        composer={
          <form
            className="box"
            onSubmit={(e) => {
              e.preventDefault()
              const total = marks().length
              if (total) setFindState({ chapter: progress.current, text: find, hit: (hit + 1) % total })
            }}
          >
            <input
              value={find}
              onChange={(e) => setFindState({ chapter: progress.current, text: e.target.value, hit: 0 })}
              placeholder="이 장에서 찾기"
              autoComplete="off"
              aria-label="이 장에서 찾기"
            />
            {find.trim() && <span className="count" ref={countRef} />}
            <button type="submit" className="send" aria-label="다음 찾기" disabled={!find.trim()}>
              <IconUp />
            </button>
          </form>
        }
      >
        <div className="thread">
          {!pov ? <PovChoice /> : chapter ? <ChapterThread chapter={chapter} /> : <EndingThread />}
        </div>
      </Shell>
      {/* Hidden while the work screen is up, and back as they were afterwards. */}
      {!boss &&
        stack.map((overlay, i) => (
          <OverlayView key={`${i}-${overlay.type}-${'id' in overlay ? overlay.id : ''}`} overlay={overlay} />
        ))}
    </ReaderContext.Provider>
  )
}
