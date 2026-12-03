import type { MapEdge, MapPosition } from '../content/types'
import { visibleEdges, visibleNodes } from '../game/progress'
import { anchorOf } from './anchor'
import { AssetImage, Modal, SheetHead } from './common'
import { useReader } from './ReaderContext'
import { Face } from './Thread'

/** Node centers in percent of the map box. */
const POINTS: Record<MapPosition, [number, number]> = {
  center: [50, 47],
  'top-left': [17, 17],
  'top-right': [83, 17],
  'bottom-left': [17, 74],
  'bottom-right': [83, 74],
  'bottom-center': [50, 94],
}

const TENSION_KINDS = new Set(['갈등', '거래'])

/** Straight to the center; between outer nodes, bowed away from the center so lines don't cross it. */
function curve(a: [number, number], b: [number, number], viaCenter: boolean) {
  if (viaCenter) return { d: `M${a[0]},${a[1]} L${b[0]},${b[1]}`, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  let dx = mid[0] - POINTS.center[0]
  let dy = mid[1] - POINTS.center[1]
  if (Math.hypot(dx, dy) < 1) [dx, dy] = [-(b[1] - a[1]), b[0] - a[0]]
  const len = Math.hypot(dx, dy)
  const ctrl = [mid[0] + (dx / len) * 10, mid[1] + (dy / len) * 10]
  return {
    d: `M${a[0]},${a[1]} Q${ctrl[0]},${ctrl[1]} ${b[0]},${b[1]}`,
    mid: [0.25 * a[0] + 0.5 * ctrl[0] + 0.25 * b[0], 0.25 * a[1] + 0.5 * ctrl[1] + 0.25 * b[1]],
  }
}

export function RelationMap() {
  const { c, progress, open, close, faces } = useReader()
  const nodes = visibleNodes(c, progress)
  const edges = visibleEdges(c, progress)
  const position = (id: string) => c.nodes.find((n) => n.id === id)!.position
  const shape = (e: MapEdge) =>
    curve(POINTS[position(e.from)], POINTS[position(e.to)], e.from === c.place.nodeId || e.to === c.place.nodeId)
  const status = progress.endingOpened ? c.ending.status : null

  return (
    <Modal label="인물 관계도" onClose={close} className="map-sheet">
      <SheetHead title="인물 관계도" sub={`${c.title} · 얼굴을 누르면 인물 소개`} onClose={close} />
      <div className="map-wrap">
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {edges.map((e) => (
              <path
                key={`${e.from}-${e.to}`}
                d={shape(e).d}
                className={TENSION_KINDS.has(e.kind) ? 'edge tension' : 'edge'}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {edges.map((e) => {
            const [x, y] = shape(e).mid
            return (
              <span
                key={`${e.from}-${e.to}`}
                className={`edge-label ${TENSION_KINDS.has(e.kind) ? 'tension' : ''}`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {e.label}
              </span>
            )
          })}
          {nodes.map((n) => {
            const [x, y] = POINTS[n.position]
            const isPlace = n.id === c.place.nodeId
            const ch = c.characters.find((x) => x.id === n.characterId)
            return (
              <button
                key={n.id}
                type="button"
                className={`node ${ch || isPlace ? '' : 'extra'}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={(e) =>
                  open(
                    ch
                      ? { type: 'character', id: ch.id, anchor: anchorOf(e.currentTarget) }
                      : { type: 'node', id: n.id, anchor: anchorOf(e.currentTarget) },
                  )
                }
              >
                {ch && faces && <Face characterId={ch.id} size={84} />}
                {ch && !faces && <span className="node-ring">{ch.name[0]}</span>}
                {isPlace && c.place.imageId && (
                  <span className="face" style={{ width: 84 }}>
                    <AssetImage id={c.place.imageId} />
                  </span>
                )}
                {!ch && !isPlace && <span className="node-ring">{n.name[0]}</span>}
                <b>{n.name}</b>
                {ch && <small>{ch.role}</small>}
                {status && status.characterId === n.characterId && <span className="status">{status.label}</span>}
              </button>
            )
          })}
        </div>
      </div>
      <div className="sheet-f">
        <span className="lg">
          <i /> 업무 · 협업
        </span>
        <span className="lg b">
          <i /> 갈등 · 거래
        </span>
        <span className="sp" />
        <small>읽은 곳까지만 반영했어요.</small>
      </div>
    </Modal>
  )
}
