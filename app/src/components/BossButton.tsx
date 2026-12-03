import { useBoss } from './boss'
import { IconBriefcase } from './icons'

export function BossButton() {
  const { boss, toggle } = useBoss()
  return (
    <button
      type="button"
      className={`icon-btn ${boss ? 'on' : ''}`}
      onClick={toggle}
      aria-label={boss ? '읽던 화면으로 (Esc)' : '업무 화면으로 (Esc)'}
      title={boss ? '읽던 화면으로 (Esc)' : '업무 화면으로 (Esc)'}
    >
      <IconBriefcase />
    </button>
  )
}
