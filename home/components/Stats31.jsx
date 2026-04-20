"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Stats31() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[0.5fr_1fr] lg:items-center lg:gap-x-20">
          <div>
            <p className="mb-3 font-semibold md:mb-4">Verified</p>
            <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              The numbers behind our peptides
            </h2>
            <p className="md:text-md">
              Every batch tested. Every shipment tracked. Every lab gets what
              they ordered.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="Explore" variant="secondary">
                Explore
              </Button>
              <Button
                title="Details"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
              >
                Details
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 py-2 md:grid-cols-2">
            <div className="border border-border-primary p-8">
              <p className="mb-8 text-10xl font-bold leading-[1.3] md:mb-10 md:text-[4rem] lg:mb-12 lg:text-[5rem]">
                500+
              </p>
              <h3 className="text-md font-bold leading-[1.4] md:text-xl">
                Peptides in stock
              </h3>
              <p className="mt-2">Research-grade compounds ready to ship</p>
            </div>
            <div className="border border-border-primary p-8">
              <p className="mb-8 text-10xl font-bold leading-[1.3] md:mb-10 md:text-[4rem] lg:mb-12 lg:text-[5rem]">
                98%+
              </p>
              <h3 className="text-md font-bold leading-[1.4] md:text-xl">
                Average purity verified
              </h3>
              <p className="mt-2">Independent lab testing on every batch</p>
            </div>
            <div className="border border-border-primary p-8">
              <p className="mb-8 text-10xl font-bold leading-[1.3] md:mb-10 md:text-[4rem] lg:mb-12 lg:text-[5rem]">
                2-5 days
              </p>
              <h3 className="text-md font-bold leading-[1.4] md:text-xl">
                Domestic delivery standard
              </h3>
              <p className="mt-2">Most orders arrive within business days</p>
            </div>
            <div className="border border-border-primary p-8">
              <p className="mb-8 text-10xl font-bold leading-[1.3] md:mb-10 md:text-[4rem] lg:mb-12 lg:text-[5rem]">
                1,200+
              </p>
              <h3 className="text-md font-bold leading-[1.4] md:text-xl">
                Active research labs served
              </h3>
              <p className="mt-2">
                Universities and biotech teams across the US
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
