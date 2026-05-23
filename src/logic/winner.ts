import type { Card } from "../types/poker";
import {
  compareEvaluations,
  evaluateBestHand,
  type HandEvaluation,
} from "./handEvaluator";

export type CurrentLeaderResult = {
  leaderIndexes: number[];
  evaluation: HandEvaluation;
};

export function getCurrentLeaders(
  playerHands: Card[][],
  boardCards: Card[]
): CurrentLeaderResult | null {
  if (boardCards.length < 3) {
    return null;
  }

  let bestEvaluation: HandEvaluation | null = null;
  let leaderIndexes: number[] = [];

  for (let i = 0; i < playerHands.length; i++) {
    const combinedCards = [...playerHands[i], ...boardCards];

    if (combinedCards.length < 5) {
      continue;
    }

    const evaluation = evaluateBestHand(combinedCards);

    if (bestEvaluation === null) {
      bestEvaluation = evaluation;
      leaderIndexes = [i];
      continue;
    }

    const comparison = compareEvaluations(evaluation, bestEvaluation);

    if (comparison > 0) {
      bestEvaluation = evaluation;
      leaderIndexes = [i];
    } else if (comparison === 0) {
      leaderIndexes.push(i);
    }
  }

  if (bestEvaluation === null) {
    return null;
  }

  return {
    leaderIndexes,
    evaluation: bestEvaluation,
  };
}