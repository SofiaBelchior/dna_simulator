# 🧬 DNA Simulator

<p align="center">
  **Explore o código da vida.**
  <br>
  Edite sequências genéticas e descubra como alterações no DNA podem influenciar características de um organismo.
</p>

<p align="center">
  <a href="https://dna-simulator.vercel.app/">
    <img src="https://img.shields.io/badge/Acessar%20aplica%C3%A7%C3%A3o-DNA%20Simulator-00C7B7?style=for-the-badge&logo=vercel&logoColor=white" alt="Acessar DNA Simulator">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Framework-61DAFB?logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Deploy-Vercel-success?logo=vercel" alt="Vercel">
  <img src="https://img.shields.io/badge/Status-Publicado-success" alt="Publicado">
</p>

---

## 🌐 Aplicação publicada

O DNA Simulator está disponível para acesso público, sem necessidade de instalação.

**Acesse:** https://dna-simulator.vercel.app/

## 📖 Sobre o projeto

O **DNA Simulator** é um simulador educativo de edição genética desenvolvido para uma feira de ciências. Seu objetivo é tornar conceitos da genética mais acessíveis por meio de uma experiência visual, interativa e intuitiva.

A aplicação permite que o usuário assuma o papel de um pesquisador em um laboratório genético, modificando sequências de DNA e observando como essas alterações podem influenciar características de um avatar humano.

O projeto demonstra uma ideia fundamental da genética: **alterações no material genético podem modificar a produção de proteínas e, consequentemente, características de um organismo.**

## ✨ Funcionalidades

### 🧪 Editor de DNA
- Personalização de características físicas, como cabelo, olhos e pele.
- Edição individual das bases nitrogenadas (A, T, C e G).
- Inserção de sequências genéticas completas.
- Geração aleatória de mutações.
- Simulação de alterações provocadas por radiação.
- Atualização dinâmica do avatar conforme as modificações no DNA.

### 🔬 Comparador genético
- Comparação entre a sequência original e a sequência modificada.
- Identificação visual das bases alteradas.
- Classificação dos tipos de mutação.
- Análise das alterações nos códons e aminoácidos.
- Explicações sobre os possíveis efeitos das modificações genéticas.

### 🧬 Variantes genéticas
- Catálogo de características humanas e variantes genéticas.
- Exemplos como cabelo ruivo, olhos azuis e pele clara.
- Representação de condições genéticas, incluindo doenças relacionadas à hemoglobina.
- Aplicação de variantes diretamente no simulador.

### 👤 Avatar e ficha biológica
- Representação visual das características do organismo.
- Exibição de informações biológicas relacionadas à pigmentação.
- Indicadores educativos de proteção contra raios UV, risco de queimaduras e produção de vitamina D.
- Informações sobre sensibilidade à luz.
- Histórico de mutações realizadas durante a sessão.

## 🧠 Como funciona a simulação

O simulador utiliza uma sequência de DNA composta por cinco códons. Cada grupo de três bases está associado a uma função específica na representação do organismo.

| Códon | Característica controlada | Referência biológica |
|:---:|---|---|
| 1 | Ativação do gene (ATG) | Códon de iniciação |
| 2 | Pigmentação do cabelo | MC1R |
| 3 | Pigmentação dos olhos | OCA2 |
| 4 | Pigmentação da pele | SLC24A5 |
| 5 | Hemoglobina | HBB |

O primeiro códon funciona como um mecanismo de ativação da leitura. Quando deixa de ser ATG, a simulação representa a interrupção da expressão do gene de pigmentação, resultando em um avatar sem pigmentação.

Essa representação é utilizada para ilustrar o albinismo de maneira simplificada.

## 🔍 Fundamentação científica

O DNA Simulator utiliza conceitos da biologia molecular para demonstrar a relação entre material genético, proteínas e características de um organismo.

### Pigmentação

A coloração do cabelo, dos olhos e da pele está relacionada principalmente à melanina, pigmento produzido pelos melanócitos.

Os dois principais tipos são:

- **Eumelanina:** associada a tonalidades mais escuras.
- **Feomelanina:** associada a tonalidades avermelhadas e amareladas.

