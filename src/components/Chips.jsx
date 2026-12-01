/** Resumo do fenótipo: cabelo, olhos e pele. */
export default function Chips({ q }) {
  const rows = [["Cabelo", q.h[0], q.h[1]], ["Olhos", q.e[0], q.e[1]], ["Pele", q.s[0], q.s[1]]];
  return (
    <div className="traits">
      {rows.map(([label, name, color]) => (
        <div key={label}><b>{label}</b><i className="sw" style={{ background: color }} />{name}</div>
      ))}
    </div>
  );
}
