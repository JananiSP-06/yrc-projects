import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api";
import { GROUPS } from "../constants";

export default function Emergency() {
  const { say } = useOutletContext();
  const [f, setF] = useState({ bloodGroup: "O+", units: 1, location: "", urgency: "Within hours", note: "" });
  const [reqs, setReqs] = useState([]);
  const [offered, setOffered] = useState([]);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const load = () => api.requests().then((r) => setReqs(Array.isArray(r) ? r : [])).catch((e) => say(e.message));
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      const r = await api.postRequest({ ...f, units: Number(f.units) });
      say(r.alerted ? `${r.alerted} willing donors alerted. Their identities stay hidden.` : "No available donors yet. Check the camps page.");
      setF((x) => ({ ...x, note: "", location: "" })); load();
    } catch (err) { say(err.message); }
  }

  async function offer(id) {
    try { await api.offer(id); setOffered((o) => [...o, id]); say("Thank you. The coordinator will contact you."); load(); }
    catch (err) { say(err.message); }
  }

  return (
    <section>
      <h2>Need blood now</h2>
      <p className="sub">Post a request. Willing donors with a matching group are alerted, and they choose whether to respond.</p>
      <div className="two">
        <form className="card b3" onSubmit={submit}>
          <div className="row">
            <div>
              <label htmlFor="sg">Blood group needed</label>
              <select id="sg" value={f.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select>
            </div>
            <div>
              <label htmlFor="su">Units</label>
              <input id="su" type="number" min="1" max="10" value={f.units} onChange={(e) => set("units", e.target.value)} />
            </div>
          </div>
          <label htmlFor="sloc">Hospital and location</label>
          <textarea id="sloc" required maxLength={200} placeholder="Type the hospital name and area, e.g. City Hospital, Station Road" value={f.location} onChange={(e) => set("location", e.target.value)} />
          <label htmlFor="sw2">Needed</label>
          <select id="sw2" value={f.urgency} onChange={(e) => set("urgency", e.target.value)}><option>Within hours</option><option>Today</option><option>This week</option></select>
          <label htmlFor="sn">Short note (no phone numbers)</label>
          <input id="sn" maxLength={100} placeholder="e.g. Surgery tomorrow morning" value={f.note} onChange={(e) => set("note", e.target.value)} />
          <p style={{ margin: "18px 0 0" }}><button className="btn" type="submit">Alert donors</button></p>
        </form>

        <div>
          <h3 style={{ fontSize: 22, marginBottom: 12 }}>Open requests</h3>
          {reqs.length === 0 && <div className="empty">No open requests right now.</div>}
          {reqs.map((r) => (
            <div className="req" key={r.id}>
              <div className="blob"><i>{r.bloodGroup}</i></div>
              <div>
                <b>{r.units} unit{r.units > 1 ? "s" : ""} · {r.location}</b>
                <div className="note" style={{ margin: 0 }}>{r.note || "No note"}</div>
                <span className="tag">{r.urgency}</span>{" "}
                <span className="tag" style={{ background: "var(--ok)" }}>{r.alerted} donors alerted</span>
              </div>
              <button className={"btn " + (offered.includes(r.id) ? "alt" : "")} disabled={offered.includes(r.id)} onClick={() => offer(r.id)}>
                {offered.includes(r.id) ? "Offered ✓" : "I can help"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}