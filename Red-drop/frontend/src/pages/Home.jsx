import { Link } from "react-router-dom";

const doors = [
  { to: "/donate", cls: "b1", tag: "Donate", title: "Become a donor", text: "Register in a minute and set when you’re free.", foot: "REGISTER → AVAILABILITY" },
  { to: "/find", cls: "b2", tag: "Search", title: "Find a donor", text: "Pick a blood group and see who is willing nearby.", foot: "BLOOD GROUP → DONORS" },
  { to: "/emergency", cls: "b3", tag: "Urgent", title: "Need blood now", text: "Post a request and alert matching donors at once.", foot: "EMERGENCY → ALERT" },
];

export default function Home() {
  return (
    <section style={{ paddingTop: 28 }}>
      <span className="pill"><span className="dot" />Youth Red Cross · Volunteers for a Better World</span>
      <h1>Willing to give.<br /><span>Never exposed.</span></h1>
      <p className="sub">
        Red Drop connects people who need blood with volunteers who are ready to give it. Donors show up as a blood
        group and a place, never a name or number, until they say yes.
      </p>
      <div className="doors">
        {doors.map((d) => (
          <Link key={d.to} className={"card door " + d.cls} to={d.to}>
            <span className="go">→</span><small>{d.tag}</small><h3>{d.title}</h3><p>{d.text}</p><hr /><b>{d.foot}</b>
          </Link>
        ))}
      </div>
      <nav aria-label="More">
        <b style={{ alignSelf: "center", fontSize: 14 }}>ALSO INSIDE</b>
        <Link className="pill" to="/camps">Donation camps</Link>
        <Link className="pill" to="/track">Track a request</Link>
        <Link className="pill" to="/learn">Learn</Link>
      </nav>
      <h2 style={{ marginTop: 48 }}>Our privacy promise</h2>
      <div className="card b2" style={{ maxWidth: 720 }}>
        <p style={{ margin: "0 0 8px" }}><b>Shown:</b> blood group, the place a donor typed, availability and a donor code.</p>
        <p style={{ margin: "0 0 8px" }}><b>Hidden:</b> name, phone and email.</p>
        <p style={{ margin: 0 }}><b>Shared only when:</b> a donor accepts a request. Then each side sees the other’s contact. Pausing availability removes you from every search straight away.</p>
      </div>
    </section>
  );
}
