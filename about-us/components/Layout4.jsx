"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout4() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <p className="mb-3 font-semibold md:mb-4">Verified</p>
            <h1 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Every batch backed by independent lab analysis
            </h1>
            <p className="mb-6 md:mb-8 md:text-md">
              We work with established third-party laboratories across the
              United States. Each peptide shipment includes a certificate of
              analysis that documents purity, identity, and composition. The
              labs we partner with are recognized names in analytical chemistry.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h6 className="mb-3 text-md font-bold leading-[1.4] md:mb-4 md:text-xl">
                  Third-party labs
                </h6>
                <p>
                  COAs from independent analytical facilities, not internal
                  testing alone.
                </p>
              </div>
              <div>
                <h6 className="mb-3 text-md font-bold leading-[1.4] md:mb-4 md:text-xl">
                  US lab network
                </h6>
                <p>
                  Partnerships with accredited laboratories throughout the
                  country.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="View" variant="secondary">
                View
              </Button>
              <Button
                title="Browse"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
              >
                Browse
              </Button>
            </div>
          </div>
          <div>
            <img
              src="/images/product-tb500.jpg"
              className="w-full object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
