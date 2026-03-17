import React, { memo } from "react";
import { useOutletContext } from "react-router-dom";

const REVIEWS_DATA = {
  1: [
    { user: "Alice", rating: 5, comment: "Best React course ever! Extremely detailed and practical." },
    { user: "Bob", rating: 5, comment: "Covered everything I needed. Hooks section was gold." },
    { user: "Carol", rating: 4, comment: "Great content, could use more exercises." },
  ],
  2: [
    { user: "Dave", rating: 5, comment: "Very thorough. REST API section was amazing." },
    { user: "Eve", rating: 4, comment: "Good course, examples were real-world relevant." },
  ],
  3: [
    { user: "Frank", rating: 5, comment: "TypeScript finally makes sense! Great book." },
    { user: "Grace", rating: 5, comment: "Generics chapter alone was worth the price." },
  ],
};

export const ProductOverview = memo(() => {
  const { product } = useOutletContext();
  return (
    <div>
      <h3 style={styles.heading}>📋 Product Overview</h3>
      <p style={styles.text}>This is a detailed overview for <strong style={{ color: "#38bdf8" }}>{product.name}</strong>.</p>
      <div style={styles.infoGrid}>
        <div style={styles.infoItem}><span style={styles.label}>Category</span><span style={styles.value}>{product.category}</span></div>
        <div style={styles.infoItem}><span style={styles.label}>Price</span><span style={styles.value}>{product.price}</span></div>
        <div style={styles.infoItem}><span style={styles.label}>Rating</span><span style={styles.value}>⭐ {product.rating}</span></div>
        <div style={styles.infoItem}><span style={styles.label}>ID</span><span style={styles.value}>#{product.id}</span></div>
      </div>
      <p style={{ color: "#94a3b8", marginTop: "16px", lineHeight: "1.7" }}>
        Navigate to the <strong>Reviews</strong> tab to see nested route in action. 
        The URL changes from <code style={styles.code}>/products/{product.id}</code> to <code style={styles.code}>/products/{product.id}/reviews</code> without a page reload.
      </p>
    </div>
  );
});

export const ProductReviews = memo(() => {
  const { product } = useOutletContext();
  const reviews = REVIEWS_DATA[product.id] || [];
  return (
    <div>
      <h3 style={styles.heading}>💬 Customer Reviews ({reviews.length})</h3>
      <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "16px" }}>
        Route: <code style={styles.code}>/products/{product.id}/reviews</code> — Nested Route Example
      </p>
      {reviews.length === 0 && <p style={{ color: "#94a3b8" }}>No reviews yet.</p>}
      {reviews.map((r, i) => (
        <div key={i} style={styles.reviewCard}>
          <div style={styles.reviewHeader}>
            <span style={styles.avatar}>{r.user[0]}</span>
            <strong style={{ color: "#f1f5f9" }}>{r.user}</strong>
            <span style={styles.stars}>{"⭐".repeat(r.rating)}</span>
          </div>
          <p style={styles.reviewText}>{r.comment}</p>
        </div>
      ))}
    </div>
  );
});

const styles = {
  heading: { color: "#38bdf8", marginBottom: "16px" },
  text: { color: "#94a3b8", marginBottom: "20px" },
  infoGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  infoItem: { background: "#1e293b", borderRadius: "8px", padding: "12px 16px", display: "flex", justifyContent: "space-between" },
  label: { color: "#64748b", fontSize: "0.85rem" },
  value: { color: "#f1f5f9", fontWeight: "600" },
  code: { background: "#1e293b", color: "#38bdf8", padding: "2px 6px", borderRadius: "4px", fontSize: "0.85rem" },
  reviewCard: { background: "#1e293b", borderRadius: "8px", padding: "16px", marginBottom: "12px", border: "1px solid #334155" },
  reviewHeader: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" },
  avatar: { background: "#38bdf8", color: "#0f172a", width: "30px", height: "30px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "0.9rem" },
  stars: { marginLeft: "auto" },
  reviewText: { color: "#94a3b8", lineHeight: "1.6" },
};
