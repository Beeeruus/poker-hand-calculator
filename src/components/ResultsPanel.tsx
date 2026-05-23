import type { SimulationResult } from "../logic/simulation";
import PercentageBar from "./PercentageBar";

type ResultsPanelProps = {
  results: SimulationResult[];
  iterations: number;
};

function ResultsPanel({ results, iterations }: ResultsPanelProps) {
  return (
    <section
      style={{
        marginTop: "28px",
        padding: "22px",
        border: "1px solid lightgray",
        borderRadius: "18px",
        backgroundColor: "white",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.07)",
      }}
    >
      <div
        style={{
          marginBottom: "18px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "darkgreen",
          }}
        >
          Win probabilities
        </h2>

        <p
          style={{
            margin: "6px 0 0",
            color: "slategray",
          }}
        >
          Monte Carlo simulations: {iterations}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gap: "14px",
        }}
      >
        {results.map((result) => (
          <div
            key={result.playerIndex}
            style={{
              padding: "14px",
              border: "1px solid gainsboro",
              borderRadius: "14px",
              backgroundColor: "ghostwhite",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "12px",
              }}
            >
              <strong
                style={{
                  color: "black",
                }}
              >
                Player {result.playerIndex + 1}
              </strong>

              <strong
                style={{
                  color: "forestgreen",
                }}
              >
                Equity: {result.equityPercentage.toFixed(2)}%
              </strong>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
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
                  {result.winPercentage.toFixed(2)}%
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
                  {result.tiePercentage.toFixed(2)}%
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
                  {result.equityPercentage.toFixed(2)}%
                </p>
              </div>
            </div>

            <PercentageBar percentage={result.equityPercentage} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ResultsPanel;