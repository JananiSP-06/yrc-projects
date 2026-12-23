import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api";
import { GROUPS } from "../constants";
import { fmt } from "../utils";

const blank = { title: "", location: "", campDate: "", timeRange: "" };

export default function Admin() {
  const { say } = useOutletContext();
  const [key, setKey] = useState(() => { try { return sessionStorage.getItem("rd-admin") || ""; } catch { return ""; } });
  const [pw, setPw] = useState("");
  const [stats, setStats] = useState(null);
  const [camps, setCamps] = useState([]);
  const [reqs, setReqs] = useState([]);
  const [c, setC] = useState(blank);

  const logout = useCallback(() => {
    setKey(""); setStats(null);
    try { sessionStorage.removeItem("rd-admin"); } catch {}
  }, []);

  const load = useCallback(async (k) => {
    try {
      const [s, cs, rs] = await Promise.all([api.admin.stats(k), api.admin.camps(k), api.admin.requests(k)]);
      setStats(s); setCamps(cs); setReqs(rs);
    } catch (e) {
      if (e.status === 401) { logout(); say("Wrong admin password."); } else say(e.message);
    }
  }, [logout, say]);

  useEffect(() => { if (key) load(key); }, [key, load]);

  function login(e) {
    e.preventDefault();
    try { sessionStorage.setItem("rd-admin", pw); } catch {}
    setKey(pw); setPw("");
  }

  async function addCamp(e) {
    e.preventDefault();
    try { await api.admin.addCamp(key, c); setC(blank); say("Camp added. It is now on the public Camps page."); load(key); }
    catch (err) { say(err.message); }
  }
  async function delCamp(id) {
    try { await api.admin.deleteCamp(key, id); say("Camp removed."); load(key); } catch (err) { say(err.message); }
  }
  async function fulfil(id) {
    try { await api.admin.fulfil(key, id); say("Request closed."); load(key); } catch (err) { say(err.message); }
  }

  if (!key) {
    return (
      <section>
        <h2>Admin</h2>
        <form className="card b1" style={{ maxWidth: 420 }} onSubmit={login}>
          <label htmlFor="pw">Admin password</label>
          <input id="pw" type="password" required value={pw} onChange={(e) => setPw(e.target.value)} />
          <p style={{ margin: "18px 0 0" }}><button className="btn" type="submit">Sign in</button></p>
        </form>
      </section>
    );
  }

  const s = stats;
  const tiles = s && [
    ["Registered donors", s.donors, "b1"], ["Available now", s.available, "b2"], ["Resting", s.resting, "b3"], ["Paused", s.paused, "bp"],
    ["Open emergencies", s.openRequests, "b3"], ["Closed emergencies", s.fulfilledRequests, "b2"],
    ["Donor alerts sent", s.donorsAlerted, "b1"], ["“I can help” offers", s.offers, "bp"],
    ["Requests to donors", s.asks, "b1"], ["Accepted", s.acceptedAsks, "b2"], ["Declined", s.declinedAsks, "b3"], ["Waiting", s.pendingAsks, "bp"],
    ["Upcoming camps", s.upcomingCamps, "b2"],
  ];
  const max = s ? Math.max(1, ...Object.values(s.donorsByGroup)) : 1;
  const decided = s ? s.acceptedAsks + s.declinedAsks : 0;

  return (
    <section className="stack">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <h2>Admin dashboard</h2>
        <span><button className="btn alt" onClick={() => load(key)}>Refresh</button>{" "}<button className="btn alt" onClick={logout}>Sign out</button></span>
      </div>

      {s && (
        <>
          <div className="stats">{tiles.map(([label, n, cls]) => <div key={label} className={"stat " + cls}><b>{n}</b>{label}</div>)}</div>
          {decided > 0 && <p className="note">Donors accepted {Math.round((s.acceptedAsks / decided) * 100)}% of the requests they answered.</p>}
          <div className="card bp">
            <h3 style={{ fontSize: 22, marginBottom: 10 }}>Donors by blood group</h3>
            {GROUPS.map((g) => (
              <div className="bar" key={g}><span>{g}</span><i style={{ width: `${(s.donorsByGroup[g] / max) * 70}%` }} /><span>{s.donorsByGroup[g]}</span></div>
            ))}
            <p className="note">Aggregate numbers only. Donor names and contacts are never shown here.</p>
          </div>
        </>
      )}

      <div className="two">
        <form className="card b1" onSubmit={addCamp}>
          <h3 style={{ fontSize: 22 }}>Announce a donation camp</h3>
          <label htmlFor="ct">Camp title</label>
          <input id="ct" required maxLength={100} value={c.title} onChange={(e) => setC({ ...c, title: e.target.value })} />
          <label htmlFor="cl">Location</label>
          <textarea id="cl" required maxLength={200} placeholder="Venue and address" value={c.location} onChange={(e) => setC({ ...c, location: e.target.value })} />
          <div className="row">
            <div><label htmlFor="cd">Date</label><input id="cd" type="date" required min={new Date().toISOString().slice(0, 10)} value={c.campDate} onChange={(e) => setC({ ...c, campDate: e.target.value })} /></div>
            <div><label htmlFor="cti">Time</label><input id="cti" required maxLength={40} placeholder="9:00 am – 3:00 pm" value={c.timeRange} onChange={(e) => setC({ ...c, timeRange: e.target.value })} /></div>
          </div>
          <p style={{ margin: "18px 0 0" }}><button className="btn" type="submit">Add camp</button></p>
        </form>

        <div>
          <h3 style={{ fontSize: 22, marginBottom: 12 }}>All camps</h3>
          {camps.length === 0 && <div className="empty">No camps yet.</div>}
          {camps.map((x) => (
            <div className="camp" key={x.id}>
              <div><b>{fmt(x.campDate)}</b></div>
              <div><b>{x.title}</b><div className="note" style={{ margin: 0 }}>{x.location} · {x.timeRange}</div></div>
              <button className="btn alt" onClick={() => delCamp(x.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 22, marginBottom: 12 }}>Emergency requests</h3>
        {reqs.map((r) => (
          <div className="req" key={r.id}>
            <div className="blob"><i>{r.bloodGroup}</i></div>
            <div><b>{r.units} unit{r.units > 1 ? "s" : ""} · {r.location}</b><div className="note" style={{ margin: 0 }}>{r.urgency} · {r.alerted} alerted · {r.offers} offers</div></div>
            {r.fulfilled ? <span className="tag" style={{ background: "var(--ok)" }}>Closed</span> : <button className="btn" onClick={() => fulfil(r.id)}>Mark fulfilled</button>}
          </div>
        ))}
      </div>
    </section>
  );
}
