import type { APIRoute } from 'astro'
import { siteUrl } from '../site.config'

// El rastreo queda abierto también antes del lanzamiento: el buscador tiene que poder leer el noindex.
export const GET: APIRoute = () => new Response(`User-agent: *\nDisallow:\n\nSitemap: ${siteUrl}/sitemap.xml\n`, {
  headers: { 'content-type': 'text/plain; charset=utf-8' },
})
