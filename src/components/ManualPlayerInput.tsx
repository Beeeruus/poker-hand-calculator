import { useState } from "react";
import type { Card } from "../types/poker";
import CardSelector from "./CardSelector";

type ManualPlayerInputProps = {
  playerCards: (Card | null)[][];
  boardCards: (Card | null)[];
  playerCount: number;
  boardCardCount: number;
  onPlayerCardChange: (
    playerIndex: number,
    cardIndex: number,
    card: Card | null
  ) => void;
  onBoardCardChange: (cardIndex: number, card: Card | null) => void;
  onClearManualCards: () => void;
};

function ManualPlayerInput({
  playerCards,
  boardCards,
  playerCount,
  boardCardCount,
  onPlayerCardChange,
  onBoardCardChange,
  onClearManualCards,
}: ManualPlayerInputProps) {
  const [isOpen, setIsOpen] = useState(false);

  const visiblePlayerCards = playerCards.slice(0, playerCount);
  const visibleBoardCards = boardCards.slice(0, boardCardCount);

  function getAllSelectedCardsExcept(
    section: "player" | "board",
    playerIndex: number | null,
    currentCardIndex: number
  ): Card[] {
    const selectedPlayerCards = visiblePlayerCards.flatMap((hand, handIndex) =>
      hand.filter((card, cardIndex): card is Card => {
        return (
          card !== null &&
          !(
            section === "player" &&
            playerIndex === handIndex &&
            cardIndex === currentCardIndex
          )
        );
      })
    );

    const selectedBoardCards = visibleBoardCards.filter(
      (card, cardIndex): card is Card => {
        return (
          card !== null &&
          !(section === "board" && cardIndex === currentCardIndex)
        );
      }
    );

    return [...selectedPlayerCards, ...selectedBoardCards];
  }

  return (
    <section
      style={{
        marginBottom: "24px",
        padding: "16px",
        border: "1px solid lightgray",
        borderRadius: "14px",
        backgroundColor: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: isOpen ? "14px" : 0,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              color: "darkgreen",
            }}
          >
            Manual cards
          </h2>

          <p
            style={{
              margin: "8px 0 0",
              color: "slategray",
            }}
          >
            Select player cards and board cards manually, or leave them random.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setIsOpen((current) => !current)}
            style={{
              padding: "8px 14px",
              border: "1px solid lightsteelblue",
              borderRadius: "999px",
              backgroundColor: "ghostwhite",
              color: "darkslategray",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {isOpen ? "Hide manual cards" : "Show manual cards"}
          </button>

          <button
            onClick={onClearManualCards}
            style={{
              padding: "8px 14px",
              border: "1px solid lightsteelblue",
              borderRadius: "999px",
              backgroundColor: "white",
              color: "darkslategray",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Clear manual cards
          </button>
        </div>
      </div>

      {isOpen && (
        <>
          <h3
            style={{
              marginBottom: "10px",
              color: "darkgreen",
            }}
          >
            Players
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "14px",
              marginBottom: "24px",
            }}
          >
            {visiblePlayerCards.map((hand, playerIndex) => (
              <div
                key={playerIndex}
                style={{
                  padding: "14px",
                  border: "1px solid gainsboro",
                  borderRadius: "12px",
                  backgroundColor: "ghostwhite",
                }}
              >
                <h4
                  style={{
                    marginTop: 0,
                    marginBottom: "12px",
                    color: "darkgreen",
                  }}
                >
                  Player {playerIndex + 1}
                </h4>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px",
                  }}
                >
                  <CardSelector
                    label="Card 1"
                    selectedCard={hand[0]}
                    unavailableCards={getAllSelectedCardsExcept(
                      "player",
                      playerIndex,
                      0
                    )}
                    onChange={(card) =>
                      onPlayerCardChange(playerIndex, 0, card)
                    }
                  />

                  <CardSelector
                    label="Card 2"
                    selectedCard={hand[1]}
                    unavailableCards={getAllSelectedCardsExcept(
                      "player",
                      playerIndex,
                      1
                    )}
                    onChange={(card) =>
                      onPlayerCardChange(playerIndex, 1, card)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <h3
            style={{
              marginBottom: "10px",
              color: "darkgreen",
            }}
          >
            Board
          </h3>

          {boardCardCount === 0 ? (
            <p
              style={{
                margin: 0,
                color: "slategray",
              }}
            >
              No board cards available in preflop.
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
              }}
            >
              {visibleBoardCards.map((card, index) => (
                <CardSelector
                  key={index}
                  label={`Board - Card ${index + 1}`}
                  selectedCard={card}
                  unavailableCards={getAllSelectedCardsExcept(
                    "board",
                    null,
                    index
                  )}
                  onChange={(newCard) => onBoardCardChange(index, newCard)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ManualPlayerInput;