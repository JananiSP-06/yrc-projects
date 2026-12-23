import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { api } from "../api";
import { useStored } from "../hooks";

const STATE = {
  PENDING: ["rest", "Waiting for the donor"],
  ACCEPTED: ["ok", "Accepted"],
  DECLINED: ["off", "Declined"],
};

export default function Track() {
  const { say } = useOutletContext();
  const [saved, setSaved] = useStored("rd-tracked", []);
  const [items, setItems] = useState({});
  const [code, setCode] = useState("");

  async function load(codes) {
    const out = {};
    await Promise.all(codes.map(async (c) => { try { out[c] = await api.track(c); } catch { out[c] = null; } }));
    setItems(out);
  }
  useEffect(() => { load(saved); }, []);

  async function add(e) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    try {
      await api.track(c);
      if (!saved.includes(c)) { const n = [c, ...saved]; setSaved(n); load(n); }
      setCode("");
    } catch { say("No request found with that code."); }
  }

  function remove(c) { setSaved(saved.filter((x) => x !== c)); }

  return (
    <section>
      <h2>Track your requests</h2>
      <p className="sub">When a donor accepts, their contact appears here. Requests you send from this device are saved automatically.</p>
      <form onSubmit={add} style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: 520 }}>
        <input style={{ flex: 1, minWidth: 200 }} required placeholder="Enter a tracking code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Tracking code" />
        <button className="btn" type="submit">Add</button>
      </form>
      <p style={{ margin: "16px 0 0" }}><button className="btn alt" onClick={() => load(saved)}>Refresh status</button></p>

      <div className="grid">
        {saved.length === 0 && <div className="empty"><b>Nothing to track yet.</b><p className="note">Ask a donor on the <Link to="/find">Find a donor</Link> page and your request shows up here.</p></div>}
        {saved.map((c) => {
          const t = items[c];
          if (t === undefined) return <div className="dcard" key={c}>Loading {c}…</div>;
          if (t === null) return <div className="dcard" key={c}><b>{c}</b><span>Request not found.</span><button className="btn alt" onClick={() => remove(c)}>Remove</button></div>;
          const [kind, text] = STATE[t.status];
          return (
            <article className="dcard" key={c}>
              <div className="dtop">
                <div className="blob"><i>{t.bloodGroup}</i></div>
                <div><b>Donor {t.donorCode}</b><small>{t.location}</small><span className={"st " + kind}>{text}</span></div>
              </div>
              <small>Code {t.trackingCode}</small>
              {t.status === "ACCEPTED" && <p style={{ margin: 0 }}><b>Donor contact: {t.donorContact}</b><br /><span className="note">The donor agreed to be contacted. Please be respectful of their time.</span></p>}
              {t.status === "DECLINED" && <p className="note" style={{ margin: 0 }}>This donor can’t help right now. <Link to="/find">Find another donor</Link>.</p>}
              <button className="btn alt" onClick={() => remove(c)}>Stop tracking</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
