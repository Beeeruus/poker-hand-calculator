import { useMemo, useState } from "react";
import { createGameState } from "./logic/game";
import type { KnownBoardCards, KnownPlayerHands } from "./logic/game";
import BoardView from "./components/BoardView";
import GameControls from "./components/GameControls";
import ResultsPanel from "./components/ResultsPanel";
import GameSummary from "./components/GameSummary";
import PlayersGrid from "./components/PlayersGrid";
import ManualPlayerInput from "./components/ManualPlayerInput";
import { MIN_PLAYERS, MAX_PLAYERS, BOARD_CARD_COUNTS } from "./logic/gameConfig";
import { getGameStageName } from "./logic/gameStage";
import { evaluateBestHand } from "./logic/handEvaluator";
import { getCurrentLeaders } from "./logic/winner";
import { runMonteCarloSimulation } from "./logic/simulation";
import { calculateHeadsUpWinningOuts } from "./logic/outs";
import type { Card } from "./types/poker";

const initialSelectedPlayerCards: KnownPlayerHands = [
  [null, null],
  [null, null],
  [null, null],
  [null, null],
  [null, null],
  [null, null],
  [null, null],
  [null, null],
];

const initialSelectedBoardCards: KnownBoardCards = [
  null,
  null,
  null,
  null,
  null,
];

function App() {
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [boardCardCount, setBoardCardCount] = useState<number>(
    BOARD_CARD_COUNTS.FLOP
  );

  const [selectedPlayerCards, setSelectedPlayerCards] =
    useState<KnownPlayerHands>(initialSelectedPlayerCards);

  const [selectedBoardCards, setSelectedBoardCards] =
    useState<KnownBoardCards>(initialSelectedBoardCards);

  const [dealNumber, setDealNumber] = useState<number>(0);

  const simulationIterations = 1000;

  const knownPlayerHands = selectedPlayerCards.slice(0, playerCount);

  const gameState = useMemo(() => {
    return createGameState(
      playerCount,
      boardCardCount,
      knownPlayerHands,
      selectedBoardCards
    );
  }, [
    playerCount,
    boardCardCount,
    selectedPlayerCards,
    selectedBoardCards,
    dealNumber,
  ]);

  const playerHands = gameState.playerHands;
  const boardCards = gameState.boardCards;
  const remainingDeck = gameState.remainingDeck;
  const gameStageName = getGameStageName(boardCardCount);
  const currentLeader = getCurrentLeaders(playerHands, boardCards);

  const simulationResults = useMemo(() => {
    return runMonteCarloSimulation(
      playerHands,
      boardCards,
      remainingDeck,
      simulationIterations
    );
  }, [playerHands, boardCards, remainingDeck]);

  function clampPlayerCount(value: number): number {
    if (value < MIN_PLAYERS) {
      return MIN_PLAYERS;
    }

    if (value > MAX_PLAYERS) {
      return MAX_PLAYERS;
    }

    return value;
  }

  function handlePlayerCountChange(newPlayerCount: number) {
    const validPlayerCount = clampPlayerCount(newPlayerCount);

    setPlayerCount(validPlayerCount);
  }

  function handleBoardCardCountChange(newBoardCardCount: number) {
    setBoardCardCount(newBoardCardCount);
  }

  function handleNewDeal() {
    setDealNumber((currentDealNumber) => currentDealNumber + 1);
  }

  function handlePlayerCardChange(
    playerIndex: number,
    cardIndex: number,
    card: Card | null
  ) {
    setSelectedPlayerCards((currentCards) => {
      const updatedCards = currentCards.map((hand) => [...hand]);
      updatedCards[playerIndex][cardIndex] = card;

      return updatedCards;
    });
  }

  function handleBoardCardChange(cardIndex: number, card: Card | null) {
    setSelectedBoardCards((currentCards) => {
      const updatedCards = [...currentCards];
      updatedCards[cardIndex] = card;

      return updatedCards;
    });
  }

  function handleClearManualCards() {
    setSelectedPlayerCards(initialSelectedPlayerCards.map((hand) => [...hand]));
    setSelectedBoardCards([...initialSelectedBoardCards]);
    setDealNumber((currentDealNumber) => currentDealNumber + 1);
  }

  function getPlayerEvaluationText(hand: Card[]) {
    const combinedCards = [...hand, ...boardCards];

    if (combinedCards.length < 5) {
      return "Not enough cards to evaluate yet";
    }

    const evaluation = evaluateBestHand(combinedCards);

    return evaluation.category;
  }

  function getPlayerOutsCount(playerIndex: number): number | null {
    const outsResult = calculateHeadsUpWinningOuts(
      playerIndex,
      playerHands,
      boardCards,
      remainingDeck
    );

    if (outsResult === null) {
      return null;
    }

    return outsResult.outsCount;
  }

  function getPlayerOutsCards(playerIndex: number): Card[] {
    const outsResult = calculateHeadsUpWinningOuts(
      playerIndex,
      playerHands,
      boardCards,
      remainingDeck
    );

    if (outsResult === null) {
      return [];
    }

    return outsResult.outs;
  }

  function getCurrentLeaderText(): string {
    if (currentLeader === null) {
      return "No leader yet";
    }

    const leaderNames = currentLeader.leaderIndexes
      .map((index) => `Player ${index + 1}`)
      .join(", ");

    return `${leaderNames} - ${currentLeader.evaluation.category}`;
  }

  function isPlayerLeader(playerIndex: number): boolean {
    if (currentLeader === null) {
      return false;
    }

    return currentLeader.leaderIndexes.includes(playerIndex);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #052e16 0%, #14532d 50%, #064e3b 100%)",
        padding: "32px 16px",
      }}
    >
      <main
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "28px 22px",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f8fafc",
          borderRadius: "24px",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginTop: 0,
            marginBottom: "8px",
            color: "#052e16",
          }}
        >
          Poker Hand Calculator
        </h1>

        <p
          style={{
            textAlign: "center",
            marginTop: 0,
            marginBottom: "24px",
            color: "#475569",
          }}
        >
          Texas Hold&apos;em odds calculator with Monte Carlo simulation
        </p>

        <GameControls
          playerCount={playerCount}
          boardCardCount={boardCardCount}
          onPlayerCountChange={handlePlayerCountChange}
          onBoardCardCountChange={handleBoardCardCountChange}
          onNewDeal={handleNewDeal}
        />

        <ManualPlayerInput
          playerCards={selectedPlayerCards}
          boardCards={selectedBoardCards}
          playerCount={playerCount}
          boardCardCount={boardCardCount}
          onPlayerCardChange={handlePlayerCardChange}
          onBoardCardChange={handleBoardCardChange}
          onClearManualCards={handleClearManualCards}
        />

        <GameSummary
          stageName={gameStageName}
          playerCount={playerHands.length}
          currentLeaderText={getCurrentLeaderText()}
        />

        <BoardView boardCards={boardCards} />

        <PlayersGrid
          playerHands={playerHands}
          simulationResults={simulationResults}
          getPlayerEvaluationText={getPlayerEvaluationText}
          getPlayerOutsCount={getPlayerOutsCount}
          getPlayerOutsCards={getPlayerOutsCards}
          isPlayerLeader={isPlayerLeader}
        />

        <ResultsPanel
          results={simulationResults}
          iterations={simulationIterations}
        />
      </main>
    </div>
  );
}

export default App;