import { REF, AA, GN, aa } from "../data/genetics";
import { cods, cls, health } from "../lib/genetics";

export default function CompareView({ dna }) {
  const { seq, p, r, H, d, reset } = dna;
  const n = Math.max(REF.length, seq.length);
  const rc = cods(REF), ec = cods(seq), changes = [];
  for (let i = 0; i < Math.max(rc.length, ec.length); i++) if (rc[i] !== ec[i]) changes.push([rc[i] || "—", ec[i] || "—", i + 1]);
  const row = (a) => [...Array(n)].map((_, i) => <b key={i} className={`mono ${a[i] || ""} ${REF[i] !== seq[i] ? "ch" : ""}`}>{a[i] || "·"}</b>);
  const pct = ((d.length / REF.length) * 100).toFixed(1);
  const body = [["Cabelo", r.h, p.h], ["Olhos", r.e, p.e], ["Pele", r.s, p.s]];
  const R = health(REF);
  const name = (c) => (c === "—" ? "—" : AA[aa(c)]);

  return (
    <>
      <section className="card"><span className="chip mono">Análise comparativa ativa</span><h2 style={{ marginTop: 10 }}>Comparador Genômico</h2><p>Veja o que mudou entre o DNA original e o editado.</p></section>
      <section className="card">
        <div className="item"><small>Genoma original (travado)</small><span className="mono" style={{ color: "var(--cy)" }}>{REF}</span></div>
        <div className="item"><small>Genoma editado</small><span className="mono" style={{ color: "var(--mint)" }}>{seq}</span></div>
      </section>
      <div className="stat">
        <div className="card"><small>Divergência</small><div className="big">{pct}%</div><div className="bar"><i style={{ width: Math.min(100, pct) + "%", background: "var(--cy)" }} /></div></div>
        <div className="card"><small>Mutações pontuais</small><div className="big" style={{ color: "var(--pk)" }}>{d.length}</div></div>
      </div>
      <section className="card">
        <h3>O que mudou no corpo</h3>
        {body.map(([label, a, b]) => (
          <div className="item" key={label}>
            <small>{label}{a[0] === b[0] ? " (sem mudança)" : ""}</small>
            <i className="sw" style={{ background: a[1] }} />{a[0]} → <i className="sw" style={{ background: b[1] }} /><b>{b[0]}</b>
          </div>
        ))}
        <div className="item"><small>Saúde{R.n === H.n ? " (sem mudança)" : ""}</small>{R.n} → <b>{H.n}</b></div>
      </section>
      <section className="card">
        <h3>Visualizador diff</h3>
        <small className="mono">REF</small><div className="diff">{row(REF)}</div>
        <small className="mono">EDIT</small><div className="diff">{row(seq)}</div>
        {d.length === 0 && <p>Nenhuma diferença. O DNA está igual ao original.</p>}
        {d.map((i) => (
          <div className="item mono" style={{ fontSize: 12 }} key={i}>
            Pos #{i + 1}: {REF[i] && seq[i] ? `${REF[i]} → ${seq[i]} (${cls(REF[i], seq[i])})` : REF[i] ? `base removida (${REF[i]})` : `base inserida (${seq[i]})`}
          </div>
        ))}
      </section>
      <section className="card">
        <h3>Tradução de aminoácidos</h3>
        {changes.length === 0 && <p>Todos os códons produzem os mesmos aminoácidos.</p>}
        {changes.map(([a, b, i]) => (
          <div className="item" key={i}>
            <b className="mono">{a} → {b}</b> <span className="chip" style={{ float: "right" }}>{GN[i - 1] || "Códon " + i}</span>
            <br />{name(a)} → {name(b)}
          </div>
        ))}
      </section>
      <button className="btn pri w" style={{ marginBottom: 10 }} onClick={() => window.print()}>Exportar relatório</button>
      <button className="btn w dng" onClick={reset}>Reverter alterações para o original</button>
    </>
  );
}
