import { put } from "../lib/genetics";

/** Grupo de botões de cor: cada opção grava um códon pronto na posição `idx`. */
export default function Opts({ title, items, cur, idx, seq, apply }) {
  return (
    <div>
      <div className="lab mono">{title}</div>
      <div className="opts">
        {items.map(([key, name, color, codon]) => (
          <button key={key} className={"opt" + (cur === key ? " on" : "")} onClick={() => apply(put(seq, idx, codon), `${title}: ${name}`)}>
            <i className="sw" style={{ background: color, margin: 0 }} />{name}
          </button>
        ))}
      </div>
    </div>
  );
}
