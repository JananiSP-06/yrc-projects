import { useState } from "react";
import { GIVE, GROUPS, MYTHS } from "../constants";
import Chips from "../components/Chips";

export default function Learn() {
  const [g, setG] = useState("O+");
  const [flipped, setFlipped] = useState([]);
  const pill = (x) => <span key={x} className="chip-b" style={{ cursor: "default", background: "var(--c1)" }}>{x}</span>;
  const toggle = (i) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

  return (
    <section>
      <h2>Know your blood</h2>
      <p className="sub">Pick a blood group to see who it can help and who can help it.</p>
      <div className="card bp">
        <Chips value={g} onChange={setG} label="Compatibility group" />
        <p style={{ margin: "18px 0 6px" }}><b>{g}</b> can give to</p>
        <div className="chips">{GIVE[g].map(pill)}</div>
        <p style={{ margin: "18px 0 6px" }}><b>{g}</b> can receive from</p>
        <div className="chips">{GROUPS.filter((x) => GIVE[x].includes(g)).map(pill)}</div>
      </div>
      <h3 style={{ fontSize: 26, margin: "36px 0 14px" }}>Myth or fact? Tap a card.</h3>
      <div className="grid">
        {MYTHS.map(([myth, fact], i) => (
          <button key={i} className={"card mf " + ["b1", "b2", "b3", "b1"][i]} aria-pressed={flipped.includes(i)} onClick={() => toggle(i)}>
            <b>{flipped.includes(i) ? "FACT" : "MYTH"}</b>
            <p>{flipped.includes(i) ? fact : myth}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
