import { GENES, DISEASES } from "../data/genetics";

export default function VariantsView({ dna, onLoaded }) {
  const load = (i, codon, name) => { dna.loadCodon(i, codon, name); onLoaded(); };
  return (
    <>
      <h2>Características humanas</h2>
      <p>Carregue uma variante real no simulador.</p>
      {GENES.map(([name, gene, tag, i, codon]) => (
        <section className="card" key={name}>
          <div className="row"><h3 style={{ margin: 0 }}>{name}</h3><span className="chip">{tag}</span></div>
          <p>{gene}</p>
          <div className="mono" style={{ margin: "8px 0" }}>{[...codon].map((b, k) => <span key={k} className={b}>{b} </span>)}</div>
          <button className="btn pri w" onClick={() => load(i, codon, name)}>Carregar no simulador</button>
        </section>
      ))}
      <h2 style={{ marginTop: 24 }}>Doenças genéticas</h2>
      <p>Veja como uma pequena mudança no DNA afeta o corpo.</p>
      {DISEASES.map(([name, gene, text, i, codon]) => (
        <section className="card" key={name}>
          <h3 style={{ margin: 0 }}>{name}</h3>
          <p className="mono" style={{ fontSize: 12 }}>{gene}</p>
          <div className="big2">{text}</div>
          <button className="btn w" onClick={() => load(i, codon, name)}>Ver no simulador</button>
        </section>
      ))}
    </>
  );
}
