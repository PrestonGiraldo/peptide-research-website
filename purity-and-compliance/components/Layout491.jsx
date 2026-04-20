import { Button } from "@relume_io/relume-ui";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { RxChevronRight } from "react-icons/rx";

const tabs = [
  {
    heading: "Independent lab testing",
    body: "We use accredited third-party laboratories across the US. Each facility maintains ISO 17025 standards and provides detailed analytical reports for purity, identity, and potency.",
    img: "/images/about-bg.jpg",
  },
  {
    heading: "HPLC & LC-MS analysis",
    body: "High-performance liquid chromatography and mass spectrometry are run on every batch. Results are compared against reference standards before any product is released.",
    img: "/images/cta-bg.jpg",
  },
  {
    heading: "Endotoxin & sterility",
    body: "Bacterial endotoxin testing and sterility checks are conducted per batch. We do not ship any injectable compound that has not passed both screens.",
    img: "/images/hero-bg.jpg",
  },
];

export function Layout491() {
  const [active, setActive] = useState(0);
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A84B", marginBottom: "0.75rem" }}>Tested</p>
          <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", letterSpacing: "-0.03em", color: "#141413", lineHeight: 1.1, marginBottom: "1rem" }}>
            Third-party verification for every batch
          </h2>
          <p style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", lineHeight: 1.75 }}>
            Every peptide is tested by independent laboratories before shipment. No shortcuts, no exceptions.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button title="View COAs" variant="secondary">View COAs</Button>
            <Button title="Learn more" variant="link" size="link" iconRight={<RxChevronRight />}>Learn more</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div>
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

          <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <AnimatePresence mode="wait">
              <motion.img key={active} src={tabs[active].img} alt={tabs[active].heading}
                className="w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
