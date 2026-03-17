import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div style={{ textAlign: "center", padding: "100px 20px" }}>
    <div style={{ fontSize: "5rem" }}>404</div>
    <h1 style={{ color: "#38bdf8", fontSize: "2rem" }}>Page Not Found</h1>
    <p style={{ color: "#94a3b8", marginBottom: "28px" }}>The page you're looking for doesn't exist.</p>
    <Link to="/" style={{ background: "#38bdf8", color: "#0f172a", padding: "12px 28px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold" }}>
      Go Home
    </Link>
  </div>
);

export default NotFound;
