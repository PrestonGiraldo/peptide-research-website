"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";

export function Faq8() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[.75fr,1fr] lg:gap-x-20">
        <div>
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Questions
          </h2>
          <p className="md:text-md">
            Answers to what matters most for your research
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              What does your COA include?
            </h2>
            <p>
              Each certificate of analysis lists purity percentage, molecular
              weight confirmation, and the independent lab that performed
              testing. We use established third-party facilities with no
              financial stake in our results.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              How fast does shipping really work?
            </h2>
            <p>
              Orders placed before 2 PM Eastern ship the same business day.
              Domestic delivery takes 2 to 5 business days depending on your
              location. We track everything.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Are these peptides legal to purchase?
            </h2>
            <p>
              Yes. Our peptides are sold for research use only. They are not
              approved for human consumption or clinical application.
              Researchers and institutions purchase them for in vitro studies
              and laboratory work.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Can I get bulk pricing?
            </h2>
            <p>
              We offer volume discounts for orders over 500 mg. Contact our team
              with your specifications and we'll provide a quote within 24
              hours.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold md:mb-4 md:text-md">
              Do you ship internationally?
            </h2>
            <p>
              Currently we serve US-based labs and institutions. International
              shipping involves regulatory complexity we're still navigating.
              Reach out if you have questions about your specific location.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
