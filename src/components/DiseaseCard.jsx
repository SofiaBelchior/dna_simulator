import { DIS, AA } from "../data/genetics";
import Opts from "./Opts";
import Cells from "./Cells";

/** Seção de saúde (hemoglobina) explicada em 3 passos: DNA, proteína, célula. */
export default function DiseaseCard({ dna }) {
  const { H, seq, apply } = dna;
  return (
    <section className="card">
      <div className="row"><h3>Saúde · hemoglobina</h3><span className="chip" style={{ color: H.id === "N" ? "var(--mint)" : "var(--rd)" }}>{H.n}</span></div>
      <p>A hemoglobina é a proteína do sangue que leva oxigênio. Escolha uma versão do gene:</p>
      <Opts title="Versão do gene" items={DIS} cur={H.id} idx={4} seq={seq} apply={apply} />
      <Cells id={H.id} />
      <div className="steps mono">
        <div><b>1. DNA</b>{H.x}</div>
        <div><b>2. Proteína</b>{AA[H.a]}</div>
        <div><b>3. Célula</b>{H.d}</div>
      </div>
      <div className="big2">{H.s}</div>
    </section>
  );
}
