import { useCallback, useEffect, useMemo, useState } from 'react'
import { BossContext } from './components/boss'
import { BossScreen } from './components/BossScreen'
import { Library } from './components/Library'
import { PrefsContext, type Theme } from './components/prefs'
import { Reader } from './components/Reader'
import { findCase } from './content'
import type { CaseData } from './content/types'
import { useProgress, useStoredChoice, useStoredFlag } from './game/storage'

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function CaseScreen({ c }: { c: CaseData }) {
  const [progress, dispatch] = useProgress(c)
  return <Reader c={c} progress={progress} dispatch={dispatch} />
}

export default function App() {
  const hash = useHash()
  const slug = /^#\/case\/([^/]+)/.exec(hash)?.[1]
  const c = slug ? findCase(decodeURIComponent(slug)) : undefined

  const [boss, setBoss] = useState(false)
  const toggle = useCallback(() => setBoss((b) => !b), [])
  const bossApi = useMemo(() => ({ boss, toggle }), [boss, toggle])
  const [images, setImages] = useStoredFlag('images', true)
  const [faces, setFaces] = useStoredFlag('faces', true)
  const [theme, setTheme] = useStoredChoice<Theme>('theme', 'system', ['system', 'light', 'dark'])
  const prefs = useMemo(
    () => ({ images, setImages, faces, setFaces, theme, setTheme }),
    [images, setImages, faces, setFaces, theme, setTheme],
  )

  // "기기 설정" follows the system; light and dark override it (see the inline script in index.html).
  useEffect(() => {
    if (theme === 'system') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = theme
  }, [theme])

  // ESC swaps the work screen in and out from anywhere, ahead of dialogs closing on ESC.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      toggle()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [toggle])

  useEffect(() => {
    document.title = boss ? '새 채팅' : c ? `${c.title} · Caseveil` : 'Caseveil 사건집'
  }, [boss, c])

  return (
    <BossContext.Provider value={bossApi}>
      <PrefsContext.Provider value={prefs}>
        {/* The reading screen stays mounted underneath, so it comes back exactly as it was. */}
        <div className="view" inert={boss}>
          {c ? <CaseScreen key={c.slug} c={c} /> : <Library />}
        </div>
        {boss && <BossScreen />}
      </PrefsContext.Provider>
    </BossContext.Provider>
  )
}
