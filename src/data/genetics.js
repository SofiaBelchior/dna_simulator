// Tabelas genéticas e opções da interface (somente dados)
export const REF = "ATGCCTCCTCCTGAG", MAX = 18;
export const CMP = { A: "T", T: "A", C: "G", G: "C" };
export const NM = { A: "Adenina", T: "Timina", C: "Citosina", G: "Guanina" };
export const GN = ["Início da leitura", "Cabelo", "Olhos", "Pele", "Hemoglobina"];
export const AA = { F: "Fenilalanina", L: "Leucina", S: "Serina", Y: "Tirosina", C: "Cisteína", W: "Triptofano", P: "Prolina", H: "Histidina", Q: "Glutamina", R: "Arginina", I: "Isoleucina", M: "Metionina", T: "Treonina", N: "Asparagina", K: "Lisina", V: "Valina", A: "Alanina", D: "Aspartato", E: "Glutamato", G: "Glicina", "*": "Parada (stop)" };
export const TAB = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", IX = { T: 0, C: 1, A: 2, G: 3 };
export const aa = (c) => TAB[16 * IX[c[0]] + 4 * IX[c[1]] + IX[c[2]]];
export const grp = (o) => { const m = {}; for (const k in o) for (const a of o[k]) m[a] = k; return m; };
export const GH = grp({ K: "GAVS", B: "PLTDE", L: "IMFWY", R: "RKH", W: "CNQ" });
export const GE = grp({ C: "PLAGSTV", A: "RKHC", V: "IMFWY", G: "NQ", H: "DE" });
export const GS = grp({ E: "GAV", M: "PLSTD", O: "ENQH", C: "IMFWY", U: "RKC" });

export const HD = { K: ["Preto", "#1c1a1d", "#0e0d0f", "Muita eumelanina, o pigmento escuro."], B: ["Castanho", "#5a3a24", "#3b2415", "Quantidade moderada de eumelanina."], L: ["Loiro", "#e3c070", "#b9964a", "Pouca eumelanina: fios claros."], R: ["Ruivo", "#c2481f", "#8f3015", "Predomina a feomelanina (variantes de MC1R)."], W: ["Grisalho", "#d9d9de", "#a8a8b0", "Quase sem melanina nos fios."], Z: ["Sem pigmento", "#f4f2ee", "#d8d4cc", "Sem a proteína, a célula não faz melanina (albinismo)."] };
export const ED = { C: ["Castanhos", "#4a2b17", 30, "Muita melanina na íris absorve a luz."], H: ["Avelã", "#9a6b2f", 40, "Melanina média, com algum espalhamento de luz."], V: ["Verdes", "#4f9a58", 55, "Melanina baixa e luz espalhada."], G: ["Cinzentos", "#8c99a3", 65, "Pouca melanina e muito espalhamento de luz."], A: ["Azuis", "#4f8fd8", 68, "Pouca melanina; a luz se espalha na íris. Não existe pigmento azul."], Z: ["Muito claros", "#c9aec4", 95, "Sem melanina a íris fica translúcida."] };
export const SD = { E: ["Escura", "#8d5a3b", "#74462c", 90, "Muita melanina: boa proteção contra UV."], M: ["Morena", "#d29a73", "#bd8460", 70, "Melanina média a alta."], O: ["Oliva", "#e2ae86", "#cf966e", 55, "Melanina média."], C: ["Clara", "#f6c9aa", "#e8b08c", 35, "Pouca melanina: queima com mais facilidade."], U: ["Muito clara", "#fbdcc8", "#f0c0a4", 20, "Muito pouca melanina: alto risco de queimadura."], Z: ["Sem pigmento", "#fde6dc", "#f4cdbf", 5, "Sem melanina a pele não se protege do sol."] };

export const HAIR = [["K", "Preto", "#1c1a1d", "GGT"], ["B", "Castanho", "#5a3a24", "CCT"], ["L", "Loiro", "#e3c070", "ATT"], ["R", "Ruivo", "#c2481f", "AGA"], ["W", "Grisalho", "#d9d9de", "CAA"]];
export const EYES = [["C", "Castanhos", "#4a2b17", "CCT"], ["H", "Avelã", "#9a6b2f", "GAA"], ["V", "Verdes", "#4f9a58", "TTT"], ["G", "Cinzentos", "#8c99a3", "CAA"], ["A", "Azuis", "#4f8fd8", "CGT"]];
export const SKIN = [["E", "Escura", "#8d5a3b", "GGT"], ["M", "Morena", "#d29a73", "CCT"], ["O", "Oliva", "#e2ae86", "GAA"], ["C", "Clara", "#f6c9aa", "ATT"], ["U", "Muito clara", "#fbdcc8", "AGA"]];
export const DIS = [["N", "Normal", "#d63a4a", "GAG"], ["S", "Anemia falciforme", "#7a1f2b", "GTG"], ["C", "Hemoglobina C", "#b0505c", "AAG"], ["T", "Beta-talassemia", "#eaa0a8", "TAG"]];

export const GENES = [
  ["Cabelo preto", "MC1R · muita eumelanina", "Comum", 1, "GGT"], ["Cabelo loiro", "KITLG · menos pigmento", "Variante", 1, "ATT"], ["Cabelo ruivo", "MC1R · feomelanina", "Recessivo", 1, "AGA"],
  ["Olhos castanhos", "OCA2 · muita melanina", "Dominante", 2, "CCT"], ["Olhos azuis", "HERC2/OCA2 · pouca melanina", "Recessivo", 2, "CGT"], ["Olhos verdes", "OCA2 · melanina baixa", "Raro", 2, "TTT"],
  ["Pele clara", "SLC24A5 · variante A111T", "Comum na Europa", 3, "ATT"], ["Pele escura", "SLC24A5 · alelo ancestral", "Comum na África", 3, "GGT"],
];
export const DISEASES = [
  ["Anemia falciforme", "HBB · 1 letra trocada (A → T)", "As hemácias viram foice e travam nos vasos.", 4, "GTG"],
  ["Hemoglobina C", "HBB · 1 letra trocada (G → A)", "Hemácias mais frágeis, anemia leve.", 4, "AAG"],
  ["Beta-talassemia", "HBB · código de parada", "Falta hemoglobina no sangue.", 4, "TAG"],
  ["Albinismo", "TYR/OCA2 · gene desligado", "Sem melanina em cabelo, olhos e pele.", 0, "TAA"],
];

