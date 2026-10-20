
"use strict";

const BASES = ["A", "T", "C", "G"];
const COMPLEMENT = { A: "T", T: "A", C: "G", G: "C" };

const ORGANISMS = [
  { id: "humano", name: "Humano", group: "Mamífero", description: "Perfil humano ilustrativo, com cabelo, olhos e tom de pele simulados.", sequence: "ATGCCGTATGCA", kind: "human" },
  { id: "macaco", name: "Macaco", group: "Mamífero", description: "Primata ilustrativo com pelagem, orelhas aparentes e focinho.", sequence: "GCGTACCGATGC", kind: "monkey" },
  { id: "borboleta", name: "Borboleta", group: "Inseto", description: "Inseto ilustrativo com asas, antenas e padrões coloridos.", sequence: "TTGCAAGGCTAC", kind: "butterfly" },
  { id: "gato", name: "Gato", group: "Mamífero", description: "Felino ilustrativo com orelhas triangulares, bigodes e cauda.", sequence: "AACCGGTATGCT", kind: "cat" },
  { id: "cachorro", name: "Cachorro", group: "Mamífero", description: "Canídeo ilustrativo com focinho e orelhas flexíveis.", sequence: "GATTACACCGTA", kind: "dog" },
  { id: "passaro", name: "Pássaro", group: "Ave", description: "Ave ilustrativa com bico, asas e penas.", sequence: "CGTATGCAAGTC", kind: "bird" },
  { id: "sapo", name: "Sapo", group: "Anfíbio", description: "Anfíbio ilustrativo com olhos destacados e corpo arredondado.", sequence: "TGCAGATCCGTA", kind: "frog" },
  { id: "peixe", name: "Peixe", group: "Peixe", description: "Peixe ilustrativo com nadadeiras, cauda e escamas.", sequence: "CATGGTACCTGA", kind: "fish" }
];

const state = {
  organism: ORGANISMS[0],
  sequence: ORGANISMS[0].sequence,
  reference: ORGANISMS[0].sequence,
  selectedPosition: 0,
  mutationCount: 0
};

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function hashSequence(sequence) {
  return Array.from(sequence).reduce(
    (total, base, index) => total + (BASES.indexOf(base) + 1) * (index + 3), 0
  );
}

function baseCounts(sequence) {
  const counts = { A: 0, T: 0, C: 0, G: 0 };
  for (const base of sequence) counts[base]++;
  return counts;
}

function traitsFor(sequence, organism = state.organism) {
  const counts = baseCounts(sequence);
  const hash = hashSequence(sequence);
  const hairColors = ["#392d35", "#67443a", "#a66f49", "#d8ad72", "#8a7b75"];
  const eyeColors = ["#5b8c75", "#7a573e", "#638aa8", "#8b7653", "#59627c"];
  const skinColors = ["#f3c9a9", "#dca47e", "#b97e5c", "#8e5b43", "#f0d2b6"];
  const bodyColors = ["#8d79df", "#65b8a0", "#e6a15c", "#d982ac", "#7398d2"];

  const hair = hairColors[(counts.A + counts.G + hash) % hairColors.length];
  const eyes = eyeColors[(counts.C + hash) % eyeColors.length];
  const skin = skinColors[(counts.T + counts.C + hash) % skinColors.length];
  const body = bodyColors[(counts.G + counts.T + hash) % bodyColors.length];

  const hairNames = {
    "#392d35": "Castanho-escuro", "#67443a": "Castanho",
    "#a66f49": "Caramelo", "#d8ad72": "Loiro", "#8a7b75": "Acinzentado"
  };
  const eyeNames = {
    "#5b8c75": "Verde", "#7a573e": "Castanho", "#638aa8": "Azul",
    "#8b7653": "Mel", "#59627c": "Cinza-azulado"
  };
  const skinNames = {
    "#f3c9a9": "Clara", "#dca47e": "Média-clara", "#b97e5c": "Média",
    "#8e5b43": "Escura", "#f0d2b6": "Clara rosada"
  };

  return {
    hair, eyes, skin, body,
    hairName: hairNames[hair], eyeName: eyeNames[eyes], skinName: skinNames[skin],
    patternIndex: hash % 4,
    shapeIndex: (counts.A + counts.C + hash) % 3,
    accessoryIndex: (counts.T + counts.G + hash) % 4,
    hairLengthIndex: (counts.A + counts.T + hash) % 3,
    eyebrowIndex: (counts.C + counts.G + hash) % 3,
    faceShapeIndex: (counts.A + counts.C + hash) % 3,
    shirtPatternIndex: (counts.T + counts.G + hash) % 3,
    counts, organism
  };
}

