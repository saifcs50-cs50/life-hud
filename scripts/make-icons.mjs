// Makes every icon from one SVG. Run in the project folder:
//   npm i -D sharp && node scripts/make-icons.mjs icon.svg "#0f172a"
// Second argument: the solid colour behind maskable, Apple and app-store style icons.
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const [source, background] = process.argv.slice(2)
if (!source || !background) {
  console.error('usage: node make-icons.mjs <icon.svg> <background colour> [out dir]')
  process.exit(1)
}
const out = process.argv[4] ?? 'public/icons'
await mkdir(out, { recursive: true })

const art = (size) => sharp(source, { density: 384 }).resize(size, size, { fit: 'contain', background: '#00000000' })

/** Art scaled to `ratio` of the canvas, centred on a solid square. */
const padded = async (size, ratio) => {
  const inner = await art(Math.round(size * ratio)).png().toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png()
}

await art(192).png().toFile(`${out}/icon-192.png`)
await art(512).png().toFile(`${out}/icon-512.png`)
// Android may crop a maskable icon to a circle: keep the art inside the middle 80%.
await (await padded(512, 0.72)).toFile(`${out}/maskable-512.png`)
// iOS rounds the corners itself and turns transparency black, so give it a solid square.
await (await padded(180, 0.84)).toFile(`${out}/apple-touch-icon.png`)
// 1024 px source for `tauri icon` and `capacitor-assets`.
await (await padded(1024, 0.84)).toFile(`${out}/icon-1024.png`)
console.log(`icons written to ${out}`)
