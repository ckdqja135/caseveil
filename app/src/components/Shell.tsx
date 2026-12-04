import { useEffect, useState, type ReactNode, type Ref } from 'react'
import { cases } from '../content'
import { loadProgress, recentSlugs } from '../game/storage'
import { anchorOf, type Anchor } from './anchor'
import { Modal } from './common'
import { IconGear, IconMenu, IconPencil, IconSearch, IconSidebar, Logo } from './icons'
import { SettingsSheet } from './Settings'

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
  const [menu, setMenu] = useState<Anchor | null>(null)
  const [settings, setSettings] = useState(false)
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
          <button
            type="button"
            className="me-row"
            aria-haspopup="menu"
            onClick={(e) => setMenu(anchorOf(e.currentTarget))}
          >
            <span className="me-dot">나</span>
            <span className="me-text">
              <span>독자</span>
              <small>{footNote}</small>
            </span>
          </button>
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
      {menu && (
        <Modal label="메뉴" onClose={() => setMenu(null)} anchor={menu} className="menu me-menu">
          <button
            type="button"
            className="menu-item icon"
            onClick={() => {
              setMenu(null)
              setSettings(true)
            }}
          >
            <IconGear />
            <span>설정</span>
          </button>
        </Modal>
      )}
      {settings && <SettingsSheet onClose={() => setSettings(false)} />}
    </div>
  )
}
