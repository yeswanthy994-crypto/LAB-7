import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = memo(() => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/contact");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🔐</div>
        <h1 style={styles.title}>Login Required</h1>
        <p style={styles.sub}>The <strong>Contact</strong> page is a protected route.<br/>You must be logged in to access it.</p>
        <div style={styles.info}>
          <p style={{ color: "#fbbf24", margin: 0 }}>⚡ This is a simulated login for demo purposes.</p>
        </div>
        <button onClick={handleLogin} style={styles.btn}>
          🚀 Login & Continue to Contact
        </button>
      </div>
    </div>
  );
});

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "70vh", padding: "20px" },
  card: { background: "#1e293b", borderRadius: "16px", padding: "48px 40px", textAlign: "center", border: "1px solid #334155", maxWidth: "420px", width: "100%" },
  icon: { fontSize: "3.5rem", marginBottom: "16px" },
  title: { color: "#38bdf8", fontSize: "1.8rem", marginBottom: "12px" },
  sub: { color: "#94a3b8", lineHeight: "1.7", marginBottom: "24px" },
  info: { background: "#0f172a", border: "1px solid #854d0e", borderRadius: "8px", padding: "12px 16px", marginBottom: "24px" },
  btn: { background: "#38bdf8", color: "#0f172a", border: "none", borderRadius: "8px", padding: "14px 32px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem", width: "100%" },
};

export default Login;
