/** Procedencia de cada foto de src/assets/fotos. Todas con licencia Unsplash gratuita: https://unsplash.com/license */
interface Origin { author: string; id: string; place?: string }

const gildas: Origin = { author: 'Raúl Mermans García', id: 'KsUU_J9nFbM' }
const gambas: Origin = { author: 'Choi sungwoo', id: 'zZoanntnBWY' }
const ensaladilla: Origin = { author: 'Andreas Conrad', id: 'WW-XZVn9ivI' }
const bravas: Origin = { author: 'Theo', id: '2uvIu7b6ArE' }

export const fotos = {
  'barra-gildas': gildas,
  'gildas-cerca': gildas,
  'plato-gildas': gildas,
  'barra-pintxos': { author: 'Paul', id: 'O1R2Vdpo7hs' },
  'pintxos-carteles': { author: 'Paul', id: 'MFgpVO9Odms', place: 'Barcelona' },
  'pizarra-jamones': { author: 'Jason Zeis', id: 'vuzv_X53Fag', place: 'San Sebastián' },
  'taberna-madrid': { author: 'Yuliya Matuzava', id: 'QzSsIdZV6XE', place: 'Madrid' },
  'terraza-valencia': { author: 'Lynn Van den Broeck', id: 'mIYmiaK_M78', place: 'Valencia' },
  'terraza-camarero': { author: 'Tahmina Mustafayeva', id: 'AYUAgvzL83c', place: 'Valencia' },
  'terraza-parra': { author: 'Lisette Harzing', id: '7okV_zD_nxA', place: 'Deià, Mallorca' },
  'gambas-sarten': gambas,
  'plato-gambas': gambas,
  'ensaladilla-anchoa': ensaladilla,
  'plato-ensaladilla': ensaladilla,
  'bravas-mesa': bravas,
  'plato-bravas': bravas,
  'plato-tortilla': { author: 'blackieshoot', id: 'z4CQtd07u5k' },
  'plato-croquetas': { author: 'Poul Hoang', id: 'kEYieb7pzAM' },
  'plato-padron': { author: 'tommao wang', id: '0fKt2ufCINw' },
  'plato-pulpo': { author: 'Nikita Tikhomirov', id: 'lQ1nICyM4cA' },
  'plato-tarta': { author: 'kimia kazemi', id: 'KoYk0JGAk3E' },
} satisfies Record<string, Origin>

export type FotoName = keyof typeof fotos

/** Una línea por foto original, sin repetir recortes. */
export const creditos: Origin[] = [...new Map(Object.values(fotos).map(item => [item.id, item as Origin])).values()]