function svgStart(organism = state.organism) {
  return `<svg viewBox="0 0 240 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(organism.name)} ilustrado">`;
}

function humanAvatar(traits) {
  const hairShape = [
    "M65 104 Q52 45 120 39 Q189 42 175 110 L164 85 Q143 68 122 69 Q91 69 74 88 Z",
    "M66 104 Q49 49 117 37 Q188 39 175 109 L164 83 Q145 61 122 63 Q91 65 74 87 Z",
    "M66 104 Q53 42 120 38 Q187 41 175 109 L162 86 Q145 70 121 68 Q92 68 75 89 Z"
  ][traits.shapeIndex];

  const fringe = traits.patternIndex === 0
    ? `<path d="M70 85 Q92 48 122 68 Q145 50 169 84 L160 98 Q143 75 125 83 Q102 68 79 99 Z" fill="${traits.hair}"/>`
    : "";

  const freckles = traits.patternIndex === 1
    ? '<g fill="#b87564"><circle cx="91" cy="119" r="2"/><circle cx="99" cy="122" r="2"/><circle cx="149" cy="119" r="2"/><circle cx="141" cy="122" r="2"/></g>'
    : "";

  const glasses = traits.accessoryIndex === 0
    ? '<g fill="none" stroke="#51445b" stroke-width="3"><rect x="76" y="104" width="35" height="23" rx="8"/><rect x="129" y="104" width="35" height="23" rx="8"/><path d="M111 113 L129 113 M76 111 L66 106 M164 111 L174 106"/></g>'
    : "";

  const longHair = traits.hairLengthIndex === 2
    ? `<path d="M72 91 Q57 145 76 205 L94 211 L91 142Z M168 91 Q183 145 164 205 L146 211 L149 142Z" fill="${traits.hair}"/>`
    : "";

  const eyebrows = [
    `<path d="M92 103 Q101 98 110 103 M130 103 Q139 98 148 103" stroke="${traits.hair}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<path d="M92 101 L110 105 M130 105 L148 101" stroke="${traits.hair}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    `<path d="M92 105 Q101 100 110 105 M130 105 Q139 100 148 105" stroke="${traits.hair}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  ][traits.eyebrowIndex];

  const shirtPattern = [
    "",
    '<path d="M80 246 L160 246 M84 260 L156 260" stroke="#ffffff" stroke-width="3" opacity=".6"/>',
    '<circle cx="104" cy="247" r="4" fill="#ffffff" opacity=".7"/><circle cx="136" cy="247" r="4" fill="#ffffff" opacity=".7"/>'
  ][traits.shirtPatternIndex];

  const faceShape = [
    "M75 108 Q71 76 91 66 Q120 51 149 66 Q170 78 165 111 L158 147 Q147 176 120 180 Q93 175 82 147Z",
    "M75 108 Q71 76 91 66 Q120 51 149 66 Q170 78 165 111 L158 145 Q147 173 120 175 Q93 173 82 145Z",
    "M75 108 Q71 76 91 66 Q120 51 149 66 Q170 78 165 111 L154 151 Q143 180 120 184 Q97 180 86 151Z"
  ][traits.faceShapeIndex];

  return `
    ${svgStart()}
    <ellipse cx="120" cy="272" rx="68" ry="10" fill="#ded9f4"/>
    <path d="M64 290 L70 223 Q75 190 99 186 L141 186 Q165 191 170 223 L176 290Z" fill="${traits.body}"/>
    ${longHair}
    <path d="M96 187 L120 216 L144 187 L135 177 L105 177Z" fill="#fff" opacity=".92"/>
    <path d="M109 162 L109 190 Q120 203 131 190 L131 162Z" fill="${traits.skin}"/>
    <path d="${faceShape}" fill="${traits.skin}"/>
    <ellipse cx="77" cy="122" rx="10" ry="16" fill="${traits.skin}"/>
    <ellipse cx="163" cy="122" rx="10" ry="16" fill="${traits.skin}"/>
    <path d="${hairShape}" fill="${traits.hair}"/>
    ${fringe}
    ${eyebrows}
    <ellipse cx="102" cy="117" rx="6" ry="7" fill="#fff"/>
    <ellipse cx="138" cy="117" rx="6" ry="7" fill="#fff"/>
    <circle cx="103" cy="118" r="4" fill="${traits.eyes}"/>
    <circle cx="137" cy="118" r="4" fill="${traits.eyes}"/>
    <circle cx="104" cy="117" r="1.5" fill="#fff"/>
    <circle cx="138" cy="117" r="1.5" fill="#fff"/>
    <path d="M120 119 L115 137 Q120 142 126 137" stroke="#bd896f" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M107 151 Q120 160 134 150" stroke="#9f5966" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${freckles}
    ${glasses}
    <path d="M79 220 L91 205 L105 224 L120 216 L135 224 L150 205 L162 220" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
    ${shirtPattern}
    <path d="M90 290 L96 250 M150 290 L144 250" stroke="#fff" stroke-width="2" opacity=".35"/>
    </svg>`;
}

function monkeyAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="65" ry="10" fill="#ded9f4"/>
    <path d="M68 290 L72 218 Q80 189 104 187 L136 187 Q160 190 168 218 L172 290Z" fill="${t.hair}"/>
    <path d="M102 178 L102 202 L120 220 L138 202 L138 178Z" fill="#e4b29b"/>
    <ellipse cx="120" cy="119" rx="61" ry="69" fill="${t.hair}"/>
    <ellipse cx="64" cy="126" rx="20" ry="26" fill="#ae795a"/><ellipse cx="64" cy="126" rx="11" ry="16" fill="#e8b8a2"/>
    <ellipse cx="176" cy="126" rx="20" ry="26" fill="#ae795a"/><ellipse cx="176" cy="126" rx="11" ry="16" fill="#e8b8a2"/>
    <ellipse cx="120" cy="126" rx="42" ry="50" fill="#e7b69e"/>
    <ellipse cx="103" cy="111" rx="7" ry="9" fill="#fff"/><ellipse cx="137" cy="111" rx="7" ry="9" fill="#fff"/>
    <circle cx="104" cy="112" r="4" fill="${t.eyes}"/><circle cx="136" cy="112" r="4" fill="${t.eyes}"/>
    <ellipse cx="120" cy="135" rx="18" ry="13" fill="#d69b83"/><ellipse cx="120" cy="130" rx="8" ry="5" fill="#49333b"/>
    <path d="M108 151 Q120 160 132 151" fill="none" stroke="#75464a" stroke-width="3" stroke-linecap="round"/>
    <path d="M79 220 Q120 241 161 220" fill="none" stroke="${t.body}" stroke-width="7"/>
    </svg>`;
}

function butterflyAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="270" rx="61" ry="9" fill="#ded9f4"/>
    <path d="M117 135 C84 53 21 40 24 104 C25 137 65 153 108 163Z" fill="${t.body}" stroke="#5e528d" stroke-width="2"/>
    <path d="M123 135 C156 53 219 40 216 104 C215 137 175 153 132 163Z" fill="${t.body}" stroke="#5e528d" stroke-width="2"/>
    <path d="M111 157 C54 139 42 185 72 206 C92 220 111 189 118 172Z" fill="${t.hair}" stroke="#5e528d" stroke-width="2"/>
    <path d="M129 157 C186 139 198 185 168 206 C148 220 129 189 122 172Z" fill="${t.hair}" stroke="#5e528d" stroke-width="2"/>
    <g fill="#f8e9ff"><circle cx="65" cy="92" r="12"/><circle cx="175" cy="92" r="12"/><circle cx="87" cy="177" r="7"/><circle cx="153" cy="177" r="7"/></g>
    <ellipse cx="120" cy="155" rx="11" ry="52" fill="#51435e"/><circle cx="120" cy="96" r="13" fill="#51435e"/>
    <path d="M115 86 Q91 59 99 51 M125 86 Q149 59 141 51" fill="none" stroke="#51435e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="99" cy="51" r="4" fill="${t.body}"/><circle cx="141" cy="51" r="4" fill="${t.body}"/>
    <path d="M113 134 L96 121 M127 134 L144 121 M113 158 L94 157 M127 158 L146 157 M114 183 L101 194 M126 183 L139 194" stroke="#fff" stroke-width="2" opacity=".65"/>
    </svg>`;
}

function catAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="63" ry="10" fill="#ded9f4"/>
    <path d="M67 290 L75 217 Q80 190 104 188 L137 188 Q160 191 166 217 L174 290Z" fill="${t.hair}"/>
    <path d="M79 100 L68 48 L108 74 Q120 68 132 74 L172 48 L161 102 Q172 133 154 158 Q139 179 120 179 Q98 177 84 158 Q67 134 79 100Z" fill="${t.hair}"/>
    <path d="M79 86 L76 59 L100 77Z M161 86 L164 59 L140 77Z" fill="#e7a7b4"/>
    <ellipse cx="101" cy="115" rx="7" ry="9" fill="#fff"/><ellipse cx="139" cy="115" rx="7" ry="9" fill="#fff"/>
    <ellipse cx="102" cy="116" rx="4" ry="6" fill="${t.eyes}"/><ellipse cx="138" cy="116" rx="4" ry="6" fill="${t.eyes}"/>
    <path d="M112 136 L128 136 L120 143Z" fill="#d77f99"/>
    <path d="M120 143 Q112 153 104 146 M120 143 Q128 153 136 146" fill="none" stroke="#f3d6df" stroke-width="2.5"/>
    <g stroke="#eee5f4" stroke-width="2" stroke-linecap="round"><path d="M100 142 L68 136 M101 148 L70 151 M140 142 L172 136 M139 148 L170 151"/></g>
    <path d="M78 231 Q48 221 56 184 Q60 170 69 176" fill="none" stroke="${t.hair}" stroke-width="12" stroke-linecap="round"/>
    </svg>`;
}

function dogAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="63" ry="10" fill="#ded9f4"/>
    <path d="M67 290 L74 219 Q81 189 105 187 L136 187 Q159 190 166 219 L173 290Z" fill="${t.hair}"/>
    <path d="M79 80 Q120 46 161 80 L165 126 Q162 164 120 176 Q78 164 75 126Z" fill="${t.hair}"/>
    <path d="M80 91 Q42 66 48 132 Q50 158 82 143Z M160 91 Q198 66 192 132 Q190 158 158 143Z" fill="#986f59"/>
    <ellipse cx="101" cy="122" rx="6" ry="7" fill="#fff"/><ellipse cx="139" cy="122" rx="6" ry="7" fill="#fff"/>
    <circle cx="102" cy="122" r="4" fill="${t.eyes}"/><circle cx="138" cy="122" r="4" fill="${t.eyes}"/>
    <ellipse cx="120" cy="143" rx="25" ry="20" fill="#f0d6bd"/><ellipse cx="120" cy="135" rx="9" ry="6" fill="#4c3b36"/>
    <path d="M120 141 L120 153 Q110 161 102 153 M120 153 Q130 161 138 153" fill="none" stroke="#815e56" stroke-width="2.5"/>
    <path d="M83 222 Q59 229 66 254" fill="none" stroke="${t.hair}" stroke-width="10" stroke-linecap="round"/>
    </svg>`;
}

function birdAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="57" ry="9" fill="#ded9f4"/>
    <path d="M73 290 L80 223 Q85 194 109 186 L137 186 Q158 196 164 223 L168 290Z" fill="${t.body}"/>
    <ellipse cx="120" cy="130" rx="48" ry="55" fill="${t.hair}"/>
    <path d="M82 146 Q52 127 56 169 Q69 194 105 174Z" fill="${t.body}"/>
    <path d="M157 130 L195 143 L157 153Z" fill="#e9a75e" stroke="#bd8140" stroke-width="1.5"/>
    <circle cx="137" cy="116" r="12" fill="#fff"/><circle cx="139" cy="116" r="7" fill="${t.eyes}"/>
    <path d="M93 203 Q120 218 147 203" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
    <path d="M106 286 L101 298 M133 286 L138 298" stroke="#d8954f" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
}

function frogAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="63" ry="10" fill="#ded9f4"/>
    <path d="M61 290 L67 225 Q76 196 99 191 L141 191 Q164 196 173 225 L179 290Z" fill="${t.body}"/>
    <ellipse cx="120" cy="142" rx="64" ry="49" fill="${t.body}"/>
    <circle cx="84" cy="102" r="24" fill="${t.body}"/><circle cx="156" cy="102" r="24" fill="${t.body}"/>
    <circle cx="84" cy="101" r="17" fill="#fff"/><circle cx="156" cy="101" r="17" fill="#fff"/>
    <circle cx="86" cy="102" r="10" fill="${t.eyes}"/><circle cx="154" cy="102" r="10" fill="${t.eyes}"/>
    <path d="M75 153 Q120 187 165 153" fill="none" stroke="#377e68" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="93" cy="139" rx="9" ry="6" fill="#f2a7a9" opacity=".8"/><ellipse cx="147" cy="139" rx="9" ry="6" fill="#f2a7a9" opacity=".8"/>
    </svg>`;
}

function fishAvatar(t) {
  return `${svgStart()}
    <ellipse cx="120" cy="268" rx="63" ry="10" fill="#ded9f4"/>
    <path d="M157 138 L211 94 L205 163 L211 210 L157 177Z" fill="${t.hair}" stroke="#4e7998" stroke-width="2"/>
    <path d="M67 150 Q83 85 137 106 Q171 119 175 157 Q171 195 137 208 Q83 221 67 164Z" fill="${t.body}" stroke="#4e7998" stroke-width="2"/>
    <path d="M119 108 L145 74 L158 117Z M113 203 L142 235 L152 194Z" fill="${t.hair}" stroke="#4e7998" stroke-width="2"/>
    <path d="M76 158 L49 140 L49 180Z" fill="#f1b36d" stroke="#4e7998" stroke-width="2"/>
    <circle cx="92" cy="139" r="13" fill="#fff"/><circle cx="94" cy="139" r="8" fill="${t.eyes}"/>
    <path d="M70 174 Q82 186 96 176" fill="none" stroke="#477e98" stroke-width="3" stroke-linecap="round"/>
    <g fill="#fff" opacity=".55"><circle cx="122" cy="131" r="5"/><circle cx="144" cy="148" r="5"/><circle cx="122" cy="168" r="5"/><circle cx="147" cy="183" r="4"/></g>
    </svg>`;
}

function avatarSvg(sequence = state.sequence, organism = state.organism) {
  const t = traitsFor(sequence, organism);
  switch (organism.kind) {
    case "monkey": return monkeyAvatar(t);
    case "butterfly": return butterflyAvatar(t);
    case "cat": return catAvatar(t);
    case "dog": return dogAvatar(t);
    case "bird": return birdAvatar(t);
    case "frog": return frogAvatar(t);
    case "fish": return fishAvatar(t);
    default: return humanAvatar(t);
  }
}

function renderSequence() {
  const diagram = $("#dna-diagram");
  diagram.style.gridTemplateColumns = `repeat(${state.sequence.length}, minmax(34px, 1fr))`;
  diagram.style.minWidth = `${Math.max(470, state.sequence.length * 38)}px`;

  diagram.innerHTML = Array.from(state.sequence).map((base, index) => {
    const complement = COMPLEMENT[base];
    const selected = index === state.selectedPosition;
    return `<div class="dna-column">
      <span class="dna-number">${String(index + 1).padStart(2, "0")}</span>
      <button class="dna-base dna-${base} ${selected ? "selected" : ""}" data-position="${index}" aria-label="Posição ${index + 1}, base ${base}" aria-pressed="${selected}">${base}</button>
      <div class="dna-pair-line"></div>
      <button class="dna-base dna-${complement} complement ${selected ? "selected" : ""}" data-position="${index}" aria-label="Posição ${index + 1}, base complementar ${complement}" aria-pressed="${selected}">${complement}</button>
    </div>`;
  }).join("");

  $("#sequence-count").textContent = `${state.sequence.length} pares`;
  $("#sequence-text").textContent = state.sequence;
  $("#metric-total").textContent = state.sequence.length;

  const counts = baseCounts(state.sequence);
  const gc = state.sequence.length
    ? Math.round(((counts.G + counts.C) / state.sequence.length) * 100)
    : 0;
  $("#metric-gc").textContent = `${gc}%`;
  $("#metric-mutations").textContent = state.mutationCount;

  const current = state.sequence[state.selectedPosition];
  $("#selected-info").textContent =
    `Posição ${state.selectedPosition + 1}: base ${current} e complementar ${COMPLEMENT[current]}. Clique em A, T, C ou G para substituir a base selecionada.`;

  $$("[data-mutate]").forEach(button => {
    button.disabled = current === button.dataset.mutate;
    button.setAttribute("aria-pressed", String(current === button.dataset.mutate));
  });

  renderComparison();
}

function renderAvatars() {
  const markup = avatarSvg(state.sequence, state.organism);
  $("#editor-avatar-stage").innerHTML = markup;
  $("#traits-avatar-stage").innerHTML = markup;
  $("#editor-avatar-title").textContent = state.organism.name;
  $("#editor-avatar-caption").textContent = state.organism.name;
  $("#avatar-description").textContent = state.organism.description;
  $("#traits-organism-title").textContent = state.organism.name;
  $("#traits-summary").textContent = `Perfil ilustrativo de ${state.organism.name.toLowerCase()} baseado na sequência atual.`;
  renderTraits();
}

function renderTraits() {
  const t = traitsFor(state.sequence, state.organism);
  let rows;

  if (state.organism.kind === "human") {
    rows = [
      ["Cor do cabelo", t.hairName, "Cor ilustrativa do cabelo."],
      ["Cor dos olhos", t.eyeName, "Variação visual dos olhos."],
      ["Tonalidade da pele", t.skinName, "Paleta ilustrativa do rosto."],
      ["Formato do cabelo", ["Curto", "Médio", "Longo"][t.hairLengthIndex], "Comprimento ilustrativo do cabelo."],
      ["Estilo das sobrancelhas", ["Arqueadas", "Retas", "Suaves"][t.eyebrowIndex], "Formato gráfico das sobrancelhas."],
      ["Formato facial", ["Oval", "Arredondado", "Alongado"][t.faceShapeIndex], "Variação ilustrativa do rosto."],
      ["Padrão da roupa", ["Liso", "Listrado", "Com detalhes"][t.shirtPatternIndex], "Padrão decorativo da roupa."],
      ["Detalhe facial", ["Óculos", "Sardas", "Sem acessório", "Clássico"][t.accessoryIndex], "Elemento visual ilustrativo."],
      ["Padrão visual", ["Clássico", "Sardas", "Suave", "Clássico"][t.patternIndex], "Decoração do avatar."]
    ];
  } else {
    rows = [
      ["Espécie", state.organism.name, "Tipo de organismo escolhido."],
      ["Cor principal", t.body, "Cor principal da ilustração."],
      ["Cor secundária", t.hair, "Cor secundária do avatar."],
      ["Cor dos olhos", t.eyeName, "Variação visual dos olhos."],
      ["Padrão visual", ["Padrão A", "Padrão B", "Padrão C", "Padrão D"][t.patternIndex], "Detalhe decorativo."],
      ["Detalhe adicional", ["Detalhe 1", "Detalhe 2", "Detalhe 3", "Detalhe 4"][t.accessoryIndex], "Variação ilustrativa."]
    ];
  }

  $("#trait-list").innerHTML = rows.map(([name, value, description]) => `
    <div class="trait-row">
      <div><span class="trait-name">${escapeHTML(name)}</span>
      <span class="trait-description">${escapeHTML(description)}</span></div>
      <span class="trait-value">${escapeHTML(value)}</span>
    </div>`).join("");
}

function renderComparison() {
  const reference = state.reference;
  const current = state.sequence;
  const maxLength = Math.max(reference.length, current.length, 1);
  let differences = 0;

  for (let i = 0; i < maxLength; i++) {
    if (reference[i] !== current[i]) differences++;
  }

  const similarity = Math.round((1 - differences / maxLength) * 100);
  $("#similarity-value").textContent = `${similarity}%`;
  $("#difference-value").textContent = differences;
  $("#similarity-bar").style.width = `${similarity}%`;

  $("#comparison-list").innerHTML = Array.from({ length: maxLength }, (_, index) => {
    const original = reference[index] || "—";
    const currentBase = current[index] || "—";
    const changed = original !== currentBase;
    return `<div class="compare-cell ${changed ? "changed" : ""}">
      <small>Posição ${index + 1}</small>
      <strong>${escapeHTML(original)} → ${escapeHTML(currentBase)}</strong>
      ${changed ? "<em>Alterada</em>" : ""}
    </div>`;
  }).join("");
}

function renderOrganisms(filter = "") {
  const query = filter.trim().toLocaleLowerCase("pt-BR");
  const filtered = ORGANISMS.filter(item =>
    `${item.name} ${item.group}`.toLocaleLowerCase("pt-BR").includes(query)
  );

  $("#organism-count").textContent = `${filtered.length} organismo${filtered.length === 1 ? "" : "s"}`;
  $("#organism-grid").innerHTML = filtered.map(item => `
    <button class="organism-card ${item.id === state.organism.id ? "selected" : ""}" data-organism="${item.id}" aria-pressed="${item.id === state.organism.id}">
      <div class="organism-thumb">${avatarSvg(item.sequence, item)}</div>
      <strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.group)}</small>
    </button>`).join("");

  if (!filtered.length) $("#organism-grid").innerHTML = '<p class="muted">Nenhum organismo encontrado. Tente outra pesquisa.</p>';

  $("#selected-organism-name").textContent = state.organism.name;
  $("#selected-organism-description").textContent = state.organism.description;
}

const PAGE_INFO = {
  inicio: ["Bem-vindo ao GeneLab", "LABORATÓRIO / VISÃO GERAL"],
  editor: ["Editor de DNA", "LABORATÓRIO / EDITOR GENÉTICO"],
  caracteristicas: ["Características", "LABORATÓRIO / PERFIL DO ORGANISMO"],
  organismos: ["Organismos", "LABORATÓRIO / BIBLIOTECA"],
  comparador: ["Comparador genético", "LABORATÓRIO / COMPARAÇÃO"],
  sobre: ["Sobre o projeto", "LABORATÓRIO / INFORMAÇÕES"]
};

function go(page) {
  if (!PAGE_INFO[page]) return;

  $$(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
  $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  $("#page-title").textContent = PAGE_INFO[page][0];
  $("#breadcrumb").textContent = PAGE_INFO[page][1];

  if (page === "editor") renderSequence();
  if (page === "caracteristicas") renderAvatars();
  if (page === "organismos") renderOrganisms($("#organism-search").value);
  if (page === "comparador") renderComparison();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectOrganism(id) {
  const organism = ORGANISMS.find(item => item.id === id);
  if (!organism) return;

  state.organism = organism;
  state.sequence = organism.sequence;
  state.reference = organism.sequence;
  state.selectedPosition = 0;
  state.mutationCount = 0;

  renderSequence();
  renderAvatars();
  renderOrganisms($("#organism-search").value);
}

function mutateBase(position, newBase) {
  if (!BASES.includes(newBase)) return;
  if (position < 0 || position >= state.sequence.length) return;
  if (state.sequence[position] === newBase) return;

  state.sequence =
    state.sequence.slice(0, position) +
    newBase +
    state.sequence.slice(position + 1);

  state.selectedPosition = position;
  state.mutationCount++;

  renderSequence();
  renderAvatars();
}

function addBase(newBase) {
  if (!BASES.includes(newBase)) return;

  state.sequence += newBase;
  state.selectedPosition = state.sequence.length - 1;
  state.mutationCount++;

  renderSequence();
  renderAvatars();
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    go(pageButton.dataset.page);
    return;
  }

  const dnaBase = event.target.closest("[data-position]");
  if (dnaBase) {
    state.selectedPosition = Number(dnaBase.dataset.position);
    renderSequence();
    return;
  }

  const mutationButton = event.target.closest("[data-mutate]");
  if (mutationButton) {
    mutateBase(state.selectedPosition, mutationButton.dataset.mutate);
    return;
  }

  const organismButton = event.target.closest("[data-organism]");
  if (organismButton) selectOrganism(organismButton.dataset.organism);
});

$("#organism-search").addEventListener("input", event => {
  renderOrganisms(event.target.value);
});

$("#add-base").addEventListener("click", () => {
  addBase($("#new-base").value);
});

$("#reset-dna").addEventListener("click", () => {
  state.sequence = state.organism.sequence;
  state.reference = state.organism.sequence;
  state.selectedPosition = 0;
  state.mutationCount = 0;
  renderSequence();
  renderAvatars();
});

$("#save-reference").addEventListener("click", () => {
  state.reference = state.sequence;
  renderComparison();
  $("#save-reference").textContent = "Referência atualizada ✓";
  window.setTimeout(() => {
    $("#save-reference").textContent = "Definir atual como referência";
  }, 1600);
});

// Inicialização
renderSequence();
renderAvatars();
renderOrganisms();
renderComparison();
