import React, { memo } from "react";
import { Link } from "react-router-dom";

export const PRODUCTS = [
  { id: 1, name: "React Masterclass", category: "Course", price: "$49", rating: 4.9, desc: "Complete guide to React 18 with hooks, context, and routing." },
  { id: 2, name: "Node.js Pro", category: "Course", price: "$39", rating: 4.7, desc: "Backend development with Node.js, Express & MongoDB." },
  { id: 3, name: "TypeScript Deep Dive", category: "Book", price: "$29", rating: 4.8, desc: "Master TypeScript from fundamentals to advanced types." },
  { id: 4, name: "CSS Grid & Flexbox", category: "Course", price: "$19", rating: 4.6, desc: "Modern layout techniques every frontend dev must know." },
  { id: 5, name: "System Design Kit", category: "Guide", price: "$59", rating: 4.9, desc: "Interview-ready system design patterns and case studies." },
  { id: 6, name: "Algorithms Toolkit", category: "Book", price: "$35", rating: 4.5, desc: "Data structures and algorithms with JavaScript examples." },
];

const Products = memo(() => (
  <div style={styles.container}>
    <h1 style={styles.heading}>🛍️ Products</h1>
    <p style={styles.sub}>Click a product to view details and reviews (nested routes)</p>
    <div style={styles.grid}>
      {PRODUCTS.map(p => (
        <Link to={`/products/${p.id}`} key={p.id} style={styles.link}>
          <div style={styles.card}>
            <div style={styles.badge}>{p.category}</div>
            <h3 style={styles.name}>{p.name}</h3>
            <p style={styles.desc}>{p.desc}</p>
            <div style={styles.footer}>
              <span style={styles.price}>{p.price}</span>
              <span style={styles.rating}>⭐ {p.rating}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
));

const styles = {
  container: { padding: "40px 28px", maxWidth: "1100px", margin: "0 auto" },
  heading: { color: "#38bdf8", fontSize: "2rem", marginBottom: "8px" },
  sub: { color: "#94a3b8", marginBottom: "32px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" },
  link: { textDecoration: "none" },
  card: { background: "#1e293b", borderRadius: "12px", padding: "24px", border: "1px solid #334155", cursor: "pointer", transition: "border-color 0.2s", ":hover": { borderColor: "#38bdf8" } },
  badge: { display: "inline-block", background: "#0f172a", color: "#38bdf8", fontSize: "0.75rem", padding: "2px 10px", borderRadius: "12px", marginBottom: "10px" },
  name: { color: "#f1f5f9", fontSize: "1.1rem", marginBottom: "8px" },
  desc: { color: "#94a3b8", fontSize: "0.9rem", lineHeight: "1.5", marginBottom: "16px" },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  price: { color: "#22c55e", fontWeight: "bold", fontSize: "1.1rem" },
  rating: { color: "#fbbf24", fontSize: "0.95rem" },
};

export default Products;
