import { fmt, statusLabel } from "../utils";

// Only public fields: code, group, location, status, last donated.
export default function DonorCard({ d, children }) {
  const [kind, text] = statusLabel(d);
  return (
    <article className="dcard">
      <div className="dtop">
        <div className="blob"><i>{d.bloodGroup}</i></div>
        <div>
          <b>Donor {d.code}</b>
          <small>{d.location || "Location not set"} · last gave {d.lastDonated ? fmt(d.lastDonated) : "not yet"}</small>
          <span className={"st " + kind}>{text}</span>
        </div>
      </div>
      {children}
    </article>
  );
}
