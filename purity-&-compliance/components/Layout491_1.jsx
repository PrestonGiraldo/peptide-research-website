import { Button } from "@relume_io/relume-ui";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { RxChevronRight } from "react-icons/rx";

const tabs = [
  {
    heading: "Chain of custody",
    body: "From synthesis to your door, every step of the supply chain is documented. Raw materials, manufacturing records, and QC sign-offs are retained for full traceability.",
    img: "/images/product-bpc157.jpg",
  },
  {
    heading: "Certificates of analysis",
    body: "Batch-specific COAs are generated for every product and made available before purchase. Each report includes HPLC chromatogram, MS data, and purity percentage.",
    img: "/images/product-tb500.jpg",
  },
  {
    heading: "cGMP manufacturing",
    body: "All peptides are synthesised and lyophilised in US facilities operating under current Good Manufacturing Practice guidelines with documented SOPs.",
    img: "/images/product-ipamorelin.jpg",
  },
];

export function Layout491_1() {
  const [active, setActive] = useState(0);
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28" style={{ background: "#f5f2ec" }}>
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#d97757", marginBottom: "0.75rem" }}>Documentation</p>
          <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", letterSpacing: "-0.03em", color: "#141413", lineHeight: 1.1, marginBottom: "1rem" }}>
            Full compliance, documented end-to-end
          </h2>
          <p style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", lineHeight: 1.75 }}>
            Our compliance framework covers every step — from raw material to final delivery.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button title="View COAs" variant="secondary">View COAs</Button>
            <Button title="Learn more" variant="link" size="link" iconRight={<RxChevronRight />}>Learn more</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden order-2 md:order-1" style={{ aspectRatio: "4/3" }}>
            <AnimatePresence mode="wait">
              <motion.img key={active} src={tabs[active].img} alt={tabs[active].heading}
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }} />
            </AnimatePresence>
          </div>

          <div className="order-1 md:order-2">
            {tabs.map((tab, i) => (
              <div key={i} onClick={() => setActive(i)}
                className="cursor-pointer border-b py-6"
                style={{ borderColor: "rgba(20,20,19,0.12)", opacity: active === i ? 1 : 0.3, transition: "opacity 0.2s ease" }}>
                <h3 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#141413", marginBottom: active === i ? "0.75rem" : 0 }}>
                  {tab.heading}
                </h3>
                {active === i && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                    style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", lineHeight: 1.75, fontSize: "0.95rem" }}>
                    {tab.body}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
