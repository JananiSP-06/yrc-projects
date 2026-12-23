import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { api } from "../api";
import { useStored } from "../hooks";
import Chips from "../components/Chips";
import DonorCard from "../components/DonorCard";
import Switch from "../components/Switch";

const blank = { requesterName: "", requesterContact: "", message: "" };

export default function Find() {
  const { me, say } = useOutletContext();
  const [group, setGroup] = useState("O+");
  const [location, setLocation] = useState("");
  const [compatible, setCompatible] = useState(true);
  const [availableOnly, setAvailableOnly] = useState(true);
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [ask, setAsk] = useState(blank);
  const [sent, setSent] = useState({}); // donorCode -> trackingCode
  const [tracked, setTracked] = useStored("rd-tracked", []);

  // Debounced search so typing a location doesn't fire a request per keystroke.
  useEffect(() => {
    const t = setTimeout(() => {
      api.search({ group, location, compatible, availableOnly }).then(setList).catch((e) => { setList([]); say(e.message); });
    }, 250);
    return () => clearTimeout(t);
  }, [group, location, compatible, availableOnly]);

  async function send(e, code) {
    e.preventDefault();
    try {
      const r = await api.ask(code, ask);
      setSent((s) => ({ ...s, [code]: r.trackingCode }));
      setTracked([r.trackingCode, ...tracked]);
      setOpen(null); setAsk(blank);
    } catch (err) { say(err.message); }
  }

  const lastSent = Object.values(sent).at(-1);

  return (
    <section>
      <h2>Find a donor</h2>
      <p className="sub">Choose the blood group the patient needs, then type a place to narrow the search.</p>
      <Chips value={group} onChange={setGroup} label="Blood group" />
      <label htmlFor="floc">Location (optional)</label>
      <input id="floc" style={{ maxWidth: 420 }} placeholder="Type a locality or landmark" value={location} onChange={(e) => setLocation(e.target.value)} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px" }}>
        <Switch checked={compatible} onChange={setCompatible}>Include compatible groups</Switch>
        <Switch checked={availableOnly} onChange={setAvailableOnly}>Only show available donors</Switch>
      </div>

      {lastSent && (
        <div className="card b2" style={{ marginTop: 24 }} role="status">
          <b>Request sent.</b> Your tracking code is <b className="f" style={{ fontSize: 22 }}>{lastSent}</b>.
          The donor sees your request without your contact until they accept.{" "}
          <Link to="/track"><b>Follow it on the Track page</b></Link>.
        </div>
      )}

      <div className="grid" aria-live="polite">
        {list === null && <div className="empty">Searching…</div>}
        {list?.length === 0 && (
          <div className="empty"><b>No donors match yet.</b><p className="note">Try a shorter location, turn on compatible groups, or <Link to="/emergency">post an emergency request</Link>.</p></div>
        )}
        {list?.map((d) => {
          const isMe = me?.code === d.code, done = !!sent[d.code], ok = d.status === "AVAILABLE";
          return (
            <DonorCard key={d.code} d={d}>
              {isMe ? <button className="btn alt" disabled>This is you</button> : (
                <button className={"btn " + (done ? "alt" : "")} disabled={!ok || done} onClick={() => setOpen(open === d.code ? null : d.code)}>
                  {done ? "Request sent ✓" : ok ? "Ask to donate" : "Not available now"}
                </button>
              )}
              {open === d.code && (
                <form className="askf" onSubmit={(e) => send(e, d.code)}>
                  <input required maxLength={60} placeholder="Your name" value={ask.requesterName} onChange={(e) => setAsk({ ...ask, requesterName: e.target.value })} />
                  <input required maxLength={80} placeholder="Your phone or email" value={ask.requesterContact} onChange={(e) => setAsk({ ...ask, requesterContact: e.target.value })} />
                  <input maxLength={140} placeholder="Short message (optional)" value={ask.message} onChange={(e) => setAsk({ ...ask, message: e.target.value })} />
                  <button className="btn" type="submit">Send request</button>
                </form>
              )}
            </DonorCard>
          );
        })}
      </div>
    </section>
  );
}
