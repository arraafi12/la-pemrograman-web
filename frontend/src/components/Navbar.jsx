import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "#561184ff", padding: "15px", color: "white" }}>
      <Link style={{ marginRight: 20, color: "white" }} to="/">Input</Link>
      <Link style={{ color: "white" }} to="/tampilkan">Tampilkan Data</Link>
    </nav>
  );
}