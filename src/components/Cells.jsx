export default function Cells({ id }) {
  const pos = [[24, 24], [64, 24], [104, 24], [144, 24], [180, 24], [44, 58], [84, 58], [124, 58], [164, 58]];
  return (
    <svg viewBox="0 0 200 80" style={{ width: "100%", maxHeight: 90 }} role="img" aria-label={id === "S" ? "Hemácias em forma de foice" : "Hemácias"}>
      {pos.map(([x, y], i) => id === "S"
        ? <path key={i} d="M-15 0Q0 -20 15 0Q0 -7 -15 0Z" transform={`translate(${x} ${y}) rotate(${i * 40})`} fill="#d63a4a" />
        : <g key={i}><circle cx={x} cy={y} r={id === "T" ? 9 : 14} fill={id === "T" ? "#eaa0a8" : "#d63a4a"} />{id !== "T" && <circle cx={x} cy={y} r="6" fill="#b52a3a" />}</g>)}
    </svg>
  );
}
