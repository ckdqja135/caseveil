import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BOSS_REPLY, bossChats, type BossMessage } from '../boss/chats'
import { BossButton } from './BossButton'
import { IconChevron, IconPencil, IconSearch, IconUp } from './icons'
import { Shell } from './Shell'

const NEW_CHAT = 'new'

/** `inline code` and **bold**. */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (/^`[^`]+`$/.test(part)) return <code key={i}>{part.slice(1, -1)}</code>
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{inline(part.slice(2, -2))}</strong>
    return part
  })
}

/** Paragraphs, "1." lists and ``` code blocks. */
function Markdown({ text }: { text: string }) {
  return (
    <>
      {text.split(/```\n?([\s\S]*?)```/g).flatMap((part, i) =>
        i % 2 === 1
          ? [
              <pre key={i}>
                <code>{part.replace(/\n$/, '')}</code>
              </pre>,
            ]
          : part
              .split(/\n{2,}/)
              .map((para) => para.trim())
              .filter(Boolean)
              .map((para, j) => {
                const lines = para.split('\n')
                return lines.every((l) => /^\d+\. /.test(l)) ? (
                  <ol key={`${i}-${j}`}>
                    {lines.map((l, k) => (
                      <li key={k}>{inline(l.replace(/^\d+\. /, ''))}</li>
                    ))}
                  </ol>
                ) : (
                  <p key={`${i}-${j}`}>{inline(lines.join(' '))}</p>
                )
              }),
      )}
    </>
  )
}

export function BossScreen() {
  const [activeId, setActiveId] = useState(bossChats[0].id)
  const [added, setAdded] = useState<Record<string, BossMessage[]>>({})
  const [draft, setDraft] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const chat = bossChats.find((c) => c.id === activeId)
  const messages = [...(chat?.messages ?? []), ...(added[activeId] ?? [])]

  // Keystrokes must not land in the reading screen underneath.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [activeId])

  const say = (role: BossMessage['role'], text: string) => {
    setAdded((all) => ({ ...all, [activeId]: [...(all[activeId] ?? []), { role, text }] }))
    setTimeout(() => {
      const el = scrollRef.current
      el?.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }, 30)
  }

  return (
    <div className="boss-layer">
      <Shell
        footNote="한국어"
        scrollRef={scrollRef}
        nav={
          <>
            <button type="button" className="nav-item" onClick={() => setActiveId(NEW_CHAT)}>
              <IconPencil />
              <span>새 채팅</span>
            </button>
            <button type="button" className="nav-item" onClick={() => inputRef.current?.focus()}>
              <IconSearch />
              <span>채팅 검색</span>
            </button>
          </>
        }
        side={(['오늘', '지난 7일'] as const).map((group) => (
          <div key={group}>
            <div className="side-h">{group}</div>
            {bossChats
              .filter((c) => c.group === group)
              .map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chat-row ${c.id === activeId ? 'on' : ''}`}
                  onClick={() => setActiveId(c.id)}
                >
                  {c.title}
                </button>
              ))}
          </div>
        ))}
        header={
          <>
            <span className="model">
              새 채팅 <IconChevron />
            </span>
            <div className="top-sp" />
            <BossButton />
          </>
        }
        composer={
          <>
            <form
              className="box"
              onSubmit={(e) => {
                e.preventDefault()
                const text = draft.trim()
                if (!text) return
                say('user', text)
                setDraft('')
                setTimeout(() => say('assistant', BOSS_REPLY), 700)
              }}
            >
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="무엇이든 물어보세요"
                autoComplete="off"
              />
              <button type="submit" className="send" aria-label="보내기" disabled={!draft.trim()}>
                <IconUp />
              </button>
            </form>
            <p className="foot">답변이 틀릴 수 있으니 중요한 정보는 꼭 확인하세요.</p>
          </>
        }
      >
        <div className="thread">
          {messages.length === 0 && <h1 className="greet boss-greet">무엇을 도와드릴까요?</h1>}
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <div key={i} className="u">
                <div className="bub">{inline(m.text)}</div>
              </div>
            ) : (
              <div key={i} className="a md">
                <Markdown text={m.text} />
              </div>
            ),
          )}
        </div>
      </Shell>
    </div>
  )
}
