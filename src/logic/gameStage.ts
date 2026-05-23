import { BOARD_CARD_COUNTS } from "./gameConfig";

export function getGameStageName(boardCardCount: number): string {
  switch (boardCardCount) {
    case BOARD_CARD_COUNTS.PREFLOP:
      return "Preflop";
    case BOARD_CARD_COUNTS.FLOP:
      return "Flop";
    case BOARD_CARD_COUNTS.TURN:
      return "Turn";
    case BOARD_CARD_COUNTS.RIVER:
      return "River";
    default:
      return "Unknown stage";
  }
}