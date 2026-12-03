import type { ResolvedImage } from '../content/assets'

/**
 * CSS background for a round magnifier of radius `r`, centred on the point (px, py) of a picture shown
 * `frameW` × `frameH` on screen, enlarged `zoom` times. Board regions are mapped back onto the whole board.
 */
export function lensBackground(
  img: ResolvedImage,
  frameW: number,
  frameH: number,
  px: number,
  py: number,
  zoom: number,
  r: number,
) {
  const sprite = img.kind === 'sprite'
  const scale = sprite ? frameW / img.width : 1 // screen pixels per source pixel
  const sheetW = sprite ? img.atlasWidth * scale : frameW
  const sheetH = sprite ? img.atlasHeight * scale : frameH
  const offsetX = sprite ? img.x * scale : 0
  const offsetY = sprite ? img.y * scale : 0
  return {
    backgroundImage: `url("${img.url}")`,
    backgroundSize: `${sheetW * zoom}px ${sheetH * zoom}px`,
    backgroundPosition: `${r - (offsetX + px) * zoom}px ${r - (offsetY + py) * zoom}px`,
  }
}
