import type { Card } from "../types/poker";

export function getSuitSymbol(suit: Card["suit"]): string {
  switch (suit) {
    case "hearts":
      return "♥";
    case "diamonds":
      return "♦";
    case "clubs":
      return "♣";
    case "spades":
      return "♠";
  }
}

export function formatCard(card: Card): string {
  return `${card.rank}${getSuitSymbol(card.suit)}`;
}