// Generates the social preview images (site and one per project) and icons in `public/`
// with the site fonts.
// Usage: pnpm assets   (needs Chromium: pnpm exec playwright install chromium)
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { profile } from '../src/content/profile.ts'
import { projects } from '../src/content/projects.ts'
import { projectOgPath } from '../src/seo/images.ts'

const root = resolve(import.meta.dirname, '..')
const font = (pkg, file) =>
  pathToFileURL(join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)).href

const faces = `
@font-face { font-family: Archivo; font-weight: 100 900; font-stretch: 62% 125%;
  src: url(${font('archivo', 'archivo-latin-wdth-normal.woff2')}) format('woff2-variations'); }
@font-face { font-family: Inter; font-weight: 100 900;
  src: url(${font('inter', 'inter-latin-wght-normal.woff2')}) format('woff2-variations'); }
@font-face { font-family: Mono; font-weight: 100 800;
  src: url(${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}) format('woff2-variations'); }`

const INK = '#0e0e0c'
const BONE = '#ede9e2'
const LIME = '#d4ff3a'

const ogHtml = `<style>${faces}
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; background: ${INK}; color: ${BONE}; padding: 56px 64px;
    display: flex; flex-direction: column; justify-content: space-between; overflow: hidden }
  .row { display: flex; justify-content: space-between; align-items: center;
    font: 500 20px Mono; letter-spacing: .1em; text-transform: uppercase; color: #8a877f }
  .row b { color: ${LIME}; font-weight: 500 }
  h1 { font: 900 166px/.86 Archivo; font-stretch: 125%; letter-spacing: -.045em; text-transform: uppercase }
  h1 span { display: block } h1 span + span { text-align: right }
  p { font: 500 30px Inter; color: ${BONE} } p i { color: ${LIME}; font-style: normal }
</style>
<div class="row"><span>Portafolio 2026</span><b>● Disponible</b></div>
<h1><span>Juan</span><span>Escobar</span></h1>
<p>Desarrollador web · <i>JavaScript</i> y <i>Vue 3</i></p>`

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const projectOgHtml = (project) => {
  const cover = project.images && pathToFileURL(join(root, 'public', project.images.cover.src)).href
  // Fit the longest word on one line: about 0.8 em per uppercase letter of Archivo Black.
  const column = cover ? 554 : 1072
  const longest = Math.max(...project.title.split(/\s+/).map((word) => word.length))
  const size = Math.min(112, Math.floor(column / (longest * 0.8)))
  return `<style>${faces}
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; background: ${INK}; color: ${BONE}; padding: 56px 64px;
    display: grid; grid-template-columns: ${cover ? '1fr 470px' : '1fr'}; gap: 48px; overflow: hidden }
  .text { display: flex; flex-direction: column; justify-content: space-between; min-width: 0 }
  .row { font: 500 18px Mono; letter-spacing: .1em; text-transform: uppercase; color: #8a877f }
  .row b { color: ${LIME}; font-weight: 500 }
  h1 { font: 900 ${size}px/.9 Archivo; font-stretch: 125%; letter-spacing: -.04em; text-transform: uppercase }
  p { font: 500 30px/1.25 Inter; margin-top: 24px } p i { color: ${LIME}; font-style: normal }
  .stack { font: 500 18px Mono; color: #8a877f; letter-spacing: .04em }
  .shot { border-radius: 14px; overflow: hidden; height: 100%; background: #1a1a17 }
  .shot img { width: 100%; height: 100%; object-fit: cover; object-position: left top }
</style>
<div class="text">
  <div class="row">Caso de estudio · ${project.year} · <b>${escapeHtml(profile.name)}</b></div>
  <div><h1>${escapeHtml(project.title)}</h1><p><i>${escapeHtml(project.headline)}</i></p></div>
  <div class="stack">${escapeHtml(project.stack.slice(0, 5).join(' · '))}</div>
</div>
${cover ? `<div class="shot"><img src="${cover}" alt=""></div>` : ''}`
}

const iconHtml = (size) => `<style>${faces}
  * { margin: 0 } body { width: ${size}px; height: ${size}px; background: ${INK}; position: relative; overflow: hidden }
  span { position: absolute; inset: 0; display: grid; place-items: center; color: ${BONE};
    font: 900 ${size * 0.5}px Archivo; font-stretch: 125%; letter-spacing: -.05em; padding-bottom: ${size * 0.04}px }
  i { position: absolute; right: ${size * 0.2}px; bottom: ${size * 0.2}px; width: ${size * 0.09}px; height: ${size * 0.09}px;
    border-radius: 50%; background: ${LIME} }
</style><span>JE</span><i></i>`

const dir = mkdtempSync(join(tmpdir(), 'portfolio-assets-'))
const browser = await chromium.launch()

async function render(html, width, height, out) {
  const file = join(dir, `${out.replace(/\W/g, '_')}.html`)
  writeFileSync(file, html)
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto(pathToFileURL(file).href)
  await page.evaluate(() => document.fonts.ready)
  const path = join(root, 'public', out)
  mkdirSync(dirname(path), { recursive: true })
  await page.screenshot(out.endsWith('.jpg') ? { path, type: 'jpeg', quality: 86 } : { path })
  await page.close()
  console.log('wrote public/' + out)
}

await render(ogHtml, 1200, 630, 'og-image.png')
for (const project of projects) {
  if (project.images && !existsSync(join(root, 'public', project.images.cover.src))) {
    throw new Error(`Missing cover image of ${project.slug}`)
  }
  await render(projectOgHtml(project), 1200, 630, projectOgPath(project.slug).slice(1))
}
await render(iconHtml(180), 180, 180, 'apple-touch-icon.png')
await render(iconHtml(512), 512, 512, 'icon-512.png')
await browser.close()

writeFileSync(
  join(root, 'public', 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${INK}"/><text x="30" y="43" font-family="Archivo, Arial Black, Arial, sans-serif" font-weight="900" font-size="30" text-anchor="middle" fill="${BONE}" letter-spacing="-2">JE</text><circle cx="52" cy="47" r="4.5" fill="${LIME}"/></svg>\n`,
)
console.log('wrote public/favicon.svg')
