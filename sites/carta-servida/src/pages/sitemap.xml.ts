import type { APIRoute } from 'astro'
import { pages } from '../data/pages'
import { siteUrl } from '../site.config'

export const GET: APIRoute = () => {
  const urls = pages.map(page => `  <url><loc>${siteUrl}${page.path}</loc><lastmod>${page.updated}</lastmod></url>`).join('\n')

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  })
}
