import { Modal, SheetHead } from './common'
import { usePrefs, type Theme } from './prefs'

function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (on: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={`switch ${on ? 'on' : ''}`}
      onClick={() => onChange(!on)}
    >
      <span />
    </button>
  )
}

const THEMES: [Theme, string][] = [
  ['system', '기기 설정'],
  ['light', '라이트'],
  ['dark', '다크'],
]

export function SettingsSheet({ onClose }: { onClose: () => void }) {
  const { theme, setTheme, images, setImages, faces, setFaces } = usePrefs()
  return (
    <Modal label="설정" onClose={onClose} className="narrow settings">
      <SheetHead title="설정" sub="화면 표시" onClose={onClose} />
      <div className="sheet-b">
        <div className="set-h">화면</div>
        <div className="set-row">
          <div>
            <b>테마</b>
            <small>밝은 화면과 어두운 화면</small>
          </div>
          <div className="seg" role="radiogroup" aria-label="테마">
            {THEMES.map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={theme === value}
                className={theme === value ? 'on' : ''}
                onClick={() => setTheme(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="set-row">
          <div>
            <b>이미지 보기</b>
            <small>끄면 장면 그림, 증거 사진, 얼굴 그림이 모두 숨겨져요</small>
          </div>
          <Switch
            label="이미지 보기"
            on={images}
            onChange={(on) => {
              if (on) setFaces(true)
              setImages(on)
            }}
          />
        </div>
        <div className="set-row">
          <div>
            <b>인물 얼굴 보이기</b>
            <small>{images ? '끄면 대사 옆 얼굴 그림이 사라져요' : '이미지 보기가 꺼져 있으면 얼굴도 보이지 않아요'}</small>
          </div>
          <Switch label="인물 얼굴 보이기" on={images && faces} onChange={setFaces} disabled={!images} />
        </div>
      </div>
    </Modal>
  )
}
