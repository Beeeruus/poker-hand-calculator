type GameSummaryProps = {
  stageName: string;
  playerCount: number;
  currentLeaderText: string;
};

function GameSummary({
  stageName,
  playerCount,
  currentLeaderText,
}: GameSummaryProps) {
  return (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "12px",
      marginTop: "16px",
      marginBottom: "24px",
    }}
  >
    <div
      style={{
        padding: "14px",
        border: "1px solid lightgray",
        borderRadius: "12px",
        backgroundColor: "white",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "dimgray",
          fontSize: "13px",
        }}
      >
        Current stage
      </p>

      <p
        style={{
          margin: "6px 0 0",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {stageName}
      </p>
    </div>

    <div
      style={{
        padding: "14px",
        border: "1px solid lightgray",
        borderRadius: "12px",
        backgroundColor: "white",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "dimgray",
          fontSize: "13px",
        }}
      >
        Players
      </p>

      <p
        style={{
          margin: "6px 0 0",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {playerCount}
      </p>
    </div>

    <div
      style={{
        padding: "14px",
        border: "1px solid lightgray",
        borderRadius: "12px",
        backgroundColor: "white",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "dimgray",
          fontSize: "13px",
        }}
      >
        Current leader
      </p>

      <p
        style={{
          margin: "6px 0 0",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {currentLeaderText}
      </p>
    </div>
  </div>
);
}

export default GameSummary;