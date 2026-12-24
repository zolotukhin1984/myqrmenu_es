// Revisa la web ya construida: `npm run build && npm test`.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { site, siteUrl } from '../src/site.config.ts'
import { allergens, carta, langs } from '../src/data/carta.ts'
import { fotos } from '../src/data/fotos.ts'
import { pages } from '../src/data/pages.ts'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist')
const walk = dir => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})
const html = walk(dist).filter(path => path.endsWith('.html')).map(path => ({ path: path.slice(dist.length), text: readFileSync(path, 'utf8') }))
const one = (text, pattern) => [...text.matchAll(pattern)]

test('cada página tiene un H1, un título único y su canonical', () => {
  const titles = new Set()
  for (const page of html) {
    assert.equal(one(page.text, /<h1[\s>]/g).length, 1, `${page.path}: H1`)
    const title = page.text.match(/<title>(.*?)<\/title>/)[1]
    assert.ok(!titles.has(title), `${page.path}: título repetido`)
    titles.add(title)
    assert.ok(page.text.match(/rel="canonical" href="([^"]+)"/)[1].startsWith(siteUrl), `${page.path}: canonical`)
    const description = page.text.match(/name="description" content="([^"]*)"/)[1]
    assert.ok(description.length <= 175, `${page.path}: descripción de ${description.length}`)
  }
})

test('sin SITE_INDEXABLE=true ninguna página se ofrece al buscador', { skip: process.env.SITE_INDEXABLE === 'true' }, () => {
  for (const page of html) assert.match(page.text, /name="robots" content="noindex, follow"/, page.path)
})

test('los enlaces internos llevan a páginas que existen', () => {
  for (const page of html) {
    for (const [, href] of one(page.text, /<a [^>]*href="(\/[^"#?]*)/g)) {
      const file = href.endsWith('/') ? `${href}index.html` : href
      assert.ok(existsSync(join(dist, file)), `${page.path} → ${href}`)
    }
  }
})

test('el alta lleva país, idioma y origen', () => {
  let count = 0
  for (const page of html) {
    for (const [tag] of one(page.text, /<a [^>]*data-alta[^>]*>/g)) {
      const url = new URL(tag.match(/href="([^"]+)"/)[1].replaceAll('&#38;', '&').replaceAll('&amp;', '&'))
      assert.equal(url.origin + url.pathname, site.product.registerUrl)
      assert.equal(url.searchParams.get('country'), 'ES')
      assert.equal(url.searchParams.get('language'), 'es')
      assert.equal(url.searchParams.get('utm_source'), site.utmSource)
      assert.match(url.searchParams.get('landingPath'), /^\/[^?#]*$/)
      count += 1
    }
  }
  assert.ok(count >= 12)
})

test('el sitemap y las páginas indexables coinciden', () => {
  const xml = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
  assert.equal(one(xml, /<url>/g).length, pages.length)
  for (const page of pages) assert.ok(existsSync(join(dist, page.path, 'index.html')), page.path)
})

test('la carta de ejemplo está completa en todos los idiomas', () => {
  for (const dish of carta.flatMap(section => section.dishes)) {
    for (const { code } of langs) assert.ok(dish.name[code] && dish.note[code], `${dish.id}: ${code}`)
    for (const key of [...dish.contains, ...(dish.traces ?? [])]) assert.ok(allergens[key], `${dish.id}: ${key}`)
  }
})

test('cada foto tiene su procedencia y cada plato su foto', () => {
  const files = readdirSync(join(root, 'src/assets/fotos')).map(name => name.replace(/\.jpg$/, '')).sort()
  assert.deepEqual(files, Object.keys(fotos).sort())
  for (const dish of carta.flatMap(section => section.dishes)) assert.ok(fotos[`plato-${dish.foto}`], dish.id)
  for (const page of html) {
    for (const [tag] of one(page.text, /<img [^>]*>/g)) {
      assert.match(tag, /\ssrc="\//, `${page.path}: foto de fuera`)
      assert.match(tag, /\salt(=|\s)/, `${page.path}: foto sin alt`)
      assert.match(tag, /\swidth="\d+"/, `${page.path}: foto sin medidas`)
    }
  }
})

test('la marca y el dominio solo están escritos en site.config.ts', () => {
  for (const path of walk(join(root, 'src')).filter(path => !path.endsWith('site.config.ts'))) {
    const text = readFileSync(path, 'utf8')
    assert.ok(!text.includes(site.brand) && !text.includes(site.domain), path)
  }
})
