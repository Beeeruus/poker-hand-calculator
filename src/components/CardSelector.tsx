import type { Card } from "../types/poker";
import { formatCard } from "../logic/cardFormat";
import { cardFromId, cardToId, getAvailableCards } from "../logic/cardUtils";
import CardView from "./CardView";

type CardSelectorProps = {
  label: string;
  selectedCard: Card | null;
  unavailableCards: Card[];
  onChange: (card: Card | null) => void;
};

function CardSelector({
  label,
  selectedCard,
  unavailableCards,
  onChange,
}: CardSelectorProps) {
  const availableCards = getAvailableCards(unavailableCards);

  const options = selectedCard
    ? [selectedCard, ...availableCards]
    : availableCards;

 return (
  <label
    style={{
      display: "block",
    }}
  >
    <span
      style={{
        display: "block",
        marginBottom: "6px",
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      {label}
    </span>

    <select
      value={selectedCard ? cardToId(selectedCard) : ""}
      onChange={(event) => onChange(cardFromId(event.target.value))}
      style={{
        width: "100%",
        padding: "8px",
        border: "1px solid silver",
        borderRadius: "8px",
        fontSize: "14px",
        marginBottom: "8px",
      }}
    >
      <option value="">Random card</option>

      {options.map((card) => (
        <option key={cardToId(card)} value={cardToId(card)}>
          {formatCard(card)}
        </option>
      ))}
    </select>

    <div
      style={{
        minHeight: "74px",
        display: "flex",
        alignItems: "center",
      }}
    >
      {selectedCard ? (
        <CardView card={selectedCard} />
      ) : (
        <span
          style={{
            color: "slategray",
            fontSize: "13px",
            fontStyle: "italic",
          }}
        >
          Random
        </span>
      )}
    </div>
  </label>
);
}

export default CardSelector;