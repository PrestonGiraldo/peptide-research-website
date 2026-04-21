import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@relume_io/relume-ui";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const products = [
  { name: "BPC-157",       dose: "10mg", price: "$45", tag: "Bestseller", img: "/images/product-bpc157.jpg" },
  { name: "TB-500",        dose: "5mg",  price: "$52", tag: "Popular",    img: "/images/product-tb500.jpg" },
  { name: "Melanotan II",  dose: "10mg", price: "$38", tag: null,         img: "/images/product-melanotan.jpg" },
  { name: "Ipamorelin",    dose: "5mg",  price: "$48", tag: "New",        img: "/images/product-ipamorelin.jpg" },
  { name: "CJC-1295",      dose: "2mg",  price: "$55", tag: null,         img: "/images/product-cjc1295.jpg" },
  { name: "Sermorelin",    dose: "15mg", price: "$42", tag: null,         img: "/images/product-sermorelin.jpg" },
];

const useCarousel = () => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => setCurrent(api.selectedScrollSnap() + 1));
  }, [api]);
  const handleDotClick = (i) => () => api?.scrollTo(i);
  const dotClassName = (i) => clsx("mx-[3px] h-2 rounded-full transition-all duration-300", {
    "bg-[#C8A84B] w-4": current === i + 1,
    "bg-neutral-light w-2": current !== i + 1,
  });
  return { setApi, handleDotClick, dotClassName };
};

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? "translateY(-5px)" : "none", transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)" }}>
      <Link to="/product" style={{ textDecoration: "none" }}>
        <div className="mb-4 relative overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: 2 }}>
          <img src={product.img} alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }} />
          <div className="absolute inset-0" style={{ background: "rgba(20,20,19,0.1)", opacity: hovered ? 0 : 1, transition: "opacity 0.3s ease" }} />
          {product.tag && (
            <div className="absolute top-3 left-3" style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", background: "#C8A84B", color: "#faf9f5", padding: "3px 10px", borderRadius: 2 }}>
              {product.tag}
            </div>
          )}
        </div>
        <div className="mb-2">
          <h3 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#141413", marginBottom: 2, letterSpacing: "-0.01em" }}>{product.name}</h3>
          <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.78rem", color: "#6a6a68" }}>{product.dose} · Research Grade</div>
        </div>
        <div className="flex items-center justify-between">
          <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#141413" }}>{product.price}</div>
          <div style={{ fontFamily: "Poppins, Arial, sans-serif", fontSize: "0.72rem", fontWeight: 600, color: "#C8A84B", letterSpacing: "0.06em", textTransform: "uppercase", opacity: hovered ? 1 : 0, transition: "opacity 0.2s ease" }}>
            View →
          </div>
        </div>
      </Link>
    </div>
  );
}

export function Product11() {
  const carouselState = useCarousel();
  return (
    <section className="overflow-hidden px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 md:mb-18 md:grid-cols-[1fr_max-content] lg:mb-20">
          <div className="max-w-lg">
            <div style={{ width: 40, height: 3, background: "#C8A84B", borderRadius: 2, marginBottom: "1.25rem" }} />
            <p style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C8A84B", marginBottom: "0.75rem" }}>Catalog</p>
            <h2 style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em", color: "#141413", lineHeight: 1.1, marginBottom: "0.75rem" }}>Research Peptides</h2>
            <p style={{ fontFamily: "Lora, Georgia, serif", color: "#4a4a48", fontSize: "1rem", lineHeight: 1.72 }}>Verified purity with certificates of analysis. Every compound, every batch.</p>
          </div>
          <Link to="/shop">
            <button style={{ fontFamily: "Poppins, Arial, sans-serif", fontWeight: 600, fontSize: "0.85rem", background: "transparent", color: "#141413", border: "1.5px solid #141413", padding: "12px 28px", borderRadius: 4, cursor: "pointer", transition: "all 0.2s ease", whiteSpace: "nowrap" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#141413"; e.currentTarget.style.color = "#faf9f5"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#141413"; }}>
              View all
            </button>
          </Link>
        </div>
        <Carousel setApi={carouselState.setApi} opts={{ loop: true, align: "start" }}>
          <div className="relative pb-24">
            <CarouselContent className="ml-0">
              {products.map((p) => (
                <CarouselItem key={p.name} className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-[33%] lg:pr-12">
                  <ProductCard product={p} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute bottom-0 flex w-full items-end justify-between">
              <div className="flex h-7 pt-[10px]">
                {products.map((_, i) => <button key={i} onClick={carouselState.handleDotClick(i)} className={carouselState.dotClassName(i)} />)}
              </div>
              <div className="flex gap-2 md:gap-4">
                <CarouselPrevious className="static size-12 -translate-y-0" />
                <CarouselNext className="static size-12 -translate-y-0" />
              </div>
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
