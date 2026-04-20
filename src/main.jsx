import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// Scroll-reveal: adds .visible to any .reveal element when it enters view
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  const observe = () =>
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  observe();
  // Re-run after route changes settle
  const mo = new MutationObserver(observe);
  mo.observe(document.body, { childList: true, subtree: true });
}

document.addEventListener("DOMContentLoaded", initScrollReveal);
setTimeout(initScrollReveal, 300);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
