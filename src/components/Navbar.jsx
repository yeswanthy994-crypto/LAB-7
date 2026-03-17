import React, { memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = memo(() => {
  const { isLoggedIn, login, logout } = useAuth();
  const navigate = useNavigate();

  const handleAuth = () => {
    if (isLoggedIn) { logout(); navigate("/"); }
    else { login(); navigate("/contact"); }
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>⚛ SPADemo</span>
      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/products">Products</Link>
        <Link style={styles.link} to="/contact">Contact</Link>
        <button onClick={handleAuth} style={styles.btn}>
          {isLoggedIn ? "🚪 Logout" : "🔐 Login"}
        </button>
        {isLoggedIn && <span style={styles.badge}>✓ Logged In</span>}
      </div>
    </nav>
  );
});

const styles = {
  nav: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 28px", background:"#1e293b", color:"#fff", position:"sticky", top:0, zIndex:100 },
  brand: { fontSize:"1.3rem", fontWeight:"bold", color:"#38bdf8" },
  links: { display:"flex", gap:"16px", alignItems:"center" },
  link: { color:"#cbd5e1", textDecoration:"none", fontWeight:"500" },
  btn: { background:"#38bdf8", border:"none", color:"#0f172a", padding:"6px 16px", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" },
  badge: { background:"#22c55e", color:"#fff", padding:"3px 10px", borderRadius:"12px", fontSize:"0.8rem" }
};

export default Navbar;
