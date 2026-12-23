import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api";
import { GROUPS } from "../constants";
import { localStatus } from "../utils";
import DonorCard from "../components/DonorCard";
import Switch from "../components/Switch";

export default function Donate() {
  const { me, setMe, say } = useOutletContext();
  const [f, setF] = useState({ fullName: "", contact: "", bloodGroup: "O+", location: "", available: true, lastDonated: "" });
  const [asks, setAsks] = useState([]);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const loadAsks = () => me && api.asks(me.code, me.token).then(setAsks).catch(() => {});

  // Returning donor on this device: load the public profile and incoming requests.
  useEffect(() => {
    if (!me) { setAsks([]); return; }
    api.donor(me.code)
      .then((d) => setF((x) => ({ ...x, bloodGroup: d.bloodGroup, location: d.location, available: d.status !== "PAUSED", lastDonated: d.lastDonated || "" })))
      .catch(() => setMe(null)); // profile no longer exists on the server
    loadAsks();
  }, [me?.code]);

  async function submit(e) {
    e.preventDefault();
    try {
      if (me) {
        await api.update(me.code, me.token, { available: f.available, lastDonated: f.lastDonated || null, location: f.location });
        say("Profile updated.");
      } else {
        const r = await api.register({ ...f, lastDonated: f.lastDonated || null });
        setMe({ code: r.donor.code, token: r.manageToken });
        say("Registered as " + r.donor.code);
      }
    } catch (err) { say(err.message); }
  }

  async function decide(id, status) {
    try {
      await api.decide(me.code, me.token, id, status); loadAsks();
      say(status === "ACCEPTED" ? "Accepted. You can now see their contact, and they can see yours." : "Declined.");
    } catch (err) { say(err.message); }
  }

  const preview = { code: me?.code ?? "(new)", bloodGroup: f.bloodGroup, location: f.location, lastDonated: f.lastDonated, ...localStatus(f.available, f.lastDonated) };

  return (
    <section>
      <h2>Become a donor</h2>
      <p className="sub">Tell us your blood group and where you are. The card on the right shows exactly what other people will see.</p>
      <div className="two">
        <form className="card b1" onSubmit={submit} autoComplete="off">
          {me ? (
            <p style={{ margin: 0 }}>
              <b>You are donor {me.code}.</b>{" "}
              <button type="button" className="chip-b" onClick={() => setMe(null)}>Not you? Forget this device</button>
            </p>
          ) : (
            <>
              <label htmlFor="nm">Your name (kept private)</label>
              <input id="nm" required maxLength={60} placeholder="Only you can see this" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
              <label htmlFor="ct">Phone or email (kept private)</label>
              <input id="ct" required maxLength={80} placeholder="Shared only if you accept a request" value={f.contact} onChange={(e) => set("contact", e.target.value)} />
            </>
          )}
          <label htmlFor="rg">Blood group</label>
          <select id="rg" disabled={!!me} value={f.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)}>
            {GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
          <label htmlFor="rloc">Your location</label>
          <textarea id="rloc" required maxLength={120} placeholder="Type your locality, e.g. Green Park, near the market" value={f.location} onChange={(e) => set("location", e.target.value)} />
          <p className="note">This is shown publicly. Type a locality or landmark, not your home address.</p>
          <label htmlFor="rl">Last donated (leave empty if never)</label>
          <input id="rl" type="date" max={new Date().toISOString().slice(0, 10)} value={f.lastDonated} onChange={(e) => set("lastDonated", e.target.value)} />
          <Switch checked={f.available} onChange={(v) => set("available", v)}>
            {f.available ? "I’m available to donate" : "I’m taking a break"}
          </Switch>
          <p className="note">Whole-blood donors usually rest for 3 months between donations.</p>
          <p style={{ margin: "18px 0 0" }}><button className="btn" type="submit">{me ? "Update my profile" : "Save my profile"}</button></p>
        </form>

        <div>
          <h3 style={{ fontSize: 22, marginBottom: 12 }}>What others see</h3>
          <DonorCard d={preview} />
          <p className="note">No name, phone or email appears anywhere. If someone asks you to donate, you decide.</p>
          {me && (
            <>
              <h3 style={{ fontSize: 22, margin: "24px 0 12px" }}>Requests for you</h3>
              {asks.length === 0 && <p className="note">No requests yet.</p>}
              {asks.map((a) => (
                <div className="req" key={a.id}>
                  <div>
                    <b>{a.requesterName}</b>
                    <div className="note" style={{ margin: 0 }}>{a.message || "Asked if you can donate."}</div>
                    {a.status === "ACCEPTED" && <span className="tag" style={{ background: "var(--ok)" }}>Contact: {a.requesterContact}</span>}
                    {a.status === "DECLINED" && <span className="tag">Declined</span>}
                    {a.status === "PENDING" && <div className="note" style={{ margin: "4px 0 0" }}>Accepting shares your contact with them.</div>}
                  </div>
                  {a.status === "PENDING" && (
                    <div style={{ display: "grid", gap: 6 }}>
                      <button className="btn" onClick={() => decide(a.id, "ACCEPTED")}>Accept</button>
                      <button className="btn alt" onClick={() => decide(a.id, "DECLINED")}>Decline</button>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
