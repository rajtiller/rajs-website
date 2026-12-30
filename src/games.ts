// Every game on the site. To add one: put its files in public/games/<id>/ (or give its web address), add it here,
// and draw it a cover in Cover.tsx.
export type Shelf = 'party' | 'two' | 'puzzle'

export interface Game {
  id: string
  name: string
  about: string
  who: string
  shelf: Shelf
  link: string // "/games/…" is on this site; anything else is another site
  computerOnly?: boolean
  color: string
}

export const SHELVES: { id: Shelf; title: string }[] = [
  { id: 'party', title: 'Party games' },
  { id: 'two', title: 'One or two players' },
  { id: 'puzzle', title: 'Puzzles' },
]

export const GAMES: Game[] = [
  {
    id: 'balderdash',
    name: 'Beyond Balderdash',
    about: 'Make up a convincing answer. Find the real one. Fool your friends.',
    who: '3 or more, each on a phone',
    shelf: 'party',
    link: 'https://beyondbalderdash-v2.netlify.app',
    color: '#5b4bc4',
  },
  {
    id: 'line-drawing',
    name: 'Line Drawing Lukas Game',
    about: 'Draw your secret word using only the lines you are given.',
    who: 'A group, each on a phone',
    shelf: 'party',
    link: 'https://line-drawing-pictionary.netlify.app',
    color: '#1f7a6b',
  },
  {
    id: 'monikers',
    name: 'Monikers',
    about: 'Describe it, say one word, then act it out. Same cards every round.',
    who: '2 to 4 teams, one phone or many',
    shelf: 'party',
    link: '/games/monikers/',
    color: '#b8741a',
  },
  {
    id: 'three-rings',
    name: 'Three Rings',
    about: 'Work out the secret rule of each ring. One judge knows them all.',
    who: '3 to 6, with printed cards',
    shelf: 'party',
    link: '/games/three-rings/',
    color: '#c23f6d',
  },
  {
    id: 'triangle',
    name: 'Triangle Game',
    about: 'Take turns coloring edges. First to finish a triangle in their color wins.',
    who: '2 players, one screen',
    shelf: 'two',
    link: '/games/triangle/',
    color: '#c43a2b',
  },
  {
    id: 'ten-hats',
    name: 'Ten Hats Riddle',
    about: 'Ten people, ten numbered hats. Make sure one person guesses right.',
    who: '1 player',
    shelf: 'puzzle',
    link: 'https://ten-hats-riddle.netlify.app/',
    color: '#2467a8',
  },
  {
    id: 'borders',
    name: 'Borders Puzzle',
    about: 'Place the numbers 1 to 9 so every circle adds up.',
    who: '1 player',
    shelf: 'puzzle',
    link: '/games/borders/',
    computerOnly: true,
    color: '#3f7d3a',
  },
]

export const COMING = ['Letter Rip', 'Last Ball', 'Arrow Bluff', 'Square of Squares']

export const addressOf = (game: Game) => new URL(game.link, window.location.origin).href
