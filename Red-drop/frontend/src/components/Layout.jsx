import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useStored, useToast } from "../hooks";

const links = [
  ["/", "Home"], ["/donate", "Donate"], ["/find", "Find a donor"], ["/emergency", "Emergency"],
  ["/camps", "Camps"], ["/track", "Track request"], ["/learn", "Learn"],
];

export default function Layout() {
  const [me, setMe] = useStored("rd-me", null); // { code, token } of this device's donor
  const [toast, say] = useToast();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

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
        <Outlet context={{ me, setMe, say }} />
        <footer>
          Sample data for a YRC demonstration. In a medical emergency, contact the hospital blood bank or ambulance
          service first. Volunteers for a Better World – spreading kindness, inspiring change. · <Link to="/admin">Admin</Link>
        </footer>
      </div>
      <div className={"toast" + (toast ? " show" : "")} role="status">{toast}</div>
    </>
  );
}
