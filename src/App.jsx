import { useState } from "react";
import { useDna } from "./hooks/useDna";
import Nav from "./components/Nav";
import EditorView from "./views/EditorView";
import CompareView from "./views/CompareView";
import VariantsView from "./views/VariantsView";
import ProfileView from "./views/ProfileView";

const TABS = [
  ["editor", "Editor DNA"],
  ["comp", "Comparador"],
  ["var", "Variantes"],
  ["avatar", "Avatar"],
];

export default function App() {
  const [tab, setTab] = useState("editor");
  const dna = useDna();
  const go = (t) => { setTab(t); window.scrollTo(0, 0); };
  const label = TABS.find(([k]) => k === tab)[1];

  return (
    <div className="dn">
      <main>
        <header>
          <div>
            <h1>DNA Simulator <span className="mono" style={{ fontSize: 10, color: "var(--mint)" }}>BETA</span></h1>
            <small className="mono">Laboratório genético · {label}</small>
          </div>
          <span className="chip mono">Genética humana</span>
        </header>
        {tab === "editor" && <EditorView dna={dna} />}
        {tab === "comp" && <CompareView dna={dna} />}
        {tab === "var" && <VariantsView dna={dna} onLoaded={() => go("editor")} />}
        {tab === "avatar" && <ProfileView dna={dna} />}
      </main>
      <Nav tabs={TABS} current={tab} onChange={go} />
      {dna.toast && <div className="toast" role="status">{dna.toast}</div>}
    </div>
  );
}
