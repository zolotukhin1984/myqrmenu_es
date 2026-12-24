/** Páginas del sitemap. `updated` es la fecha del último cambio real del texto. */
export const pages = [
  { path: '/', updated: '2026-12-24' },
  { path: '/carta-digital-gratis/', updated: '2026-12-24' },
  { path: '/carta-con-alergenos/', updated: '2026-12-24' },
  { path: '/pedidos-en-mesa/', updated: '2026-12-24' },
  { path: '/precios/', updated: '2026-12-24' },
  { path: '/ejemplo/', updated: '2026-12-24' },
  { path: '/contacto/', updated: '2026-12-24' },
] as const

export const nav = [
  { href: '/carta-digital-gratis/', label: 'Qué es gratis' },
  { href: '/carta-con-alergenos/', label: 'Alérgenos' },
  { href: '/pedidos-en-mesa/', label: 'Pedidos en mesa' },
  { href: '/precios/', label: 'Precios' },
  { href: '/ejemplo/', label: 'Ejemplo' },
] as const
