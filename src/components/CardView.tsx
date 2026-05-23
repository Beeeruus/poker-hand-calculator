import type { Card } from "../types/poker";
import { getSuitSymbol } from "../logic/cardFormat";

type CardViewProps = {
  card: Card;
};

function CardView({ card }: CardViewProps) {
  const isRed = card.suit === "hearts" || card.suit === "diamonds";
  const suitSymbol = getSuitSymbol(card.suit);

  return (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "48px",
      height: "66px",
      border: "1px solid lightgray",
      borderRadius: "8px",
      margin: "4px",
      backgroundColor: "white",
      color: isRed ? "crimson" : "black",
      fontWeight: "bold",
      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.12)",
      userSelect: "none",
    }}
  >
    <span
      style={{
        fontSize: "18px",
        lineHeight: "1",
      }}
    >
      {card.rank}
    </span>

    <span
      style={{
        fontSize: "22px",
        lineHeight: "1",
        marginTop: "4px",
      }}
    >
      {suitSymbol}
    </span>
  </span>
);
}

export default CardView;