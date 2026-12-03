import { useState } from 'react'
import { cases } from '../content'
import type { CaseData } from '../content/types'
import { loadProgress, recentSlugs } from '../game/storage'
import { AssetImage } from './common'
import { IconUp } from './icons'
import { BossButton } from './BossButton'
import { useImages } from './prefs'
import { RecentList, Shell, TopNav } from './Shell'

function status(c: CaseData) {
  const p = loadProgress(c)
  if (!p?.povId) return { text: '읽기 시작', on: false }
  if (p.endingOpened) return { text: '결말 공개', on: true }
  const chapter = c.chapters.find((ch) => ch.id === p.current)
  return { text: `이어 읽기 · ${chapter?.title ?? ''}`, on: true }
}

function Resume() {
  const c = recentSlugs()
    .map((slug) => cases.find((x) => x.slug === slug))
    .find((x) => x && loadProgress(x)?.povId)
  if (!c) return null
  const p = loadProgress(c)!
  const chapter = c.chapters.find((ch) => ch.id === p.current)
  const line = chapter?.lines[0] ?? c.ending.lines[0]
  return (
    <a className="resume" href={`#/case/${c.slug}`}>
      <span className="resume-k">이어 읽기</span>
      <span className="resume-t">
        {c.title} · {chapter?.title ?? c.ending.title}
      </span>
      {line && (
        <span className="resume-q">
          {line.speaker ?? '서술'}: {line.text.replace(/\*\*/g, '')}
        </span>
      )}
    </a>
  )
}

export function Library() {
  const [query, setQuery] = useState('')
  const { images } = useImages()
  const q = query.trim()
  const shown = cases.filter((c) => !q || c.title.includes(q) || c.place.name.includes(q))

  return (
    <Shell
      footNote={`사건 ${cases.length}편`}
      logoHref="#/"
      header={
        <>
          <span className="model">Caseveil 사건집</span>
          <div className="top-sp" />
          <BossButton />
        </>
      }
      nav={
        <TopNav onSearch={() => document.getElementById('q')?.focus()} />
      }
      side={<RecentList />}
      composer={
        <form className="box" onSubmit={(e) => e.preventDefault()}>
          <input
            id="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="사건 제목이나 장소로 찾기"
            autoComplete="off"
          />
          <button type="submit" className="send" aria-label="찾기">
            <IconUp />
          </button>
        </form>
      }
    >
      <div className="home-wrap">
        <h1 className="greet">오늘은 어떤 사건을 읽을까요?</h1>
        {!q && <Resume />}
        <div className="shelf">
          {shown.map((c) => {
            const st = status(c)
            return (
              <a key={c.slug} className="book-card" href={`#/case/${c.slug}`}>
                {images && (
                  <span className="cv">
                    {c.coverImageId && <AssetImage id={c.coverImageId} />}
                    <span className="fame">{c.place.name}</span>
                  </span>
                )}
                <span className="meta">
                  <b>{c.title}</b>
                  <small>
                    사건 {c.number} · {images ? '' : `${c.place.name} · `}
                    {c.duration} · {c.level}
                  </small>
                  <span className={`st ${st.on ? 'on' : ''}`}>{st.text}</span>
                </span>
              </a>
            )
          })}
        </div>
        {shown.length === 0 && <p className="empty">찾는 사건이 없어요.</p>}
      </div>
    </Shell>
  )
}
