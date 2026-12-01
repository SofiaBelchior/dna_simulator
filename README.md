# DNA Simulator

Simulador educativo de edição de DNA para feira de ciências. O usuário troca as bases (A, T, C, G) e vê cabelo, olhos, pele e saúde do avatar mudarem, comparando o DNA original com o editado.

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera a pasta dist/ para publicar
npm run preview   # testa o build localmente
```

Requer Node.js 18 ou superior.

## Estrutura

```
src/
├─ main.jsx            ponto de entrada
├─ App.jsx             abas e layout
├─ styles.css          tema e estilos
├─ data/genetics.js    tabelas (códons, cores, variantes, doenças)
├─ lib/genetics.js     funções puras (fenótipo, saúde, diff)
├─ hooks/useDna.js     estado central e ações de edição
├─ components/         Avatar, Cells, Strand, Opts, Chips, DiseaseCard, Nav
└─ views/              Editor, Comparador, Variantes, Avatar
```

## Como o DNA é lido

A sequência tem 15 bases (5 códons de 3 letras). Cada códon vira um aminoácido pela tabela genética real.

| Códon | Função |
|---|---|
| 1 | Início da leitura (precisa ser ATG) |
| 2 | Cabelo (inspirado em MC1R) |
| 3 | Olhos (inspirado em OCA2) |
| 4 | Pele (inspirado em SLC24A5) |
| 5 | Hemoglobina (gene HBB): normal, falciforme, hemoglobina C ou talassemia |

Modelo didático: no corpo real cada característica depende de vários genes. Os valores de proteção UV e afins são aproximados e não são diagnóstico.

Mutação aleatória e radiação poupam o códon de início e não criam códon de parada. Assim o avatar não fica preso em "sem pigmento". O albinismo continua disponível na aba Variantes.

## Como adicionar uma variante

Em `src/data/genetics.js`, acrescente uma linha em `GENES` ou `DISEASES` com o formato `[nome, gene, etiqueta, índice do códon, tripleto]`. O índice começa em 0 (0 = início, 1 = cabelo, 2 = olhos, 3 = pele, 4 = hemoglobina).
