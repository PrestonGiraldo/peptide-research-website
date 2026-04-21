import React from "react";
import { Link } from "react-router-dom";

export function Header62({ eyebrow = "Established", heading = "Research peptides, verified", body = "US-based supplier of high-purity research peptides for independent scientists and biotech teams." }) {
  return (
    <section className="relative overflow-hidden px-[5%] py-24 md:py-32">
      <img src="/images/product-header-bg.jpg" alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "rgba(20,20,19,0.78)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(200,168,75,0.08) 0%, transparent 55%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(200,168,75,0.45), transparent)" }} />

      <div className="container max-w-2xl text-center relative z-10">
        <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#C8A84B", marginBottom: "1.25rem" }}>{eyebrow}</p>
        <div style={{ width: 40, height: 3, background: "#C8A84B", borderRadius: 2, margin: "0 auto 1.75rem" }} />
        <h1 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.75rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#faf9f5", marginBottom: "1.25rem" }}>{heading}</h1>
        <p style={{ fontFamily: "Lora, Georgia, serif", color: "rgba(250,249,245,0.62)", fontSize: "1.05rem", lineHeight: 1.78, marginBottom: "2.25rem" }}>{body}</p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/shop">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "#C8A84B", color: "#faf9f5", border: "none", padding: "13px 32px", borderRadius: 4, fontWeight: 700, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#A8863A"; e.currentTarget.style.boxShadow = "0 6px 18px rgba(200,168,75,0.38)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C8A84B"; e.currentTarget.style.boxShadow = "none"; }}>
              Shop
            </button>
          </Link>
          <Link to="/purity-and-compliance">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "transparent", color: "#faf9f5", border: "1.5px solid rgba(250,249,245,0.3)", padding: "13px 32px", borderRadius: 4, fontWeight: 600, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.65)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.3)"; }}>
              Learn more
            </button>
          </Link>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #faf9f5)" }} />
    </section>
  );
}
