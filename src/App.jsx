import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../home/index.jsx";
import AboutUs from "../about-us/index.jsx";
import Contact from "../contact/index.jsx";
import Product from "../product/index.jsx";
import PurityCompliance from "../purity-and-compliance/index.jsx";
import Shop from "../shop/index.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product" element={<Product />} />
      <Route path="/purity-and-compliance" element={<PurityCompliance />} />
      <Route path="/shop" element={<Shop />} />
    </Routes>
  );
}
