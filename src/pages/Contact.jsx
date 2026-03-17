import React, { useState, useCallback, memo } from "react";

// Validation pipeline
const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = "Name is required.";
  else if (fields.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!fields.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Enter a valid email address.";

  if (!fields.subject.trim()) errors.subject = "Subject is required.";

  if (!fields.message.trim()) errors.message = "Message is required.";
  else if (fields.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";

  return errors;
};

const INIT = { name: "", email: "", subject: "", message: "" };

// Isolated sub-component — rendering boundary
const FormField = memo(({ label, type = "text", id, value, onChange, error, placeholder, rows }) => (
  <div style={styles.fieldGroup}>
    <label style={styles.label}>{label}</label>
    {rows ? (
      <textarea id={id} value={value} onChange={onChange} placeholder={placeholder} rows={rows}
        style={{ ...styles.input, ...styles.textarea, ...(error ? styles.inputError : {}) }} />
    ) : (
      <input type={type} id={id} value={value} onChange={onChange} placeholder={placeholder}
        style={{ ...styles.input, ...(error ? styles.inputError : {}) }} />
    )}
    {error && <span style={styles.errorMsg}>⚠ {error}</span>}
  </div>
));

const Contact = memo(() => {
  const [fields, setFields] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setFields(prev => ({ ...prev, [id]: value }));
    if (touched[id]) {
      const errs = validate({ ...fields, [id]: value });
      setErrors(prev => ({ ...prev, [id]: errs[id] || "" }));
    }
  }, [fields, touched]);

  const handleBlur = useCallback((e) => {
    const { id } = e.target;
    setTouched(prev => ({ ...prev, [id]: true }));
    const errs = validate(fields);
    setErrors(prev => ({ ...prev, [id]: errs[id] || "" }));
  }, [fields]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  const handleReset = () => { setFields(INIT); setErrors({}); setTouched({}); setSubmitted(false); };

  if (submitted) return (
    <div style={styles.successBox}>
      <div style={styles.successIcon}>✅</div>
      <h2 style={{ color: "#22c55e" }}>Message Sent!</h2>
      <p style={{ color: "#94a3b8" }}>Thanks <strong>{fields.name}</strong>, we'll reply to <strong>{fields.email}</strong> shortly.</p>
      <button onClick={handleReset} style={styles.resetBtn}>Send Another Message</button>
    </div>
  );

  const makeProps = (id, label, placeholder, extra = {}) => ({
    id, label, placeholder,
    value: fields[id],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[id] ? errors[id] : "",
    ...extra
  });

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📬 Contact Us</h1>
        <p style={styles.sub}>Protected route — only visible when logged in</p>
      </div>

      {errorCount > 0 && Object.values(touched).some(Boolean) && (
        <div style={styles.errorSurface}>
          ⚠ Please fix {errorCount} error{errorCount > 1 ? "s" : ""} before submitting.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={styles.form}>
        <FormField {...makeProps("name", "Full Name", "John Doe")} />
        <FormField {...makeProps("email", "Email Address", "john@example.com", { type: "email" })} />
        <FormField {...makeProps("subject", "Subject", "Feedback about...")} />
        <FormField {...makeProps("message", "Message", "Write your message here...", { rows: 5 })} />

        <div style={styles.actions}>
          <button type="button" onClick={handleReset} style={styles.clearBtn}>Clear</button>
          <button type="submit" style={styles.submitBtn}>Send Message →</button>
        </div>
      </form>
    </div>
  );
});

const styles = {
  container: { padding: "40px 28px", maxWidth: "600px", margin: "0 auto" },
  header: { marginBottom: "32px" },
  title: { color: "#38bdf8", fontSize: "2rem", marginBottom: "8px" },
  sub: { color: "#64748b", fontSize: "0.9rem" },
  form: { background: "#1e293b", borderRadius: "16px", padding: "32px", border: "1px solid #334155" },
  fieldGroup: { marginBottom: "20px" },
  label: { display: "block", color: "#cbd5e1", marginBottom: "6px", fontWeight: "500", fontSize: "0.9rem" },
  input: { width: "100%", background: "#0f172a", border: "1.5px solid #334155", borderRadius: "8px", padding: "10px 14px", color: "#f1f5f9", fontSize: "0.95rem", outline: "none", boxSizing: "border-box" },
  textarea: { resize: "vertical", fontFamily: "inherit" },
  inputError: { borderColor: "#f87171" },
  errorMsg: { display: "block", color: "#f87171", fontSize: "0.8rem", marginTop: "4px" },
  errorSurface: { background: "#450a0a", border: "1px solid #f87171", color: "#f87171", borderRadius: "8px", padding: "12px 16px", marginBottom: "20px", fontSize: "0.9rem" },
  actions: { display: "flex", gap: "12px", marginTop: "8px" },
  submitBtn: { flex: 1, background: "#38bdf8", color: "#0f172a", border: "none", borderRadius: "8px", padding: "12px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" },
  clearBtn: { background: "#334155", color: "#94a3b8", border: "none", borderRadius: "8px", padding: "12px 20px", cursor: "pointer" },
  successBox: { textAlign: "center", padding: "80px 40px", maxWidth: "500px", margin: "0 auto" },
  successIcon: { fontSize: "4rem", marginBottom: "16px" },
  resetBtn: { background: "#38bdf8", color: "#0f172a", border: "none", borderRadius: "8px", padding: "12px 28px", fontWeight: "bold", cursor: "pointer", marginTop: "20px" },
};

export default Contact;
