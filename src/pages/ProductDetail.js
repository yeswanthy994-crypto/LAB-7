import React, { memo } from "react";
import { useParams, Link, Outlet, NavLink } from "react-router-dom";
import { PRODUCTS } from "./Products";

const ProductDetail = memo(() => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  if (!product) return <div style={styles.error}>❌ Product not found. <Link to="/products">Go back</Link></div>;

  return (
    <div style={styles.container}>
      <Link to="/products" style={styles.back}>← Back to Products</Link>
      <div style={styles.card}>
        <span style={styles.badge}>{product.category}</span>
        <h1 style={styles.title}>{product.name}</h1>
        <p style={styles.desc}>{product.desc}</p>
        <div style={styles.row}>
          <span style={styles.price}>{product.price}</span>
          <span style={styles.rating}>⭐ {product.rating} / 5.0</span>
        </div>
      </div>

      <div style={styles.tabs}>
        <NavLink to={`/products/${id}`} end style={({ isActive }) => ({ ...styles.tab, ...(isActive ? styles.activeTab : {}) })}>
          Overview
        </NavLink>
        <NavLink to={`/products/${id}/reviews`} style={({ isActive }) => ({ ...styles.tab, ...(isActive ? styles.activeTab : {}) })}>
          Reviews
        </NavLink>
      </div>

      {/* Nested route outlet */}
      <div style={styles.outlet}>
        <Outlet context={{ product }} />
      </div>
    </div>
  );
});

const styles = {
  container: { padding: "40px 28px", maxWidth: "800px", margin: "0 auto" },
  back: { color: "#38bdf8", textDecoration: "none", fontSize: "0.95rem" },
  card: { background: "#1e293b", borderRadius: "12px", padding: "28px", margin: "20px 0", border: "1px solid #334155" },
  badge: { display: "inline-block", background: "#0f172a", color: "#38bdf8", fontSize: "0.75rem", padding: "2px 10px", borderRadius: "12px", marginBottom: "12px" },
  title: { color: "#f1f5f9", fontSize: "1.8rem", marginBottom: "12px" },
  desc: { color: "#94a3b8", lineHeight: "1.7", marginBottom: "20px" },
  row: { display: "flex", gap: "20px", alignItems: "center" },
  price: { color: "#22c55e", fontWeight: "bold", fontSize: "1.3rem" },
  rating: { color: "#fbbf24", fontSize: "1rem" },
  tabs: { display: "flex", gap: "4px", marginBottom: "4px" },
  tab: { padding: "10px 24px", background: "#1e293b", color: "#94a3b8", borderRadius: "8px 8px 0 0", textDecoration: "none", border: "1px solid #334155", borderBottom: "none" },
  activeTab: { background: "#0f172a", color: "#38bdf8", borderColor: "#38bdf8" },
  outlet: { background: "#0f172a", borderRadius: "0 8px 8px 8px", padding: "24px", border: "1px solid #334155" },
  error: { padding: "40px", textAlign: "center", color: "#f87171" },
};

export default ProductDetail;
