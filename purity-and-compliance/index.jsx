import React from "react";
import { Navbar2 } from "./components/Navbar2";
import { Header62 } from "./components/Header62";
import { Layout491 } from "./components/Layout491";
import { Layout485 } from "./components/Layout485";
import { Layout491_1 } from "./components/Layout491_1";
import { Faq5 } from "./components/Faq5";
import { Cta53 } from "./components/Cta53";
import { Footer8 } from "./components/Footer8";

export default function Page() {
  return (
    <div>
      <Navbar2 />
      <Header62 eyebrow="Purity & Compliance" heading="Every batch, independently verified" body="Third-party tested, COA-documented, and cGMP manufactured. No batch ships without passing our full analytical panel." />
      <Layout491 />
      <Layout485 />
      <Layout491_1 />
      <Faq5 />
      <Cta53 />
      <Footer8 />
    </div>
  );
}
