import type { Card, Rank, Suit } from "../types/poker";
import { createDeck } from "./deck";

const validSuits: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
const validRanks: Rank[] = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "A",
];

export function cardToId(card: Card): string {
  return `${card.rank}|${card.suit}`;
}

export function cardFromId(cardId: string): Card | null {
  const [rank, suit] = cardId.split("|") as [Rank, Suit];

  if (!validRanks.includes(rank)) {
    return null;
  }

  if (!validSuits.includes(suit)) {
    return null;
  }

  return {
    rank,
    suit,
  };
}

export function areSameCards(first: Card, second: Card): boolean {
  return first.rank === second.rank && first.suit === second.suit;
}

export function removeCardsFromDeck(deck: Card[], cardsToRemove: Card[]): Card[] {
  return deck.filter(
    (deckCard) =>
      !cardsToRemove.some((cardToRemove) =>
        areSameCards(deckCard, cardToRemove)
      )
  );
}

export function getAvailableCards(unavailableCards: Card[]): Card[] {
  const deck = createDeck();

  return removeCardsFromDeck(deck, unavailableCards);
}