import type { Card } from "../types/poker";
import CardView from "./CardView";

type PlayerHandProps = {
  playerNumber: number;
  hand: Card[];
  isLeader?: boolean;
};

function PlayerHand({ playerNumber, hand, isLeader = false }: PlayerHandProps) {
  return (
    <div>
      <p
        style={{
          margin: "0 0 10px",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        {isLeader ? "⭐ " : ""}
        Player {playerNumber}
      </p>

      <div>
        {hand.map((card, index) => (
          <CardView key={index} card={card} />
        ))}
      </div>
    </div>
  );
}

export default PlayerHand;