import type { Card, Rank } from "../types/poker";

export type HandCategory =
  | "High Card"
  | "One Pair"
  | "Two Pair"
  | "Three of a Kind"
  | "Straight"
  | "Flush"
  | "Full House"
  | "Four of a Kind"
  | "Straight Flush";

export type HandEvaluation = {
  category: HandCategory;
  strength: number;
  tiebreakers: number[];
};

const rankValues: Record<Rank, number> = {
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "10": 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

const categoryStrength: Record<HandCategory, number> = {
  "High Card": 1,
  "One Pair": 2,
  "Two Pair": 3,
  "Three of a Kind": 4,
  Straight: 5,
  Flush: 6,
  "Full House": 7,
  "Four of a Kind": 8,
  "Straight Flush": 9,
};

function getSortedRankValues(cards: Card[]): number[] {
  return cards
    .map((card) => rankValues[card.rank])
    .sort((a, b) => b - a);
}

function getRankCountMap(cards: Card[]): Map<number, number> {
  const counts = new Map<number, number>();

  for (const card of cards) {
    const value = rankValues[card.rank];
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  return counts;
}

function isFlush(cards: Card[]): boolean {
  const firstSuit = cards[0].suit;

  return cards.every((card) => card.suit === firstSuit);
}

function getStraightHighCard(cards: Card[]): number | null {
  const values = cards
    .map((card) => rankValues[card.rank])
    .sort((a, b) => a - b);

  const uniqueValues = Array.from(new Set(values));

  if (uniqueValues.length !== 5) {
    return null;
  }

  const normalStraight = uniqueValues.every((value, index) => {
    if (index === 0) {
      return true;
    }

    return value === uniqueValues[index - 1] + 1;
  });

  if (normalStraight) {
    return uniqueValues[4];
  }

  const lowAceStraight =
    uniqueValues[0] === 2 &&
    uniqueValues[1] === 3 &&
    uniqueValues[2] === 4 &&
    uniqueValues[3] === 5 &&
    uniqueValues[4] === 14;

  if (lowAceStraight) {
    return 5;
  }

  return null;
}

function getTiebreakers(cards: Card[], category: HandCategory): number[] {
  const rankCountMap = getRankCountMap(cards);
  const entries = Array.from(rankCountMap.entries());

  const sortedValues = getSortedRankValues(cards);

  if (category === "Straight" || category === "Straight Flush") {
    const straightHighCard = getStraightHighCard(cards);

    if (straightHighCard === null) {
      return [];
    }

    return [straightHighCard];
  }

  if (category === "Flush" || category === "High Card") {
    return sortedValues;
  }

  if (category === "Four of a Kind") {
    const fourValue = entries.find(([, count]) => count === 4)?.[0];
    const kicker = entries.find(([, count]) => count === 1)?.[0];

    return [fourValue ?? 0, kicker ?? 0];
  }

  if (category === "Full House") {
    const threeValue = entries.find(([, count]) => count === 3)?.[0];
    const pairValue = entries.find(([, count]) => count === 2)?.[0];

    return [threeValue ?? 0, pairValue ?? 0];
  }

  if (category === "Three of a Kind") {
    const threeValue = entries.find(([, count]) => count === 3)?.[0];

    const kickers = entries
      .filter(([, count]) => count === 1)
      .map(([value]) => value)
      .sort((a, b) => b - a);

    return [threeValue ?? 0, ...kickers];
  }

  if (category === "Two Pair") {
    const pairs = entries
      .filter(([, count]) => count === 2)
      .map(([value]) => value)
      .sort((a, b) => b - a);

    const kicker = entries.find(([, count]) => count === 1)?.[0];

    return [...pairs, kicker ?? 0];
  }

  if (category === "One Pair") {
    const pairValue = entries.find(([, count]) => count === 2)?.[0];

    const kickers = entries
      .filter(([, count]) => count === 1)
      .map(([value]) => value)
      .sort((a, b) => b - a);

    return [pairValue ?? 0, ...kickers];
  }

  return sortedValues;
}

function getHandCategory(cards: Card[]): HandCategory {
  const flush = isFlush(cards);
  const straightHighCard = getStraightHighCard(cards);

  const rankCountMap = getRankCountMap(cards);
  const counts = Array.from(rankCountMap.values()).sort((a, b) => b - a);

  if (straightHighCard !== null && flush) {
    return "Straight Flush";
  }

  if (counts[0] === 4) {
    return "Four of a Kind";
  }

  if (counts[0] === 3 && counts[1] === 2) {
    return "Full House";
  }

  if (flush) {
    return "Flush";
  }

  if (straightHighCard !== null) {
    return "Straight";
  }

  if (counts[0] === 3) {
    return "Three of a Kind";
  }

  if (counts[0] === 2 && counts[1] === 2) {
    return "Two Pair";
  }

  if (counts[0] === 2) {
    return "One Pair";
  }

  return "High Card";
}

export function compareEvaluations(
  first: HandEvaluation,
  second: HandEvaluation
): number {
  if (first.strength > second.strength) {
    return 1;
  }

  if (first.strength < second.strength) {
    return -1;
  }

  const maxLength = Math.max(first.tiebreakers.length, second.tiebreakers.length);

  for (let i = 0; i < maxLength; i++) {
    const firstValue = first.tiebreakers[i] ?? 0;
    const secondValue = second.tiebreakers[i] ?? 0;

    if (firstValue > secondValue) {
      return 1;
    }

    if (firstValue < secondValue) {
      return -1;
    }
  }

  return 0;
}

export function evaluateFiveCardHand(cards: Card[]): HandEvaluation {
  if (cards.length !== 5) {
    throw new Error("evaluateFiveCardHand requires exactly 5 cards.");
  }

  const category = getHandCategory(cards);

  return {
    category,
    strength: categoryStrength[category],
    tiebreakers: getTiebreakers(cards, category),
  };
}

function getFiveCardCombinations(cards: Card[]): Card[][] {
  const combinations: Card[][] = [];

  for (let a = 0; a < cards.length - 4; a++) {
    for (let b = a + 1; b < cards.length - 3; b++) {
      for (let c = b + 1; c < cards.length - 2; c++) {
        for (let d = c + 1; d < cards.length - 1; d++) {
          for (let e = d + 1; e < cards.length; e++) {
            combinations.push([
              cards[a],
              cards[b],
              cards[c],
              cards[d],
              cards[e],
            ]);
          }
        }
      }
    }
  }

  return combinations;
}

export function evaluateBestHand(cards: Card[]): HandEvaluation {
  if (cards.length < 5) {
    throw new Error("evaluateBestHand requires at least 5 cards.");
  }

  if (cards.length > 7) {
    throw new Error("evaluateBestHand supports maximum 7 cards.");
  }

  const combinations = getFiveCardCombinations(cards);

  let bestEvaluation = evaluateFiveCardHand(combinations[0]);

  for (const combination of combinations) {
    const evaluation = evaluateFiveCardHand(combination);

    if (compareEvaluations(evaluation, bestEvaluation) > 0) {
      bestEvaluation = evaluation;
    }
  }

  return bestEvaluation;
}