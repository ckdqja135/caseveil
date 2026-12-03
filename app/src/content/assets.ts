import manifest from '../../../assets/ui-assets.json'

const urls = import.meta.glob<string>('../../../assets/**/*.png', {
  query: '?url',
  import: 'default',
  eager: true,
})

function urlFor(file: string): string {
  const url = urls[`../../../assets/${file}`]
  if (!url) throw new Error(`Missing asset file ${file}`)
  return url
}

export type ResolvedImage =
  | { kind: 'image'; url: string; alt: string }
  | {
      kind: 'sprite'
      url: string
      alt: string
      x: number
      y: number
      width: number
      height: number
      atlasWidth: number
      atlasHeight: number
    }

const images: Record<string, { file: string; alt: string }> = manifest.images
const atlases: Record<
  string,
  {
    file: string
    width: number
    height: number
    sprites: Record<string, { alt: string; x: number; y: number; width: number; height: number }>
  }
> = manifest.atlases

/** Look an image ID up in assets/ui-assets.json: a standalone image or a region of a board. */
export function resolveImage(id: string): ResolvedImage | null {
  const image = images[id]
  if (image) return { kind: 'image', url: urlFor(image.file), alt: image.alt }
  for (const atlas of Object.values(atlases)) {
    const sprite = atlas.sprites[id]
    if (sprite) {
      return {
        kind: 'sprite',
        url: urlFor(atlas.file),
        alt: sprite.alt,
        x: sprite.x,
        y: sprite.y,
        width: sprite.width,
        height: sprite.height,
        atlasWidth: atlas.width,
        atlasHeight: atlas.height,
      }
    }
  }
  return null
}
