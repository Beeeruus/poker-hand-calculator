import type { Card } from "../types/poker";
import { shuffleDeck } from "./deck";
import { compareEvaluations, evaluateBestHand } from "./handEvaluator";

export type SimulationResult = {
  playerIndex: number;
  wins: number;
  ties: number;
  equity: number;
  winPercentage: number;
  tiePercentage: number;
  equityPercentage: number;
};

function getWinnerIndexes(playerHands: Card[][], boardCards: Card[]): number[] {
  let bestPlayerIndexes: number[] = [0];
  let bestEvaluation = evaluateBestHand([...playerHands[0], ...boardCards]);

  for (let i = 1; i < playerHands.length; i++) {
    const evaluation = evaluateBestHand([...playerHands[i], ...boardCards]);
    const comparison = compareEvaluations(evaluation, bestEvaluation);

    if (comparison > 0) {
      bestEvaluation = evaluation;
      bestPlayerIndexes = [i];
    } else if (comparison === 0) {
      bestPlayerIndexes.push(i);
    }
  }

  return bestPlayerIndexes;
}

export function runMonteCarloSimulation(
  playerHands: Card[][],
  currentBoardCards: Card[],
  remainingDeck: Card[],
  iterations: number
): SimulationResult[] {
  const wins = Array(playerHands.length).fill(0);
  const ties = Array(playerHands.length).fill(0);
  const equity = Array(playerHands.length).fill(0);

  const missingBoardCardsCount = 5 - currentBoardCards.length;

  for (let i = 0; i < iterations; i++) {
    const shuffledRemainingDeck = shuffleDeck(remainingDeck);

    const simulatedBoardCards = [
      ...currentBoardCards,
      ...shuffledRemainingDeck.slice(0, missingBoardCardsCount),
    ];

    const winnerIndexes = getWinnerIndexes(playerHands, simulatedBoardCards);

    if (winnerIndexes.length === 1) {
      const winnerIndex = winnerIndexes[0];

      wins[winnerIndex]++;
      equity[winnerIndex] += 1;
    } else {
      const splitValue = 1 / winnerIndexes.length;

      for (const winnerIndex of winnerIndexes) {
        ties[winnerIndex]++;
        equity[winnerIndex] += splitValue;
      }
    }
  }

  return playerHands.map((_, index) => ({
    playerIndex: index,
    wins: wins[index],
    ties: ties[index],
    equity: equity[index],
    winPercentage: (wins[index] / iterations) * 100,
    tiePercentage: (ties[index] / iterations) * 100,
    equityPercentage: (equity[index] / iterations) * 100,
  }));
}