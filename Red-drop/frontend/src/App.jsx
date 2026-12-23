import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import Find from "./pages/Find";
import Emergency from "./pages/Emergency";
import Camps from "./pages/Camps";
import Track from "./pages/Track";
import Learn from "./pages/Learn";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="donate" element={<Donate />} />
        <Route path="find" element={<Find />} />
        <Route path="emergency" element={<Emergency />} />
        <Route path="camps" element={<Camps />} />
        <Route path="track" element={<Track />} />
        <Route path="learn" element={<Learn />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
