import type { Card } from "../types/poker";
import { createDeck, shuffleDeck, dealCards, dealBoard } from "./deck";
import { CARDS_PER_PLAYER } from "./gameConfig";
import { removeCardsFromDeck } from "./cardUtils";

export type GameState = {
  playerHands: Card[][];
  boardCards: Card[];
  remainingDeck: Card[];
};

export type KnownPlayerHands = (Card | null)[][];
export type KnownBoardCards = (Card | null)[];

export function createGameState(
  playerCount: number,
  boardCardCount: number,
  knownPlayerHands: KnownPlayerHands = [],
  knownBoardCards: KnownBoardCards = []
): GameState {
  const knownPlayerCards = knownPlayerHands
    .flat()
    .filter((card): card is Card => card !== null);

  const fixedBoardCards = knownBoardCards
    .slice(0, boardCardCount)
    .filter((card): card is Card => card !== null);

  const knownCards = [...knownPlayerCards, ...fixedBoardCards];

  const deckWithoutKnownCards = removeCardsFromDeck(createDeck(), knownCards);
  let currentDeck = shuffleDeck(deckWithoutKnownCards);

  const playerHands: Card[][] = [];

  for (let i = 0; i < playerCount; i++) {
    const knownHand = knownPlayerHands[i] ?? [];
    const fixedCards = knownHand.filter((card): card is Card => card !== null);

    const missingCardCount = CARDS_PER_PLAYER - fixedCards.length;
    const dealResult = dealCards(currentDeck, missingCardCount);

    playerHands.push([...fixedCards, ...dealResult.dealtCards]);
    currentDeck = dealResult.remainingDeck;
  }

  const missingBoardCardCount = boardCardCount - fixedBoardCards.length;
  const boardResult = dealBoard(currentDeck, missingBoardCardCount);

  return {
    playerHands,
    boardCards: [...fixedBoardCards, ...boardResult.boardCards],
    remainingDeck: boardResult.remainingDeck,
  };
}