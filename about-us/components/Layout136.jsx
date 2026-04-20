"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout136() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg text-center">
        <div className="flex flex-col items-center justify-start">
          <div className="rb-5 mb-5 md:mb-6">
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
              className="size-20"
              alt="Relume logo"
            />
          </div>
          <p className="mb-3 font-semibold md:mb-4">Founded</p>
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            We supply research peptides built on verification
          </h2>
          <p className="md:text-md">
            Every batch carries a certificate of analysis from independent labs.
            We operate from the United States and ship domestically within 2 to
            5 days. Our work serves independent researchers and biotech teams
            conducting in vitro studies.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="Explore" variant="secondary">
              Explore
            </Button>
            <Button
              title="Shop"
              variant="link"
              size="link"
              iconRight={<RxChevronRight />}
            >
              Shop
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
