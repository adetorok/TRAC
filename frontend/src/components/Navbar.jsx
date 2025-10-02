import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>
      <Link to="/sponsor">Sponsor / CRO</Link>
      <Link to="/site">Sites / Vendors</Link>
      <span style={{marginLeft:'auto', opacity:0.8}}>{loc.pathname}</span>
    </nav>
  );
}
