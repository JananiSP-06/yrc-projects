import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api";
import { useStored } from "../hooks";

export default function Camps() {
  const { say } = useOutletContext();
  const [camps, setCamps] = useState(null);
  const [reminded, setReminded] = useStored("rd-reminders", []);
  useEffect(() => { api.camps().then(setCamps).catch(() => setCamps([])); }, []);

  function toggle(id) {
    const on = !reminded.includes(id);
    setReminded(on ? [...reminded, id] : reminded.filter((x) => x !== id));
    say(on ? "We’ll remind you before the camp." : "Reminder removed.");
  }

  return (
    <section>
      <h2>Donation camps</h2>
      <p className="sub">Announced by the Red Drop team. Tap Remind me on any camp you plan to attend.</p>
      {camps?.length === 0 && <div className="empty">No camps announced yet. Check back soon.</div>}
      {camps?.map((c) => {
        const d = new Date(c.campDate), on = reminded.includes(c.id);
        return (
          <div className="camp" key={c.id}>
            <div className="date"><b>{String(d.getDate()).padStart(2, "0")}</b>{d.toLocaleString("en-GB", { month: "short" })}</div>
            <div>
              <h3 style={{ fontSize: 21 }}>{c.title}</h3>
              <div className="note" style={{ margin: "2px 0 0" }}>{c.location} · {c.timeRange}</div>
            </div>
            <button className={"btn " + (on ? "" : "alt")} aria-pressed={on} onClick={() => toggle(c.id)}>
              {on ? "Reminder on ✓" : "Remind me"}
            </button>
          </div>
        );
      })}
    </section>
  );
}
