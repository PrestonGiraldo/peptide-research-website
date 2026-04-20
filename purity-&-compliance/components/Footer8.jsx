import React, { useState } from "react";
import { Link } from "react-router-dom";

export function Footer8() {
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => { e.preventDefault(); setEmail(""); };

  return (
    <footer style={{ background: "#141413", color: "#faf9f5", padding: "5rem 5% 2.5rem" }}>
      <div className="container">
        <div className="grid grid-cols-1 gap-16 pb-16 lg:grid-cols-[1fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="block mb-6">
              <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "1.4rem", letterSpacing: "-0.02em", color: "#faf9f5" }}>
                Your<span style={{ color: "#d97757" }}>Co.</span>
              </div>
            </Link>
            <p style={{ fontFamily: "Lora, Georgia, serif", color: "rgba(250,249,245,0.5)", fontSize: "0.9rem", lineHeight: 1.75, maxWidth: 240 }}>
              Research-grade peptides with independently verified purity. For laboratory and research use only.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(250,249,245,0.4)", marginBottom: "1.25rem" }}>Company</p>
            {[["About Us", "/about-us"], ["Purity & Compliance", "/purity-and-compliance"], ["Contact", "/contact"]].map(([label, to]) => (
              <Link key={to} to={to} className="block mb-3" style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.9rem", color: "rgba(250,249,245,0.65)", transition: "color 0.2s ease" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#d97757"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(250,249,245,0.65)"; }}>
                {label}
              </Link>
            ))}
          </div>

          {/* Shop */}
          <div>
            <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(250,249,245,0.4)", marginBottom: "1.25rem" }}>Shop</p>
            {[["All Peptides", "/shop"], ["Product Info", "/product"], ["View COAs", "/purity-and-compliance"]].map(([label, to]) => (
              <Link key={to} to={to} className="block mb-3" style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.9rem", color: "rgba(250,249,245,0.65)", transition: "color 0.2s ease" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#d97757"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(250,249,245,0.65)"; }}>
                {label}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(250,249,245,0.4)", marginBottom: "1.25rem" }}>Stay Updated</p>
            <p style={{ fontFamily: "Lora, Georgia, serif", color: "rgba(250,249,245,0.5)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1rem" }}>New compounds, batch updates, and research resources.</p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required
                style={{ flex: 1, background: "rgba(250,249,245,0.07)", border: "1.5px solid rgba(250,249,245,0.15)", borderRadius: 4, padding: "10px 14px", color: "#faf9f5", fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.85rem", outline: "none", transition: "border-color 0.2s ease" }}
                onFocus={e => { e.target.style.borderColor = "#d97757"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(250,249,245,0.15)"; }} />
              <button type="submit"
                style={{ background: "#d97757", color: "#faf9f5", border: "none", borderRadius: 4, padding: "10px 18px", fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer", whiteSpace: "nowrap", transition: "background 0.2s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#c4663f"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#d97757"; }}>
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(250,249,245,0.12), transparent)", marginBottom: "2rem" }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            {[["Privacy Policy", "#"], ["Terms of Service", "#"], ["Cookie Settings", "#"]].map(([label, href]) => (
              <a key={label} href={href} style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.8rem", color: "rgba(250,249,245,0.4)", transition: "color 0.2s ease" }}
                onMouseEnter={e => { e.currentTarget.style.color = "rgba(250,249,245,0.75)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(250,249,245,0.4)"; }}>
                {label}
              </a>
            ))}
          </div>
          <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.8rem", color: "rgba(250,249,245,0.3)" }}>
            © 2026 Your Company. All products for research use only.
          </p>
        </div>
      </div>
    </footer>
  );
}
