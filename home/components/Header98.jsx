import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export function Header98() {
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    [headlineRef, subRef, ctaRef, statsRef].forEach((ref, i) => {
      if (!ref.current) return;
      setTimeout(() => {
        ref.current.style.opacity = "1";
        ref.current.style.transform = "translateY(0)";
      }, 100 + i * 150);
    });
  }, []);

  const anim = { opacity: 0, transform: "translateY(32px)", transition: "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)" };

  return (
    <section className="relative overflow-hidden" style={{ minHeight: "92vh" }}>
      {/* Real generated image */}
      <img src="/images/hero-bg.jpg" alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "center" }} />
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(20,20,19,0.72) 0%, rgba(20,20,19,0.55) 50%, rgba(20,20,19,0.82) 100%)" }} />
      {/* Colour glows */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 28% 55%, rgba(200,168,75,0.12) 0%, transparent 50%)" }} />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(to right, transparent, #C8A84B 30%, #B8963A 70%, transparent)" }} />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32 md:py-48" style={{ minHeight: "92vh" }}>
        <div ref={headlineRef} style={anim}>
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border text-xs font-semibold tracking-widest uppercase"
            style={{ borderColor: "rgba(200,168,75,0.4)", color: "#C8A84B", background: "rgba(200,168,75,0.08)", fontFamily: "Poppins, Arial, sans-serif" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Research Use Only · 99%+ Purity Verified
          </div>
          <h1 className="max-w-4xl mx-auto mb-6"
            style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(2.8rem, 6vw, 5.25rem)", lineHeight: 1.06, letterSpacing: "-0.03em", color: "#faf9f5" }}>
            Research peptides{" "}<span style={{ color: "#C8A84B" }}>trusted</span>{" "}by serious labs
          </h1>
        </div>

        <p ref={subRef} className="max-w-xl mb-10 text-lg mx-auto"
          style={{ ...anim, fontFamily: "Lora, Georgia, serif", color: "rgba(250,249,245,0.72)", lineHeight: 1.78 }}>
          Every batch independently verified. Certified documentation shipped with every order. Domestic fulfilment in 1–3 days.
        </p>

        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-4" style={anim}>
          <Link to="/shop">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "#C8A84B", color: "#faf9f5", border: "none", padding: "15px 36px", borderRadius: 4, fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.01em", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#A8863A"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(200,168,75,0.45)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C8A84B"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
              Shop peptides
            </button>
          </Link>
          <Link to="/purity-and-compliance">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", background: "transparent", color: "#faf9f5", border: "1.5px solid rgba(250,249,245,0.35)", padding: "15px 36px", borderRadius: 4, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.75)"; e.currentTarget.style.background = "rgba(250,249,245,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(250,249,245,0.35)"; e.currentTarget.style.background = "transparent"; }}>
              View COAs
            </button>
          </Link>
        </div>

        <div ref={statsRef} className="mt-20 flex flex-wrap justify-center gap-10 md:gap-20" style={anim}>
          {[{ value: "99%+", label: "Purity verified" }, { value: "100+", label: "Compounds" }, { value: "1–3", label: "Day shipping" }, { value: "24/7", label: "Support" }].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#C8A84B", letterSpacing: "-0.03em" }}>{value}</div>
              <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.68rem", color: "rgba(250,249,245,0.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 3 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #faf9f5)" }} />
    </section>
  );
}
