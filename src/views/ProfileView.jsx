import Avatar from "../components/Avatar";

export default function ProfileView({ dna }) {
  const { p, H, d, hist, reset } = dna;
  const uv = Math.max(0, p.s[3] - (p.hk === "R" ? 10 : 0));
  const metrics = [
    ["Proteção contra UV", uv, "var(--mint)"],
    ["Risco de queimadura solar", 100 - uv, "var(--rd)"],
    ["Capacidade de produzir vitamina D", Math.round(100 - uv * 0.7), "var(--am)"],
    ["Sensibilidade à luz", p.e[2], "var(--cy)"],
  ];
  const sheet = [
    [`Cabelo · ${p.h[0]}`, p.h[3]],
    [`Olhos · ${p.e[0]}`, p.e[3]],
    [`Pele · ${p.s[0]}`, p.s[4]],
    [`Saúde · ${H.n}`, H.s],
    ["Gene de pigmentação", p.on ? "Gene ativo: o ATG inicial liga a leitura." : "Sem o ATG inicial a célula não produz a proteína."],
  ];
  return (
    <>
      <section className="card" style={{ textAlign: "center" }}>
        <span className="chip mono">{d.length ? "DNA editado" : "DNA original"}</span>
        <div className="stage" style={{ margin: "12px 0", height: 300, background: `radial-gradient(circle at 50% 55%,${p.h[1]}33,#07110f 70%)` }}><Avatar p={p} /></div>
        <h2>Cobaia Alpha-01</h2>
        <p>Cabelo {p.h[0].toLowerCase()}, olhos {p.e[0].toLowerCase()}, pele {p.s[0].toLowerCase()}.</p>
      </section>
      <h3>Ficha biológica</h3>
      {sheet.map(([title, text]) => <div className="item" key={title}><b>{title}</b><small>{text}</small></div>)}
      <section className="card" style={{ marginTop: 14 }}>
        <h3>Efeitos da pigmentação</h3>
        {metrics.map(([label, v, color]) => (
          <div key={label}>
            <div className="row"><span>{label}</span><b className="mono">{v}%</b></div>
            <div className="bar"><i style={{ width: v + "%", background: color }} /></div>
          </div>
        ))}
        <p style={{ fontSize: 12 }}>Valores didáticos e aproximados, não são diagnóstico.</p>
      </section>
      <section className="card">
        <h3>Histórico de mutações</h3>
        {hist.length === 0 && <p>Nenhuma mutação nesta sessão.</p>}
        {hist.map((x, i) => <div className="item" key={i}><span className="mono" style={{ color: "var(--mu)" }}>{x.t}</span> {x.m}</div>)}
      </section>
      <button className="btn w dng" onClick={reset}>Resetar para o avatar original</button>
    </>
  );
}
