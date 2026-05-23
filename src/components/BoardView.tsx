import type { Card } from "../types/poker";
import CardView from "./CardView";

type BoardViewProps = {
  boardCards: Card[];
};

function BoardView({ boardCards }: BoardViewProps) {
  return (
    <div
      style={{
        marginTop: "24px",
        marginBottom: "24px",
        padding: "28px 20px",
        borderRadius: "28px",
        background:
          "radial-gradient(circle at center, seagreen 0%, forestgreen 55%, darkgreen 100%)",
        border: "6px solid saddlebrown",
        boxShadow: "inset 0 0 24px rgba(0, 0, 0, 0.35)",
        textAlign: "center",
        color: "white",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "18px",
          letterSpacing: "1px",
        }}
      >
        Board
      </h2>

      {boardCards.length === 0 ? (
        <p
          style={{
            margin: 0,
            color: "honeydew",
          }}
        >
          No board cards yet
        </p>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {boardCards.map((card, index) => (
            <CardView key={index} card={card} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BoardView;