/**
 * El nombre, el dominio y los datos del prestador viven solo aquí.
 * Para cambiar de marca: `brand`, `domain`, `utmSource` y nada más.
 */
export const site = {
  brand: 'Carta Servida',
  domain: 'cartaservida.es',
  utmSource: 'cartaservida',

  product: {
    name: 'MyQRMenu',
    url: 'https://myqrmenu.app/es',
    registerUrl: 'https://admin.myqrmenu.app/register',
    loginUrl: 'https://admin.myqrmenu.app/login',
    liveDemoUrl: 'https://istanbul-pizza-7.myqrmenu.app',
    termsUrl: 'https://myqrmenu.app/es/terms',
    privacyUrl: 'https://myqrmenu.app/es/privacy',
    menuHost: 'myqrmenu.app',
  },

  /** Precios de MyQRMenu para España, IVA incluido. Fuente: `COUNTRIES.ES.freePro` en myqrmenu. */
  prices: {
    proMonthly: 4.99,
    proYearly: 49.9,
  },

  contact: {
    email: 'hi@myqrmenu.app',
    supportEmail: 'help@myqrmenu.app',
    phone: '+90 534 030 72 65',
    whatsappUrl: 'https://wa.me/905340307265',
  },

  /** Los mismos datos que publica myqrmenu.app/es/terms. */
  operator: {
    name: 'Gennadii Zolotukhin',
    country: 'Turquía',
    address:
      'Büyükkum Mahallesi, Tokgözler Sokak No: 3, B Blok, Kat: 1, İç Kapı No: 4, 07570 Demre, Antalya, Turquía',
  },
} as const

export const siteUrl = `https://${site.domain}`

const euro = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function formatEuro(value: number): string {
  // Espacio duro: la cifra y el símbolo no se separan al final de la línea.
  return `${euro.format(value)}\u00a0€`
}
