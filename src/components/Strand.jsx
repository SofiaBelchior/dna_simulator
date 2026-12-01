import { CMP, NM, AA, GN, aa } from "../data/genetics";

/** Fita dupla de DNA agrupada em códons. */
export default function Strand({ seq, sel, onSelect }) {
  const groups = [];
  for (let i = 0; i < seq.length; i += 3) {
    const n = i / 3, codon = seq.slice(i, i + 3);
    groups.push(
      <div className="cg" key={i}>
        <small className="mono">Códon {n + 1} · {GN[n] || "extra"}</small>
        <div className="bs">
          {[...codon].map((x, j) => {
            const k = i + j;
            return (
              <div className="col" key={k}>
                <i>#{k + 1}{k === sel ? " ★" : ""}</i>
                <button className={`base ${x}` + (k === sel ? " sel" : "")} onClick={() => onSelect(k)} aria-label={`Base ${k + 1}: ${NM[x]}`}>{x}</button>
                <span className="bond mono">{"AT".includes(x) ? "||" : "|||"}</span>
                <button className={`base ${CMP[x]}`} tabIndex={-1} style={{ opacity: 0.75, cursor: "default" }}>{CMP[x]}</button>
              </div>
            );
          })}
        </div>
        <small className="mono" style={{ color: "var(--mu)" }}>{codon.length === 3 ? `${codon} → ${AA[aa(codon)]}` : "incompleto"}</small>
      </div>
    );
  }
  return <div className="strand">{groups}</div>;
}
