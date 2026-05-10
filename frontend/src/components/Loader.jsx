const Loader = () => (
  <div
    className="grid"
    style={{
      gridTemplateColumns: "repeat(3, 20px)",
      gap: "8px",
    }}
  >
    {Array.from({ length: 9 }).map((_, i) => (
      <div
        key={i}
        className="rounded animate-[pulse_1.4s_ease-in-out_infinite]"
        style={{
          width: 20,
          height: 20,
          background: "#7F77DD",
          animationDelay: `${[0.0, 0.28, 0.56, 0.28, 0.56, 0.84, 0.56, 0.84, 1.12][i]}s`,
        }}
      />
    ))}
  </div>
);
