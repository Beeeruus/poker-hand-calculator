import type { Card } from "../types/poker";
import type { SimulationResult } from "../logic/simulation";
import { formatCard } from "../logic/cardFormat";
import PercentageBar from "./PercentageBar";

type PlayerStatsProps = {
  currentHandText: string;
  simulationResult?: SimulationResult;
  outsCount: number | null;
  outsCards: Card[];
};

function PlayerStats({
  currentHandText,
  simulationResult,
  outsCount,
  outsCards,
}: PlayerStatsProps) {
  const visibleOuts = outsCards.slice(0, 8);
  const hiddenOutsCount = Math.max(0, outsCards.length - visibleOuts.length);

  if (simulationResult === undefined) {
    return (
      <div>
        <p
          style={{
            margin: "0 0 8px",
          }}
        >
          Current hand: {currentHandText}
        </p>

        <p>No simulation result</p>
      </div>
    );
  }

  return (
    <div>
      <p
        style={{
          margin: "0 0 12px",
          fontWeight: "bold",
        }}
      >
        Current hand: {currentHandText}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              color: "slategray",
            }}
          >
            Win
          </p>

          <p
            style={{
              margin: "4px 0 0",
              fontWeight: "bold",
            }}
          >
            {simulationResult.winPercentage.toFixed(2)}%
          </p>
        </div>

        <div>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              color: "slategray",
            }}
          >
            Tie
          </p>

          <p
            style={{
              margin: "4px 0 0",
              fontWeight: "bold",
            }}
          >
            {simulationResult.tiePercentage.toFixed(2)}%
          </p>
        </div>

        <div>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              color: "slategray",
            }}
          >
            Equity
          </p>

          <p
            style={{
              margin: "4px 0 0",
              fontWeight: "bold",
              color: "forestgreen",
            }}
          >
            {simulationResult.equityPercentage.toFixed(2)}%
          </p>
        </div>
      </div>

      <PercentageBar percentage={simulationResult.equityPercentage} />

      <div
        style={{
          marginTop: "12px",
          paddingTop: "10px",
          borderTop: "1px solid gainsboro",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            fontSize: "14px",
            color: "darkslategray",
          }}
        >
          Outs:{" "}
          <strong>{outsCount === null ? "Not available" : outsCount}</strong>
        </p>

        {outsCount !== null && outsCards.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
            }}
          >
            {visibleOuts.map((card) => (
              <span
                key={`${card.rank}-${card.suit}`}
                style={{
                  padding: "3px 7px",
                  borderRadius: "999px",
                  backgroundColor: "honeydew",
                  color: "forestgreen",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {formatCard(card)}
              </span>
            ))}

            {hiddenOutsCount > 0 && (
              <span
                style={{
                  padding: "3px 7px",
                  borderRadius: "999px",
                  backgroundColor: "whitesmoke",
                  color: "dimgray",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                +{hiddenOutsCount} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PlayerStats;