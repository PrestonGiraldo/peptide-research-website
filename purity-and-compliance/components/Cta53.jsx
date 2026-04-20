import React from "react";
import { Link } from "react-router-dom";

export function Cta53() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 px-6">
      <img src="/images/cta-bg.jpg" alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center" }} />
      <div className="absolute inset-0" style={{ background: "rgba(20,20,19,0.82)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(217,119,87,0.09) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(217,119,87,0.5), transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(106,155,204,0.35), transparent)" }} />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div style={{ width: 48, height: 3, background: "#d97757", borderRadius: 2 }} />
        </div>
        <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.75rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#faf9f5", marginBottom: "1.25rem" }}>
          Transparency is{" "}<span style={{ color: "#d97757" }}>not optional</span>
        </h2>
        <p style={{ fontFamily: "Lora, Georgia, serif", color: "rgba(250,249,245,0.65)", fontSize: "1.0625rem", lineHeight: 1.78, marginBottom: "2.5rem" }}>
          Every peptide ships with certified documentation from independent labs. HPLC, LC-MS, endotoxin, and sterility testing — all on file, all accessible.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/purity-and-compliance">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "#d97757", color: "#faf9f5", border: "none", padding: "15px 36px", borderRadius: 4, fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c4663f"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(217,119,87,0.4)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#d97757"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
              View COAs
            </button>
          </Link>
          <Link to="/about-us">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "transparent", color: "#faf9f5", border: "1.5px solid rgba(250,249,245,0.35)", padding: "15px 36px", borderRadius: 4, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.75)"; e.currentTarget.style.background = "rgba(250,249,245,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.35)"; e.currentTarget.style.background = "transparent"; }}>
              Our process
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
