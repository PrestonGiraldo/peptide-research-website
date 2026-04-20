import React from "react";

const reviewers = [
  { name: "Dr. Sarah Chen", role: "Research Biochemist", initials: "SC", color: "#C8A84B",
    quote: "The COA documentation is the most thorough I have seen from any domestic supplier. HPLC results match their published specs every single batch." },
  { name: "Marcus Webb", role: "Independent Researcher", initials: "MW", color: "#B8963A",
    quote: "Fast shipping, consistent purity, and a team that actually answers technical questions. I have been ordering for two years with zero issues." },
  { name: "Dr. Priya Nair", role: "Biotech Lab Director", initials: "PN", color: "#788c5d",
    quote: "Switched from an overseas supplier after a failed batch. Every order since has passed our in-house QC on the first test. Night and day difference." },
];

export function Testimonial22() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28" style={{ background: "#faf9f5" }}>
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20 text-center">
          <div style={{ width: 40, height: 3, background: "#C8A84B", borderRadius: 2, margin: "0 auto 1.25rem" }} />
          <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A84B", marginBottom: "0.75rem" }}>Testimonials</p>
          <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", letterSpacing: "-0.03em", color: "#141413", lineHeight: 1.1 }}>
            Trusted by researchers
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviewers.map((r) => (
            <div key={r.name} className="flex flex-col p-8 rounded" style={{ background: "#fff", border: "1px solid rgba(20,20,19,0.08)", transition: "box-shadow 0.2s ease, transform 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(20,20,19,0.1)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ color: r.color, fontSize: "2rem", lineHeight: 1, marginBottom: "1.25rem", fontFamily: "Georgia, serif" }}>"</div>
              <p style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", fontSize: "0.95rem", lineHeight: 1.78, flex: 1, marginBottom: "1.75rem", fontStyle: "italic" }}>
                {r.quote}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 44, height: 44, background: r.color, color: "#faf9f5", fontFamily: "Poppins, Arial, sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.02em" }}>
                  {r.initials}
                </div>
                <div>
                  <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#141413" }}>{r.name}</div>
                  <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.75rem", color: "#8a8a88" }}>{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

