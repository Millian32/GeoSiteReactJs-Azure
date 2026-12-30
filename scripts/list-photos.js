// A static host can't list folders at runtime, so record each gallery's files at build time.
import { readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { galleries } from '../src/data/galleries.js'

const pictures = fileURLToPath(new URL('../public/Images/Pictures/', import.meta.url))

// Same ordering the old Windows-hosted site used.
const byName = (a, b) => (a.toUpperCase() < b.toUpperCase() ? -1 : 1)

const photos = Object.fromEntries(
  galleries.map(({ slug, folder }) => [
    slug,
    readdirSync(pictures + folder)
      .filter((name) => /\.(jpe?g|png|gif|webp)$/i.test(name))
      .sort(byName),
  ]),
)

writeFileSync(new URL('../src/data/photos.json', import.meta.url), JSON.stringify(photos, null, 2))
