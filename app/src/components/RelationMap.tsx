import type { MapEdge, MapPosition } from '../content/types'
import { visibleEdges, visibleNodes } from '../game/progress'
import { anchorOf } from './anchor'
import { AssetImage, Modal, SheetHead } from './common'
import { useImages } from './prefs'
import { useReader } from './ReaderContext'
import { Face } from './Thread'

/** Node centers in percent of the map box. */
const POINTS: Record<MapPosition, [number, number]> = {
  center: [50, 47],
  'top-left': [17, 17],
  'top-right': [83, 17],
  'bottom-left': [17, 74],
  'bottom-right': [83, 74],
  'bottom-center': [50, 88],
}

const TENSION_KINDS = new Set(['갈등', '거래'])

/**
 * Straight to the center; between outer nodes, bowed away from the center so lines don't cross it.
 * `nth` > 0 is a second relation between the same two nodes, bent further so it doesn't overlap.
 */
function curve(a: [number, number], b: [number, number], viaCenter: boolean, nth: number) {
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  if (viaCenter && nth === 0) return { d: `M${a[0]},${a[1]} L${b[0]},${b[1]}`, mid }
  const across: [number, number] = [-(b[1] - a[1]), b[0] - a[0]]
  let [dx, dy] = viaCenter ? across : [mid[0] - POINTS.center[0], mid[1] - POINTS.center[1]]
  if (Math.hypot(dx, dy) < 1) [dx, dy] = across
  const len = Math.hypot(dx, dy)
  const bend = viaCenter ? 9 * nth : 10 + 14 * nth
  const ctrl = [mid[0] + (dx / len) * bend, mid[1] + (dy / len) * bend]
  // A second relation's label also slides toward the start of its line, off the first label.
  const t = Math.max(0.2, 0.5 - 0.18 * nth)
  const at = (i: 0 | 1) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * ctrl[i] + t ** 2 * b[i]
  return { d: `M${a[0]},${a[1]} Q${ctrl[0]},${ctrl[1]} ${b[0]},${b[1]}`, mid: [at(0), at(1)] }
}

export function RelationMap() {
  const { c, progress, open, close, faces } = useReader()
  const { images } = useImages()
  const nodes = visibleNodes(c, progress)
  const edges = visibleEdges(c, progress)
  const position = (id: string) => c.nodes.find((n) => n.id === id)!.position
  const pair = (e: MapEdge) => [e.from, e.to].sort().join('|')
  const nth = (i: number) => edges.slice(0, i).filter((e) => pair(e) === pair(edges[i])).length
  const shape = (e: MapEdge, i: number) =>
    curve(
      POINTS[position(e.from)],
      POINTS[position(e.to)],
      e.from === c.place.nodeId || e.to === c.place.nodeId,
      nth(i),
    )
  const status = progress.endingOpened ? c.ending.status : null

  return (
    <Modal label="인물 관계도" onClose={close} className="map-sheet">
      <SheetHead title="인물 관계도" sub={`${c.title} · 얼굴을 누르면 인물 소개`} onClose={close} />
      <div className="map-wrap">
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {edges.map((e, i) => (
              <path
                key={`${e.from}-${e.to}-${i}`}
                d={shape(e, i).d}
                className={TENSION_KINDS.has(e.kind) ? 'edge tension' : 'edge'}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {edges.map((e, i) => {
            const [x, y] = shape(e, i).mid
            return (
              <span
                key={`${e.from}-${e.to}-${i}`}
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
                {isPlace && !images && <span className="node-ring">{n.name[0]}</span>}
                {isPlace && images && c.place.imageId && (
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
