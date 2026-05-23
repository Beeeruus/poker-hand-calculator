import { MIN_PLAYERS, MAX_PLAYERS, BOARD_CARD_COUNTS } from "../logic/gameConfig";

type GameControlsProps = {
  playerCount: number;
  boardCardCount: number;
  onPlayerCountChange: (newPlayerCount: number) => void;
  onBoardCardCountChange: (newBoardCardCount: number) => void;
  onNewDeal: () => void;
};

function GameControls({
  playerCount,
  boardCardCount,
  onPlayerCountChange,
  onBoardCardCountChange,
  onNewDeal,
}: GameControlsProps) {
  return (
  <div
    style={{
      display: "flex",
      gap: "16px",
      alignItems: "end",
      justifyContent: "center",
      flexWrap: "wrap",
      marginBottom: "24px",
      padding: "16px",
      border: "1px solid lightgray",
      borderRadius: "12px",
      backgroundColor: "whitesmoke",
    }}
  >
    <div>
      <label
        style={{
          display: "block",
          marginBottom: "6px",
          fontWeight: "bold",
        }}
      >
        Players
      </label>

      <input
        type="number"
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        value={playerCount}
        onChange={(event) => onPlayerCountChange(Number(event.target.value))}
        style={{
          width: "80px",
          padding: "8px",
          border: "1px solid silver",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />
    </div>

    <div>
      <label
        style={{
          display: "block",
          marginBottom: "6px",
          fontWeight: "bold",
        }}
      >
        Board
      </label>

      <select
        value={boardCardCount}
        onChange={(event) =>
          onBoardCardCountChange(Number(event.target.value))
        }
        style={{
          padding: "8px",
          border: "1px solid silver",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        <option value={BOARD_CARD_COUNTS.PREFLOP}>Preflop - 0 cards</option>
        <option value={BOARD_CARD_COUNTS.FLOP}>Flop - 3 cards</option>
        <option value={BOARD_CARD_COUNTS.TURN}>Turn - 4 cards</option>
        <option value={BOARD_CARD_COUNTS.RIVER}>River - 5 cards</option>
      </select>
    </div>

    <button
      onClick={onNewDeal}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: "999px",
        background: "linear-gradient(135deg, forestgreen, darkgreen)",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        fontSize: "14px",
        boxShadow: "0 4px 10px rgba(20, 83, 45, 0.3)",
      }}
    >
      Deal new hand
    </button>
  </div>
);
}

export default GameControls;