O simulador utiliza como referências genes relacionados à pigmentação, como MC1R, OCA2 e SLC24A5.

Também demonstra fenômenos como:

- Cabelo ruivo associado a variantes do gene MC1R.
- Olhos azuis relacionados à baixa concentração de melanina na íris e ao espalhamento da luz.
- Albinismo associado a alterações em genes envolvidos na produção de melanina.

### Doenças genéticas

A aplicação apresenta exemplos de alterações no gene HBB, responsável por codificar uma das cadeias da hemoglobina.

| Condição | Alteração representada | Consequência |
|---|---|---|
| Anemia falciforme | GAG → GTG | Formação de hemoglobina S e alteração do formato das hemácias |
| Hemoglobina C | GAG → AAG | Formação de hemoglobina C |
| Beta-talassemia | Alteração que introduz um códon de parada | Redução da produção de hemoglobina |

As condições são apresentadas por meio de uma sequência explicativa:

**Alteração no DNA → modificação da proteína → consequência celular.**

## ⚠️ Limitações do modelo

O DNA Simulator é uma ferramenta educacional e utiliza simplificações para facilitar a compreensão dos processos genéticos.

- Na realidade, características como cor dos olhos, cabelo e pele são influenciadas por múltiplos genes e fatores ambientais.
- Cada característica é associada a um único códon para fins didáticos.
- Os genes apresentados são reais, mas suas funções foram simplificadas.
- Os indicadores de proteção solar, risco de queimaduras e produção de vitamina D são estimativas ilustrativas.
- As representações de doenças genéticas não substituem explicações médicas ou avaliações clínicas.

**O simulador não possui finalidade diagnóstica ou médica.**

## 🎯 Público-alvo

Desenvolvido para estudantes, professores e visitantes de feiras de ciências, o projeto busca tornar o estudo da genética mais acessível, independentemente do nível de conhecimento prévio do usuário.

A interface foi pensada para estimular a experimentação e permitir que conceitos abstratos sejam compreendidos por meio da interação.

## 📚 Glossário

| Termo | Definição |
|---|---|
| **Base nitrogenada** | Unidade que representa cada letra do DNA: A, T, C ou G. |
| **Códon** | Grupo de três bases que determina um aminoácido ou um sinal de início/parada. |
| **Aminoácido** | Unidade que compõe as proteínas. |
| **Mutação** | Alteração na sequência do material genético. |
| **Frameshift** | Deslocamento da leitura dos códons causado pela inserção ou remoção de bases em quantidade não múltipla de três. |
| **Melanina** | Pigmento responsável pela coloração da pele, dos olhos e dos cabelos. |
| **Hemoglobina** | Proteína presente nas hemácias responsável pelo transporte de oxigênio. |

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| [React](https://react.dev/) | Construção da interface e dos componentes. |
| [Vite](https://vite.dev/) | Ambiente de desenvolvimento e build da aplicação. |
| JavaScript | Implementação da lógica de simulação e interatividade. |
| CSS | Estilização e responsividade da interface. |
| HTML | Estruturação da aplicação. |
| [Vercel](https://vercel.com/) | Hospedagem e publicação da aplicação. |

## 🚀 Executando localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- npm disponível no ambiente.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/SofiaBelchior/dna_simulator.git
```

Acesse a pasta do projeto:

```bash
cd dna_simulator
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço disponibilizado pelo Vite no terminal.

## ☁️ Deploy

A aplicação está hospedada na **Vercel**, com integração ao repositório do GitHub.

As atualizações enviadas ao repositório podem gerar automaticamente novas implantações, mantendo a versão publicada sincronizada com o código.

**Aplicação:** https://dna-simulator.vercel.app/

## 🎓 Objetivo educacional

Mais do que permitir a edição de sequências genéticas, o DNA Simulator busca aproximar o conhecimento científico da experiência prática.

Ao transformar alterações no DNA em mudanças visuais e explicações acessíveis, o projeto incentiva a curiosidade, a experimentação e o aprendizado sobre genética.

---

<p align="center">
  **DNA Simulator**
  <br>
  Explorando o código da vida, uma mutação por vez. 🧬
</p>