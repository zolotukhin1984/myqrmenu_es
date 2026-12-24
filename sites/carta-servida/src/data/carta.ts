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
  /** Archivo src/assets/fotos/plato-{foto}.jpg. El plato tiene que ser el de la foto. */
  foto: 'tortilla' | 'croquetas' | 'ensaladilla' | 'padron' | 'bravas' | 'gambas' | 'pulpo' | 'tarta'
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
        foto: 'tortilla',
        name: { es: 'Tortilla de patata', en: 'Spanish omelette', de: 'Kartoffeltortilla', fr: 'Tortilla de pommes de terre' },
        note: { es: 'Con cebolla y poco cuajada', en: 'With onion, soft in the middle', de: 'Mit Zwiebeln, innen weich', fr: 'Aux oignons, cœur coulant' },
        price: 4.5,
        contains: ['eggs'],
      },
      {
        id: 'croquetas',
        foto: 'croquetas',
        name: { es: 'Croquetas de jamón', en: 'Ham croquettes', de: 'Schinkenkroketten', fr: 'Croquettes au jambon' },
        note: { es: 'Con queso rallado por encima', en: 'Topped with grated cheese', de: 'Mit geriebenem Käse', fr: 'Avec du fromage râpé' },
        price: 8.9,
        contains: ['gluten', 'milk', 'eggs'],
      },
      {
        id: 'ensaladilla',
        foto: 'ensaladilla',
        name: { es: 'Ensaladilla con anchoa', en: 'Potato salad with anchovy', de: 'Kartoffelsalat mit Sardelle', fr: 'Salade russe à l’anchois' },
        note: { es: 'Sobre pan crujiente', en: 'On crisp bread', de: 'Auf knusprigem Brot', fr: 'Sur pain croustillant' },
        price: 7.5,
        contains: ['gluten', 'eggs', 'fish'],
        traces: ['mustard'],
      },
      {
        id: 'padron',
        foto: 'padron',
        name: { es: 'Pimientos de Padrón', en: 'Padrón peppers', de: 'Padrón-Paprika', fr: 'Piments de Padrón' },
        note: { es: 'Con patatas fritas. Unos pican y otros no', en: 'With chips. Some are hot, some aren’t', de: 'Mit Pommes. Manche scharf, manche nicht', fr: 'Avec des frites. Certains piquent' },
        price: 6.8,
        contains: [],
      },
      {
        id: 'bravas',
        foto: 'bravas',
        name: { es: 'Patatas bravas', en: 'Patatas bravas', de: 'Patatas bravas', fr: 'Patatas bravas' },
        note: { es: 'Con alioli y pimentón', en: 'With garlic mayonnaise and paprika', de: 'Mit Knoblauchmayonnaise und Paprika', fr: 'À l’aïoli et au paprika' },
        price: 5.8,
        contains: ['eggs'],
        traces: ['mustard'],
      },
    ],
  },
  {
    id: 'mar',
    title: { es: 'Del mar', en: 'From the sea', de: 'Aus dem Meer', fr: 'De la mer' },
    dishes: [
      {
        id: 'gambas',
        foto: 'gambas',
        name: { es: 'Gambas a la sartén', en: 'Pan-fried prawns', de: 'Garnelen aus der Pfanne', fr: 'Crevettes à la poêle' },
        note: { es: 'Con ajo, tomate y brócoli', en: 'With garlic, tomato and broccoli', de: 'Mit Knoblauch, Tomate und Brokkoli', fr: 'Ail, tomate et brocoli' },
        price: 12.5,
        contains: ['crustaceans', 'sulphites'],
      },
      {
        id: 'pulpo',
        foto: 'pulpo',
        name: { es: 'Pulpo a la brasa', en: 'Grilled octopus', de: 'Gegrillter Oktopus', fr: 'Poulpe grillé' },
        note: { es: 'Con patata, guisantes y limón asado', en: 'With potato, peas and grilled lemon', de: 'Mit Kartoffeln, Erbsen und Zitrone', fr: 'Pommes de terre, petits pois et citron' },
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
        foto: 'tarta',
        name: { es: 'Tarta de queso', en: 'Cheesecake', de: 'Käsekuchen', fr: 'Gâteau au fromage' },
        note: { es: 'Hecha en casa', en: 'Homemade', de: 'Hausgemacht', fr: 'Fait maison' },
        price: 5.9,
        contains: ['gluten', 'milk', 'eggs'],
      },
    ],
  },
]
