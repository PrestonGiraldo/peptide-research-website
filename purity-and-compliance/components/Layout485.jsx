import { Button } from "@relume_io/relume-ui";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { RxChevronRight } from "react-icons/rx";

const features = [
  {
    number: "01",
    label: "Analyzed",
    heading: "Every batch independently tested",
    body: "No batch leaves our facility without third-party analysis. HPLC, LC-MS, and endotoxin screening are run at accredited ISO 17025 laboratories. Every test is documented and traceable.",
  },
  {
    number: "02",
    label: "Documented",
    heading: "Full chain of custody on file",
    body: "Raw material certificates, synthesis records, QC sign-offs, and final COAs are retained for every batch. You can request documentation for any order at any time.",
  },
  {
    number: "03",
    label: "Shipped",
    heading: "COA included with every order",
    body: "Your certificate of analysis ships with your order and is accessible digitally before purchase. Purity results, testing method, and lab details are all clearly stated.",
  },
];

function FeatureCard({ feature, children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const animatedWidth = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });
  const widthStyle = { width: useTransform(animatedWidth, [0, 1], ["0%", "100%"]) };

  return (
    <div className="flex flex-col items-start justify-center py-8 md:py-0">
      <div ref={ref} className="mb-8 mt-8 h-0.5 w-full md:mt-0" style={{ background: "rgba(20,20,19,0.12)" }}>
        <motion.div className="h-0.5" style={{ ...widthStyle, background: "#C8A84B" }} />
      </div>
      {children}
    </div>
  );
}

function useScrollCounter() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0.4, 0.5, 0.65, 0.75], ["0%", "-33.5%", "-33.5%", "-66.5%"]);
  return { ref, y };
}

export function Layout485() {
  const scroller = useScrollCounter();
  return (
    <section ref={scroller.ref} className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="relative grid auto-cols-fr grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-[0.75fr_1fr] md:gap-y-16 lg:grid-cols-[max-content_1fr] lg:gap-x-20">
          <div className="static top-[20%] hidden h-56 overflow-hidden md:sticky md:flex md:items-start">
            <motion.div className="text-center" style={{ y: scroller.y }}>
              {["01", "02", "03"].map((n) => (
                <div key={n} style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(5rem, 12vw, 13rem)", lineHeight: 1, color: "#141413", letterSpacing: "-0.04em" }}>
                  {n}
                </div>
              ))}
            </motion.div>
          </div>

          <div className="grid auto-cols-fr grid-cols-1 gap-x-12 gap-y-16 md:gap-y-28">
            {features.map((f) => (
              <FeatureCard key={f.number} feature={f}>
                <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A84B", marginBottom: "0.75rem" }}>{f.label}</p>
                <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(1.6rem, 3vw, 2.25rem)", letterSpacing: "-0.03em", color: "#141413", lineHeight: 1.15, marginBottom: "1rem" }}>
                  {f.heading}
                </h2>
                <p style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", lineHeight: 1.75, marginBottom: "1.5rem" }}>{f.body}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Button title="Details" variant="secondary">Details</Button>
                  <Button title="Learn" variant="link" size="link" iconRight={<RxChevronRight />}>Learn</Button>
                </div>
              </FeatureCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
