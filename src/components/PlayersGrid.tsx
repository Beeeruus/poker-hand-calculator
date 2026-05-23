import type { Card } from "../types/poker";
import type { SimulationResult } from "../logic/simulation";
import PlayerPanel from "./PlayerPanel";

type PlayersGridProps = {
  playerHands: Card[][];
  simulationResults: SimulationResult[];
  getPlayerEvaluationText: (hand: Card[]) => string;
  getPlayerOutsCount: (playerIndex: number) => number | null;
  getPlayerOutsCards: (playerIndex: number) => Card[];
  isPlayerLeader: (playerIndex: number) => boolean;
};

function PlayersGrid({
  playerHands,
  simulationResults,
  getPlayerEvaluationText,
  getPlayerOutsCount,
  getPlayerOutsCards,
  isPlayerLeader,
}: PlayersGridProps) {
  return (
    <section
      style={{
        marginTop: "24px",
        marginBottom: "24px",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "16px",
          color: "darkgreen",
        }}
      >
        Players
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "18px",
          alignItems: "stretch",
        }}
      >
        {playerHands.map((hand, index) => (
          <PlayerPanel
            key={index}
            playerNumber={index + 1}
            hand={hand}
            isLeader={isPlayerLeader(index)}
            currentHandText={getPlayerEvaluationText(hand)}
            simulationResult={simulationResults[index]}
            outsCount={getPlayerOutsCount(index)}
            outsCards={getPlayerOutsCards(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default PlayersGrid;