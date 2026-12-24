import { site } from '../site.config'

export interface RegisterOptions {
  /** Página donde está el botón. */
  path: string
  /** Sitio del botón dentro de la página: hero, final, plan-pro… */
  placement: string
  intent?: 'pro'
}

/** Enlace de alta en MyQRMenu, con país, idioma y origen. */
export function registerUrl({ path, placement, intent }: RegisterOptions): string {
  const params = new URLSearchParams({ language: 'es', country: 'ES' })

  if (intent) params.set('intent', intent)

  params.set('utm_source', site.utmSource)
  params.set('utm_medium', 'referral')
  params.set('utm_campaign', 'es-landing')
  params.set('utm_content', placement)
  params.set('landingPath', path)

  return `${site.product.registerUrl}?${params.toString()}`
}
