/** Carta inventada para enseñar cómo funciona el servicio. */
export const langs = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
] as const

export type Lang = (typeof langs)[number]['code']
export type Text = Record<Lang, string>

export const allergens = {
  gluten: { es: 'Gluten', en: 'Gluten', de: 'Gluten', fr: 'Gluten' },
  milk: { es: 'Leche', en: 'Milk', de: 'Milch', fr: 'Lait' },
  eggs: { es: 'Huevos', en: 'Eggs', de: 'Eier', fr: 'Œufs' },
  fish: { es: 'Pescado', en: 'Fish', de: 'Fisch', fr: 'Poisson' },
  crustaceans: { es: 'Crustáceos', en: 'Crustaceans', de: 'Krebstiere', fr: 'Crustacés' },
  molluscs: { es: 'Moluscos', en: 'Molluscs', de: 'Weichtiere', fr: 'Mollusques' },
  mustard: { es: 'Mostaza', en: 'Mustard', de: 'Senf', fr: 'Moutarde' },
  sulphites: { es: 'Sulfitos', en: 'Sulphites', de: 'Sulfite', fr: 'Sulfites' },
} satisfies Record<string, Text>

export type AllergenKey = keyof typeof allergens

/** Los que se pueden pulsar en la demostración. */
export const filterKeys: AllergenKey[] = ['gluten', 'milk', 'eggs', 'fish', 'crustaceans', 'molluscs']

export interface Dish {
  id: string
  name: Text
  note: Text
  price: number
  contains: AllergenKey[]
  traces?: AllergenKey[]
}

export interface Section {
  id: string
  title: Text
  dishes: Dish[]
}

export const ui = {
  avoid: { es: 'Soy alérgico a', en: 'I’m allergic to', de: 'Ich bin allergisch gegen', fr: 'Je suis allergique à' },
  contains: { es: 'Contiene', en: 'Contains', de: 'Enthält', fr: 'Contient' },
  traces: { es: 'Puede contener', en: 'May contain', de: 'Kann enthalten', fr: 'Peut contenir' },
  none: { es: 'Sin alérgenos de la lista', en: 'None of the listed allergens', de: 'Keine der gelisteten Allergene', fr: 'Aucun allergène de la liste' },
} satisfies Record<string, Text>

export const carta: Section[] = [
  {
    id: 'raciones',
    title: { es: 'Para picar', en: 'To share', de: 'Zum Teilen', fr: 'À partager' },
    dishes: [
      {
        id: 'tortilla',
        name: { es: 'Tortilla de patata', en: 'Spanish omelette', de: 'Kartoffeltortilla', fr: 'Tortilla de pommes de terre' },
        note: { es: 'Con cebolla y poco cuajada', en: 'With onion, soft in the middle', de: 'Mit Zwiebeln, innen weich', fr: 'Aux oignons, cœur coulant' },
        price: 4.5,
        contains: ['eggs'],
      },
      {
        id: 'croquetas',
        name: { es: 'Croquetas de jamón', en: 'Ham croquettes', de: 'Schinkenkroketten', fr: 'Croquettes au jambon' },
        note: { es: 'Seis unidades', en: 'Six pieces', de: 'Sechs Stück', fr: 'Six pièces' },
        price: 8.9,
        contains: ['gluten', 'milk', 'eggs'],
      },
      {
        id: 'ensaladilla',
        name: { es: 'Ensaladilla rusa', en: 'Potato and tuna salad', de: 'Kartoffelsalat mit Thunfisch', fr: 'Salade russe au thon' },
        note: { es: 'Con bonito y mayonesa', en: 'With tuna and mayonnaise', de: 'Mit Thunfisch und Mayonnaise', fr: 'Au thon et à la mayonnaise' },
        price: 7.5,
        contains: ['eggs', 'fish'],
        traces: ['mustard'],
      },
      {
        id: 'padron',
        name: { es: 'Pimientos de Padrón', en: 'Padrón peppers', de: 'Padrón-Paprika', fr: 'Piments de Padrón' },
        note: { es: 'Unos pican y otros no', en: 'Some are hot, some aren’t', de: 'Manche scharf, manche nicht', fr: 'Certains piquent, d’autres non' },
        price: 6.8,
        contains: [],
      },
    ],
  },
  {
    id: 'mar',
    title: { es: 'Del mar', en: 'From the sea', de: 'Aus dem Meer', fr: 'De la mer' },
    dishes: [
      {
        id: 'gambas',
        name: { es: 'Gambas al ajillo', en: 'Garlic prawns', de: 'Knoblauchgarnelen', fr: 'Crevettes à l’ail' },
        note: { es: 'En cazuela de barro', en: 'In a clay dish', de: 'Im Tontopf', fr: 'En cassolette' },
        price: 12.5,
        contains: ['crustaceans', 'sulphites'],
      },
      {
        id: 'pulpo',
        name: { es: 'Pulpo a la gallega', en: 'Galician octopus', de: 'Galicischer Oktopus', fr: 'Poulpe à la galicienne' },
        note: { es: 'Con cachelos y pimentón', en: 'With potatoes and paprika', de: 'Mit Kartoffeln und Paprika', fr: 'Pommes de terre et paprika' },
        price: 17.9,
        contains: ['molluscs'],
      },
    ],
  },
  {
    id: 'postres',
    title: { es: 'Postres', en: 'Desserts', de: 'Nachspeisen', fr: 'Desserts' },
    dishes: [
      {
        id: 'tarta',
        name: { es: 'Tarta de queso', en: 'Cheesecake', de: 'Käsekuchen', fr: 'Gâteau au fromage' },
        note: { es: 'Hecha en casa', en: 'Homemade', de: 'Hausgemacht', fr: 'Fait maison' },
        price: 5.9,
        contains: ['gluten', 'milk', 'eggs'],
      },
    ],
  },
]
