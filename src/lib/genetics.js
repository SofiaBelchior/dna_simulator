// Funções puras: leitura de códons, fenótipo, saúde e comparação
import { REF, aa, GH, GE, GS, HD, ED, SD } from "../data/genetics";

export const cods = (s) => { const o = []; for (let i = 0; i + 3 <= s.length; i += 3) o.push(s.slice(i, i + 3)); return o; };
export const put = (seq, i, t) => { const s = seq.length < 15 ? seq + REF.slice(seq.length) : seq; return s.slice(0, i * 3) + t + s.slice(i * 3 + 3); };
export function phen(s) {
  const c = cods(s), on = c[0] === "ATG";
  const pk = (i, G) => { if (!on) return "Z"; const a = aa(c[i] || REF.slice(3 * i, 3 * i + 3)); return a === "*" ? "Z" : G[a]; };
  const hk = pk(1, GH), ek = pk(2, GE), sk = pk(3, GS);
  return { on, hk, ek, sk, h: HD[hk], e: ED[ek], s: SD[sk] };
}
export function health(s) {
  const x = cods(s)[4] || "GAG", a = aa(x);
  const t = {
    E: ["N", "Hemoglobina normal", "Hemácias redondas e flexíveis passam fácil pelos vasos.", "Nada mudou: o sangue leva oxigênio normalmente."],
    V: ["S", "Anemia falciforme", "A hemoglobina fica pegajosa e as hemácias viram foice.", "Uma única letra trocada (A → T) faz a hemácia entortar e travar nos vasos, causando dor e anemia."],
    K: ["C", "Hemoglobina C", "A hemoglobina muda, e as hemácias duram menos.", "Uma letra trocada (G → A) causa uma anemia leve."],
    "*": ["T", "Beta-talassemia", "A proteína é cortada no meio e falta hemoglobina.", "Um código de parada interrompe a proteína, e o corpo faz menos hemoglobina."],
  }[a] || ["R", "Variante rara", "O aminoácido mudou e o efeito depende de qual entrou.", "Houve uma troca de aminoácido, mas ela não é uma doença conhecida aqui."];
  return { x, a, id: t[0], n: t[1], d: t[2], s: t[3] };
}
export const diffs = (seq) => { const n = Math.max(REF.length, seq.length), o = []; for (let i = 0; i < n; i++) if (REF[i] !== seq[i]) o.push(i); return o; };
export const cls = (a, b) => ("AG".includes(a) === "AG".includes(b) ? "Transição" : "Transversão");
