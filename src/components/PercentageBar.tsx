type PercentageBarProps = {
  percentage: number;
};

function PercentageBar({ percentage }: PercentageBarProps) {
  const safePercentage = Math.max(0, Math.min(100, percentage));

  return (
    <div
      style={{
        width: "100%",
        height: "18px",
        backgroundColor: "gainsboro",
        borderRadius: "999px",
        overflow: "hidden",
        marginTop: "8px",
        position: "relative",
      }}
    >
      <div
        style={{
          width: `${safePercentage}%`,
          height: "100%",
          background: "linear-gradient(90deg, limegreen, darkgreen)",
          borderRadius: "999px",
          transition: "width 0.3s ease",
        }}
      />

      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "11px",
          fontWeight: "bold",
          color: safePercentage > 45 ? "white" : "black",
        }}
      >
        {safePercentage.toFixed(2)}%
      </span>
    </div>
  );
}

export default PercentageBar;