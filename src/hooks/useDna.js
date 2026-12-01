import { useCallback, useMemo, useRef, useState } from "react";
import { REF, MAX, NM, aa } from "../data/genetics";
import { phen, health, diffs, put } from "../lib/genetics";

const hhmm = () => new Date().toTimeString().slice(0, 5);

/** Estado central do simulador: sequência, seleção, histórico e ações de edição. */
export function useDna() {
  const [seq, setSeq] = useState(REF);
  const [sel, setSel] = useState(3);
  const [hist, setHist] = useState([]);
  const [toast, setToast] = useState("");
  const timer = useRef(null);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 1800);
  }, []);

  const apply = useCallback((next, msg) => {
    setSeq(next);
    setSel((i) => Math.min(i, next.length - 1));
    if (msg) setHist((h) => [{ t: hhmm(), m: msg }, ...h].slice(0, 12));
  }, []);

  const reset = useCallback(() => {
    setSel(3);
    apply(REF, "DNA original restaurado");
    say("DNA original restaurado");
  }, [apply, say]);

  /** Substitui o códon `i` por `triplet` (completa a sequência se estiver curta). */
  const loadCodon = useCallback((i, triplet, name) => {
    apply(put(seq, i, triplet), `Carregado: ${name}`);
    say("Carregado!");
  }, [seq, apply, say]);

  /**
   * Mutações ao acaso (substituições). Poupam o códon de início (ATG) e não criam
   * códon de parada, para o avatar não ficar preso em "sem pigmento".
   * Albinismo continua disponível na aba Variantes.
   */
  const mutate = useCallback((times) => {
    let s = seq;
    const log = [];
    for (let j = 0; j < times && s.length > 3; j++) {
      const i = 3 + Math.floor(Math.random() * (s.length - 3));
      const start = i - (i % 3);
      const options = [..."ATCG"].filter((b) => {
        if (b === s[i]) return false;
        const codon = s.slice(start, i) + b + s.slice(i + 1, start + 3);
        return codon.length < 3 || aa(codon) !== "*";
      });
      if (!options.length) continue;
      const b = options[Math.floor(Math.random() * options.length)];
      log.push(`#${i + 1} ${s[i]}→${b}`);
      s = s.slice(0, i) + b + s.slice(i + 1);
    }
    if (!log.length) return say("Nenhuma mutação possível");
    apply(s, `${times > 1 ? "Radiação" : "Mutação aleatória"}: ${log.join(", ")}`);
  }, [seq, apply, say]);

  const editBase = useCallback((mode, base) => {
    if (mode === "sub") {
      if (seq[sel] === base) return say("Essa já é a base atual");
      return apply(seq.slice(0, sel) + base + seq.slice(sel + 1), `Base #${sel + 1} alterada para ${NM[base]}`);
    }
    if (seq.length >= MAX) return say(`Limite de ${MAX} bases`);
    setSel(sel + 1);
    apply(seq.slice(0, sel + 1) + base + seq.slice(sel + 1), `Base ${base} inserida após #${sel + 1}`);
  }, [seq, sel, apply, say]);

  const removeBase = useCallback(() => {
    if (seq.length <= 3) return say("Mantenha ao menos 3 bases");
    apply(seq.slice(0, sel) + seq.slice(sel + 1), `Base #${sel + 1} removida`);
  }, [seq, sel, apply, say]);

  const setTyped = useCallback((text) => {
    const v = text.toUpperCase().replace(/[^ATCG]/g, "");
    if (v.length < 3) return say("Digite ao menos 3 bases");
    apply(v.slice(0, MAX), "Sequência digitada");
  }, [apply, say]);

  const derived = useMemo(() => ({ p: phen(seq), r: phen(REF), H: health(seq), d: diffs(seq) }), [seq]);

  return { seq, sel, setSel, hist, toast, say, apply, reset, loadCodon, mutate, editBase, removeBase, setTyped, ...derived };
}
