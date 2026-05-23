import type { Card, Suit, Rank } from "../types/poker";
import { CARDS_PER_PLAYER } from "./gameConfig";

const suits: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
const ranks: Rank[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

export function createDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({ suit, rank });
    }
  }

  return deck;
}

export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temp = shuffled[i];
    shuffled[i] = shuffled[randomIndex];
    shuffled[randomIndex] = temp;
  }

  return shuffled;
}

export function dealCards(deck: Card[], count: number): {
  dealtCards: Card[];
  remainingDeck: Card[];
} {
  const dealtCards = deck.slice(0, count);
  const remainingDeck = deck.slice(count);

  return {
    dealtCards,
    remainingDeck,
  };
}

export function dealPlayers(deck: Card[], playerCount: number): {
  playerHands: Card[][];
  remainingDeck: Card[];
} {
  let currentDeck = deck;
  const playerHands: Card[][] = [];

  for (let i = 0; i < playerCount; i++) {
    const result = dealCards(currentDeck, CARDS_PER_PLAYER);

    playerHands.push(result.dealtCards);
    currentDeck = result.remainingDeck;
  }

  return {
    playerHands,
    remainingDeck: currentDeck,
  };
}

export function dealBoard(deck: Card[], boardCardCount: number): {
  boardCards: Card[];
  remainingDeck: Card[];
} {
  const boardCards = deck.slice(0, boardCardCount);
  const remainingDeck = deck.slice(boardCardCount);

  return {
    boardCards,
    remainingDeck,
  };
}