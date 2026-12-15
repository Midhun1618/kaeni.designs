// All text and photographs live here.
// To add a photo: put the file in public/assets/ and set src, e.g. src: 'assets/hero.jpg'

export const nav = [
  ['Collections', 'collections'],
  ['Gallery', 'gallery'],
  ['Designer', 'designer'],
  ['Contact', 'contact'],
]

export const hero = {
  tagline: 'A contemporary Indian fashion house',
  photo: { src: '', alt: '', label: 'Hero photograph to come' },
}

export const intro = {
  heading: 'Heritage ornament, cut for the way we dress now',
  text: 'KAENI brings traditional Indian artistry and modern fashion together, in clothes made to be seen up close.',
}

export const collections = ['one', 'two', 'three'].map((n) => ({
  name: `Collection ${n}`,
  text: 'Name and a line about this collection to come.',
  photo: { src: '', alt: '', label: 'Collection photograph' },
}))

export const story = {
  heading: 'Drawn from circles, borders and bloom',
  text: 'The geometry of Indian ornament is where each KAENI story begins. A new collection is introduced here, with its inspiration, fabrics and craft.',
}

export const gallery = [
  { slot: 'a', src: '', alt: '', label: 'Gallery photograph, full look' },
  { slot: 'b', src: '', alt: '', label: 'Gallery photograph, detail' },
  { slot: 'c', src: '', alt: '', label: 'Gallery photograph, portrait' },
  { slot: 'd', src: '', alt: '', label: 'Gallery photograph, landscape' },
]

export const designer = {
  heading: 'The designer',
  text: 'The designer’s name and story will appear here: where the love of textile began, what KAENI stands for, and how each piece is made.',
  photo: { src: '', alt: '', label: 'Designer portrait to come' },
}

export const editorial = [
  { src: '', alt: '', label: 'Editorial photograph, wide' },
  { src: '', alt: '', label: 'Editorial photograph, tall' },
]

export const contact = 'For appointments and enquiries. Email, phone and studio address to come.'
