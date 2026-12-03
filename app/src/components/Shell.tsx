import { useEffect, useState, type ReactNode, type Ref } from 'react'
import { cases } from '../content'
import { loadProgress, recentSlugs } from '../game/storage'
import { IconMenu, IconPencil, IconSearch, IconSidebar, Logo } from './icons'

const isNarrow = () => window.matchMedia('(max-width: 820px)').matches

/** Started cases, most recent first, labelled "사건 · 지금 읽는 장". */
export function RecentList({ currentSlug, currentLabel }: { currentSlug?: string; currentLabel?: string }) {
  const rows = recentSlugs()
    .map((slug) => cases.find((c) => c.slug === slug))
    .filter((c) => c !== undefined)
    .map((c) => {
      if (c.slug === currentSlug && currentLabel) return { c, label: currentLabel }
      const p = loadProgress(c)
      const chapter =
        p?.current === c.ending.id ? c.ending.title : c.chapters.find((ch) => ch.id === p?.current)?.title
      return { c, label: chapter ? `${c.title} · ${chapter}` : c.title }
    })
  if (rows.length === 0) return null
  return (
    <div>
      <div className="side-h">최근</div>
      {rows.map(({ c, label }) => (
        <a
          key={c.slug}
          className={`chat-row ${c.slug === currentSlug ? 'on' : ''}`}
          href={`#/case/${c.slug}`}
        >
          {label}
        </a>
      ))}
    </div>
  )
}

/** The two menu rows every screen starts with, as in the reference: "새 채팅" goes to the case shelf. */
export function TopNav({ onSearch }: { onSearch: () => void }) {
  return (
    <>
      <a className="nav-item" href="#/">
        <IconPencil />
        <span>새 채팅</span>
      </a>
      <button type="button" className="nav-item" onClick={onSearch}>
        <IconSearch />
        <span>채팅 검색</span>
      </button>
    </>
  )
}

export function Shell({
  nav,
  side,
  header,
  composer,
  footNote,
  logoHref,
  scrollRef,
  children,
}: {
  nav: ReactNode
  side: ReactNode
  header: ReactNode
  composer: ReactNode
  footNote: string
  /** Where the logo leads; the work screen leaves it inert. */
  logoHref?: string
  scrollRef?: Ref<HTMLDivElement>
  children: ReactNode
}) {
  const [folded, setFolded] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const toggle = () => (isNarrow() ? setDrawer((v) => !v) : setFolded((v) => !v))

  useEffect(() => {
    const close = () => setDrawer(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <div className={`app ${folded ? 'folded' : ''} ${drawer ? 'drawer' : ''}`}>
      <aside className="side">
        <div className="side-top">
          {logoHref ? (
            <a className="logo" href={logoHref} aria-label="Caseveil 사건집">
              <Logo />
            </a>
          ) : (
            <span className="logo">
              <Logo />
            </span>
          )}
          <button type="button" className="icon-btn side-fold" onClick={toggle} aria-label="사이드바 닫기">
            <IconSidebar />
          </button>
        </div>
        <nav className="nav">{nav}</nav>
        <div className="side-scroll">{side}</div>
        <div className="side-foot">
          <div className="me-row">
            <span className="me-dot">나</span>
            <div>
              <span>독자</span>
              <small>{footNote}</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="shade" onClick={() => setDrawer(false)} />
      <main className="main">
        <header className="top">
          <button type="button" className="icon-btn menu-btn" onClick={toggle} aria-label="사이드바 열기">
            <IconMenu />
          </button>
          {header}
        </header>
        <div className="scroll" ref={scrollRef}>
          {children}
        </div>
        <div className="composer">{composer}</div>
      </main>
    </div>
  )
}
