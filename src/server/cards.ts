// Surprise and Treasure cards. Each card gets a small API from the game engine
// so card effects stay declarative and easy to add or change.

import { BOARD } from '../shared/board';
import type { Player } from '../shared/types';

export interface CardApi {
  player: Player;
  /** Receive money from the bank. */
  collect(amount: number): void;
  /** Pay the bank (goes to the vacation pot when that rule is on). */
  pay(amount: number): void;
  /** Pay each other active player. */
  payEachPlayer(amount: number): void;
  /** Collect from each other active player. */
  collectFromEachPlayer(amount: number): void;
  /** Move forward to a tile, collecting the Start bonus if passed, and resolve it. */
  advanceTo(tileId: number): void;
  /** Move by a relative number of steps (negative = backwards, no Start bonus) and resolve. */
  moveBy(steps: number): void;
  /** Advance to the next tile of the given type and resolve it. */
  advanceToNext(type: 'airport' | 'utility'): void;
  goToPrison(): void;
  givePardon(): void;
  /** Pay per house / per hotel owned. */
  repairs(perHouse: number, perHotel: number): void;
}

export interface Card {
  text: string;
  run(api: CardApi): void;
}

/** Tile name for card text, so renaming a tile in board.ts renames it here too. */
const place = (id: number) => BOARD[id].name;

// Cards may chain effects. Put money before movement: moving resolves the new
// tile straight away, which can charge rent or draw another card.

export const SURPRISE: Card[] = [
  { text: 'You sleepwalked all the way to Start. Nobody has questions. Collect $200.', run: (c) => c.advanceTo(0) },
  {
    text: `You told everyone you live at ${place(39)}. Now you have to go there and commit to the bit.`,
    run: (c) => c.advanceTo(39),
  },
  {
    text: `You lost a bet and must run onto the field at ${place(11)} dressed as a hot dog. Collect $200 if you pass Start.`,
    run: (c) => c.advanceTo(11),
  },
  {
    text: `${place(24)} found your overdue library book from 2009. Report there at once. Collect $200 if you pass Start.`,
    run: (c) => c.advanceTo(24),
  },
  {
    text: 'You panic-bought a $30 airport sandwich before you even had a flight. Pay $30, then run to the next airport.',
    run: (c) => {
      c.pay(30);
      c.advanceToNext('airport');
    },
  },
  { text: 'You licked a battery and now you can hear electricity. Follow the hum to the next utility.', run: (c) => c.advanceToNext('utility') },
  { text: 'A goose has claimed this tile. You do not argue with the goose. Go back 3 spaces.', run: (c) => c.moveBy(-3) },
  {
    text: 'You found $75 on the ground! It belonged to the goose. Collect $75 and flee back 1 space.',
    run: (c) => {
      c.collect(75);
      c.moveBy(-1);
    },
  },
  { text: 'You were caught drag racing a shopping cart. You were losing. Go straight to prison.', run: (c) => c.goToPrison() },
  { text: 'A raccoon passed the bar exam and owes you one. Get out of prison free. Keep it until needed.', run: (c) => c.givePardon() },
  { text: 'You invested in a company that only sells left shoes. It went public. Collect $100.', run: (c) => c.collect(100) },
  { text: 'You parked on top of another car. Pay $15. Honestly, a bargain.', run: (c) => c.pay(15) },
  {
    text: 'You let your nephew "fix the plumbing". Pay $25 per house and $100 per hotel.',
    run: (c) => c.repairs(25, 100),
  },
  { text: 'Your app, Uber for Soup, was bought by people who never opened it. Collect $150.', run: (c) => c.collect(150) },
  { text: 'You yelled "drinks are on me!" to win an argument. You also lost the argument. Pay each player $50.', run: (c) => c.payEachPlayer(50) },
  {
    text: 'You started a cult by accident. Collect $40 from every player, then go straight to prison.',
    run: (c) => {
      c.collectFromEachPlayer(40);
      c.goToPrison();
    },
  },
];

export const TREASURE: Card[] = [
  { text: 'The bank confused you with a much richer person. Say nothing. Collect $200.', run: (c) => c.collect(200) },
  { text: 'You googled your symptoms and bought a coffin. Pay $50.', run: (c) => c.pay(50) },
  { text: 'You sold a haunted couch. The ghost was "vintage". Collect $50.', run: (c) => c.collect(50) },
  { text: 'You have embarrassing photos of the warden. Get out of prison free. Keep them until needed.', run: (c) => c.givePardon() },
  { text: 'You listed 14 ferrets as dependents. Go straight to prison. The ferrets walk free.', run: (c) => c.goToPrison() },
  { text: 'You dug up a pirate chest. It was full of gift cards. Collect $100.', run: (c) => c.collect(100) },
  { text: 'Tax refund! After fees, fees on the fees and a fee fee, collect $1.', run: (c) => c.collect(1) },
  {
    text: "It's your birthday! It was also your birthday last week. Nobody checks. Collect $25 from every player.",
    run: (c) => c.collectFromEachPlayer(25),
  },
  { text: 'You slipped on a banana peel you planted yourself. Insurance pays up. Collect $100.', run: (c) => c.collect(100) },
  { text: 'You tried to pet a swan. Pay $100 for the hospital, and $0 to the swan, who wants it known he won.', run: (c) => c.pay(100) },
  { text: 'You paid for an online degree in Advanced Yelling. Pay $50.', run: (c) => c.pay(50) },
  { text: "You were a seat filler at a stranger's wedding and gave the best speech. Collect $75.", run: (c) => c.collect(75) },
  { text: 'Termites have unionized in your walls. Pay $40 per house and $115 per hotel.', run: (c) => c.repairs(40, 115) },
  { text: 'You came second in a chili cook-off with one contestant. Collect $10.', run: (c) => c.collect(10) },
  { text: 'A great-aunt you invented has died and left you $100. Collect it before anyone thinks too hard.', run: (c) => c.collect(100) },
  { text: 'You fell into a storm drain and popped out at Start, damp but rich. Collect $200.', run: (c) => c.advanceTo(0) },
  {
    text: 'You found a jetpack with no instructions. Pay $20 for new eyebrows and blast forward 5 spaces.',
    run: (c) => {
      c.pay(20);
      c.moveBy(5);
    },
  },
  {
    text: 'Your pyramid scheme got confusing. Collect $50 from every player, then pay every player $30.',
    run: (c) => {
      c.collectFromEachPlayer(50);
      c.payEachPlayer(30);
    },
  },
];
