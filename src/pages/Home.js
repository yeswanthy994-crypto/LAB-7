import React, { memo } from "react";
import { Link } from "react-router-dom";

const Home = memo(() => (
  <div style={styles.container}>
    <div style={styles.hero}>
      <h1 style={styles.title}>Welcome to SPADemo 🚀</h1>
      <p style={styles.subtitle}>A complete React SPA with routing, protected pages & form validation</p>
      <Link to="/products" style={styles.cta}>Browse Products →</Link>
    </div>
    <div style={styles.grid}>
      {features.map((f, i) => (
        <div key={i} style={styles.card}>
          <span style={styles.icon}>{f.icon}</span>
          <h3>{f.title}</h3>
          <p style={styles.desc}>{f.desc}</p>
        </div>
      ))}
    </div>
  </div>
));

const features = [
  { icon: "🗺️", title: "SPA Routing", desc: "Navigate without full page reloads using react-router-dom v6" },
  { icon: "🔒", title: "Protected Routes", desc: "Auth-gated pages redirect unauthenticated users to login" },
  { icon: "📦", title: "Dynamic Routes", desc: "Product detail pages via /products/:id with nested reviews" },
  { icon: "📝", title: "Form Validation", desc: "Controlled inputs with real-time validation pipelines" },
  { icon: "⚡", title: "Render Boundaries", desc: "React.memo prevents unnecessary re-renders" },
  { icon: "🧩", title: "Nested Routes", desc: "Child routes rendered inside parent layout components" },
];

const styles = {
  container: { padding: "40px 28px", maxWidth: "1100px", margin: "0 auto" },
  hero: { textAlign: "center", padding: "60px 20px", background: "linear-gradient(135deg,#1e293b,#0f172a)", borderRadius: "16px", marginBottom: "40px" },
  title: { fontSize: "2.5rem", color: "#38bdf8", marginBottom: "12px" },
  subtitle: { color: "#94a3b8", fontSize: "1.1rem", marginBottom: "28px" },
  cta: { background: "#38bdf8", color: "#0f172a", padding: "12px 28px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold", fontSize: "1rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "20px" },
  card: { background: "#1e293b", borderRadius: "12px", padding: "24px", border: "1px solid #334155" },
  icon: { fontSize: "2rem" },
  desc: { color: "#94a3b8", marginTop: "8px", lineHeight: "1.6" },
};

export default Home;
