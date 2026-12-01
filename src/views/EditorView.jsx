import { useEffect, useState } from "react";
import { HAIR, EYES, SKIN, NM, CMP, MAX } from "../data/genetics";
import { cods } from "../lib/genetics";
import Avatar from "../components/Avatar";
import Chips from "../components/Chips";
import Opts from "../components/Opts";
import Strand from "../components/Strand";
import DiseaseCard from "../components/DiseaseCard";

export default function EditorView({ dna }) {
  const { seq, sel, setSel, p, d, apply, reset, mutate, editBase, removeBase, setTyped } = dna;
  const [mode, setMode] = useState("sub");
  const [pick, setPick] = useState("A");
  const [txt, setTxt] = useState(seq);
  useEffect(() => setTxt(seq), [seq]);

  return (
    <>
      <section className="card">
        <span className="chip mono">Simulador educativo ativo</span>
        <h2 style={{ marginTop: 10 }}>Laboratório de Edição Genômica</h2>
        <p>Escolha cores ou troque as letras do DNA e veja o avatar mudar. Todas as variações são reais.</p>
        <button className="btn w" onClick={reset}>↺ Restaurar DNA humano base</button>
      </section>

      <section className="card">
        <div className="row">
          <div><small className="mono" style={{ color: "var(--cy)" }}>Fenótipo previsto</small><h2>Homo sapiens</h2></div>
          <div className="mono" style={{ textAlign: "right", color: p.on ? "var(--mint)" : "var(--am)" }}>
            <small>Gene</small><br /><b>{p.on ? "ATIVO" : "SILENCIADO"}</b><br /><small>{d.length} mutação(ões)</small>
          </div>
        </div>
        <div className="stage" style={{ marginTop: 12, background: `radial-gradient(circle at 50% 55%,${p.h[1]}33,#07110f 70%)` }}><Avatar p={p} /></div>
        <Chips q={p} />
      </section>

      <section className="card">
        <h3>Escolha as características</h3>
        <p>Toque numa cor e o DNA muda sozinho.</p>
        <Opts title="Cabelo" items={HAIR} cur={p.hk} idx={1} seq={seq} apply={apply} />
        <Opts title="Olhos" items={EYES} cur={p.ek} idx={2} seq={seq} apply={apply} />
        <Opts title="Pele" items={SKIN} cur={p.sk} idx={3} seq={seq} apply={apply} />
      </section>

      <DiseaseCard dna={dna} />

      <section className="card">
        <div className="row"><h3>Fita dupla de DNA</h3><span className="chip">Códons: {cods(seq).length}</span></div>
        <p>Modo manual: toque numa letra para escolher. Cada grupo de 3 letras é um códon.</p>
        <Strand seq={seq} sel={sel} onSelect={setSel} />
        <div className="item"><b>Base #{sel + 1}: {NM[seq[sel]]} ({seq[sel]})</b></div>
      </section>

      <section className="card">
        <h3>Injetor de bases nitrogenadas</h3>
        <p>O que fazer na posição #{sel + 1}:</p>
        <div className="seg">
          <button className={mode === "sub" ? "on" : ""} onClick={() => setMode("sub")}>Substituir</button>
          <button className={mode === "ins" ? "on" : ""} onClick={() => setMode("ins")}>Inserir depois</button>
        </div>
        <div className="grid2">
          {"ATCG".split("").map((b) => (
            <button key={b} className={"inj" + (pick === b ? " on" : "")} onClick={() => setPick(b)}>
              <b className={b + " mono"} style={{ fontSize: 20 }}>[{b}]</b> {NM[b]}<small>Pareia com {NM[CMP[b]]}</small>
            </button>
          ))}
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn pri" style={{ flex: 1 }} onClick={() => editBase(mode, pick)}>{mode === "sub" ? "Substituir por" : "Inserir"} {pick}</button>
          <button className="btn dng" onClick={removeBase}>Remover base</button>
        </div>
        {seq.length % 3 !== 0 && <p className="mono" style={{ fontSize: 12 }}>⚠ Mudança de quadro (frameshift): os códons seguintes se deslocam.</p>}
      </section>

      <section className="card">
        <h3>Outras maneiras de mudar o DNA</h3>
        <div className="grid2">
          <button className="btn" onClick={() => mutate(1)}>Mutação aleatória</button>
          <button className="btn" onClick={() => mutate(3)}>Radiação (3 mutações)</button>
        </div>
        <p>Ou digite uma sequência (A, T, C, G):</p>
        <div className="row" style={{ flexWrap: "nowrap" }}>
          <input className="sq mono" value={txt} maxLength={MAX} onChange={(e) => setTxt(e.target.value)} aria-label="Sequência de DNA" />
          <button className="btn pri" onClick={() => setTyped(txt)}>Aplicar</button>
        </div>
      </section>
    </>
  );
}
