import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useStored, useToast } from "../hooks";
import ErrorBoundary from "./ErrorBoundary";

const links = [
  ["/", "Home"], ["/donate", "Donate"], ["/find", "Find a donor"], ["/emergency", "Emergency"],
  ["/camps", "Camps"], ["/track", "Track request"], ["/learn", "Learn"],
];

export default function Layout() {
  const [me, setMe] = useStored("rd-me", null); // { code, token } of this device's donor
  const [toast, say] = useToast();
  const [waking, setWaking] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // api.js announces when it is waiting for a sleeping server to wake up.
  useEffect(() => {
    const on = () => setWaking(true), off = () => setWaking(false);
    window.addEventListener("rd-waking", on);
    window.addEventListener("rd-awake", off);
    return () => { window.removeEventListener("rd-waking", on); window.removeEventListener("rd-awake", off); };
  }, []);

  return (
    <>
      <div className="wrap">
        <header className="top">
          <Link className="pill" to="/"><span className="dot" />Red Drop</Link>
          <nav aria-label="Main">
            {links.map(([to, text]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => "pill" + (isActive ? " active" : "")}>{text}</NavLink>
            ))}
          </nav>
        </header>
        {waking && (
          <div role="status" style={{ background: "var(--warn)", border: "3px solid var(--ink)", borderRadius: 16, padding: "10px 16px", margin: "16px 0", fontWeight: 700 }}>
            Waking up the server… free hosting sleeps when idle. This can take up to a minute.
          </div>
        )}
        <ErrorBoundary resetKey={pathname}>
          <Outlet context={{ me, setMe, say }} />
        </ErrorBoundary>
        <footer>
          Sample data for a YRC demonstration. In a medical emergency, contact the hospital blood bank or ambulance
          service first. Volunteers for a Better World – spreading kindness, inspiring change. · <Link to="/admin">Admin</Link>
        </footer>
      </div>
      <div className={"toast" + (toast ? " show" : "")} role="status">{toast}</div>
    </>
  );
}