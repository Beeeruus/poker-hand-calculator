import type { Card } from "../types/poker";
import { compareEvaluations, evaluateBestHand } from "./handEvaluator";

export type OutsResult = {
  outs: Card[];
  outsCount: number;
};

export function calculateHeadsUpWinningOuts(
  playerIndex: number,
  playerHands: Card[][],
  boardCards: Card[],
  remainingDeck: Card[]
): OutsResult | null {
  if (playerHands.length !== 2) {
    return null;
  }

  if (boardCards.length < 3) {
    return null;
  }

  if (boardCards.length >= 5) {
    return null;
  }

  const opponentIndex = playerIndex === 0 ? 1 : 0;

  const currentPlayerEvaluation = evaluateBestHand([
    ...playerHands[playerIndex],
    ...boardCards,
  ]);

  const currentOpponentEvaluation = evaluateBestHand([
    ...playerHands[opponentIndex],
    ...boardCards,
  ]);

  const currentComparison = compareEvaluations(
    currentPlayerEvaluation,
    currentOpponentEvaluation
  );

  if (currentComparison >= 0) {
    return null;
  }

  const outs: Card[] = [];

  for (const possibleNextCard of remainingDeck) {
    const futureBoardCards = [...boardCards, possibleNextCard];

    const futurePlayerEvaluation = evaluateBestHand([
      ...playerHands[playerIndex],
      ...futureBoardCards,
    ]);

    const futureOpponentEvaluation = evaluateBestHand([
      ...playerHands[opponentIndex],
      ...futureBoardCards,
    ]);

    const futureComparison = compareEvaluations(
      futurePlayerEvaluation,
      futureOpponentEvaluation
    );

    if (futureComparison > 0) {
      outs.push(possibleNextCard);
    }
  }

  return {
    outs,
    outsCount: outs.length,
  };
}