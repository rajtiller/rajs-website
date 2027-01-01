// Every game on the site. To add one: put its files in public/games/<id>/ (or give its web address), add it here,
// and draw it a cover in Cover.tsx.
export type Shelf = 'party' | 'small'

export interface Game {
  id: string
  name: string
  about: string
  who: string
  shelf: Shelf
  link: string // "/games/…" is on this site; anything else is another site
  color: string
}

export const SHELVES: { id: Shelf; title: string }[] = [
  { id: 'party', title: 'Party games' },
  { id: 'small', title: 'For one or two' },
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
    id: 'letter-rip',
    name: 'Letter Rip',
    about: 'Name something in the category before your time runs out. Every first letter works only once.',
    who: '2 to 10, each on a phone',
    shelf: 'party',
    link: 'https://letter-rip-game.netlify.app',
    color: '#1d4a4f',
  },
  {
    id: 'last-ball',
    name: 'Last Ball',
    about: 'Secretly spread 10 balls over 10 baskets. One basket drops each round. Be the last with balls left.',
    who: '2 to 6, each on a phone',
    shelf: 'party',
    link: 'https://last-ball.fly.dev',
    color: '#a3402a',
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
    id: 'arrow-bluff',
    name: 'Arrow Bluff',
    about: 'Pass a card and say what it is, true or not. Get caught bluffing and you lose a life.',
    who: '3 to 8, each on a phone, or against bots',
    shelf: 'party',
    link: 'https://arrow-bluff.fly.dev',
    color: '#1b2350',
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
    id: 'pocket-turn',
    name: 'Pocket Turn',
    about: 'Words, numbers and rules for talking games like Contact. Made for waiting in line.',
    who: '2 or more, one phone',
    shelf: 'party',
    link: '/games/pocket-turn/',
    color: '#0f6f8c',
  },
  {
    id: 'shoutlist',
    name: 'Shoutlist',
    about: 'Shout out the ten answers on the card before time runs out. The other team judges on a phone.',
    who: '2 to 4 teams, each on a phone',
    shelf: 'party',
    link: 'https://raj-shoutlist.netlify.app',
    color: '#4a2a7a',
  },
  {
    id: 'triangle',
    name: 'Triangle Game',
    about: 'Take turns coloring edges. First to finish a triangle in their color wins.',
    who: '2 players, one screen',
    shelf: 'small',
    link: '/games/triangle/',
    color: '#c43a2b',
  },
  {
    id: 'ten-hats',
    name: 'Ten Hats Riddle',
    about: 'Ten people, ten numbered hats. Make sure one person guesses right.',
    who: '1 player',
    shelf: 'small',
    link: 'https://ten-hats-riddle.netlify.app/',
    color: '#2467a8',
  },
  {
    id: 'borders',
    name: 'Borders Puzzle',
    about: 'Place the numbers 1 to 9 so every circle adds up.',
    who: '1 player',
    shelf: 'small',
    link: '/games/borders/',
    color: '#3f7d3a',
  },
  {
    id: 'squares',
    name: 'Square of Squares',
    about: 'Fit 36 square pieces into one big square, with no gaps.',
    who: '1 player',
    shelf: 'small',
    link: '/games/square-of-squares/',
    color: '#6b3fa0',
  },
  {
    id: 'blackjack',
    name: 'Blackjack Lab',
    about: 'Write a small Python function that plays blackjack. See how close it gets to perfect.',
    who: '1 player, best on a computer',
    shelf: 'small',
    link: '/games/blackjack/',
    color: '#1d5c3a',
  },
  {
    id: 'distance',
    name: 'Distance',
    about: 'Keep moving, earn money, buy speed. The further you go, the faster it grows.',
    who: '1 player, a few minutes a day',
    shelf: 'small',
    link: '/games/distance/',
    color: '#34408f',
  },
  {
    id: 'chocolate',
    name: 'Infinite Chocolate',
    about: 'Cut a chocolate bar, rearrange it, and end up with extra. Can you spot the trick?',
    who: '1 player, a few minutes a day',
    shelf: 'small',
    link: '/games/chocolate/',
    color: '#6b3a22',
  },
  {
    id: 'math-drill',
    name: 'Flint',
    about: 'Fast mental math against the clock. It finds your weak spots and drills them.',
    who: '1 player',
    shelf: 'small',
    link: '/games/math-drill/',
    color: '#b04a12',
  },
  {
    id: 'shortcuts',
    name: 'Keycraft',
    about: 'Learn Mac and Windows keyboard shortcuts by using them in real situations.',
    who: '1 player, on a computer',
    shelf: 'small',
    link: '/games/shortcuts/',
    color: '#1d5b4c',
  },
]

export const COMING: string[] = []

export const addressOf = (game: Game) => new URL(game.link, window.location.origin).href
