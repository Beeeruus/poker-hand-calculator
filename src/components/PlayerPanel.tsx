import type { Card } from "../types/poker";
import type { SimulationResult } from "../logic/simulation";
import PlayerHand from "./PlayerHand";
import PlayerStats from "./PlayerStats";

type PlayerPanelProps = {
  playerNumber: number;
  hand: Card[];
  isLeader: boolean;
  currentHandText: string;
  simulationResult?: SimulationResult;
  outsCount: number | null;
  outsCards: Card[];
};

function PlayerPanel({
  playerNumber,
  hand,
  isLeader,
  currentHandText,
  simulationResult,
  outsCount,
  outsCards,
}: PlayerPanelProps) {
  return (
    <div
      style={{
        padding: "16px",
        border: isLeader ? "2px solid gold" : "1px solid lightgray",
        borderRadius: "14px",
        backgroundColor: isLeader ? "lightyellow" : "white",
        boxShadow: isLeader
          ? "0 4px 12px rgba(250, 204, 21, 0.25)"
          : "0 2px 8px rgba(0, 0, 0, 0.06)",
      }}
    >
      <PlayerHand
        playerNumber={playerNumber}
        hand={hand}
        isLeader={isLeader}
      />

      <div
        style={{
          marginTop: "10px",
          paddingTop: "10px",
          borderTop: "1px solid whitesmoke",
        }}
      >
        <PlayerStats
          currentHandText={currentHandText}
          simulationResult={simulationResult}
          outsCount={outsCount}
          outsCards={outsCards}
        />
      </div>
    </div>
  );
}

export default PlayerPanel;