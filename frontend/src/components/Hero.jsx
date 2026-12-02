import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { Lines } from "./Reveal";

import hero1 from "../assets/hero1.webp";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.webp";
import hero4 from "../assets/hero4.webp";

const slides = [
  { src: hero1, label: "Living", alt: "Linen daybed with cushions and a woven pouf in a bright, minimal room" },
  { src: hero2, label: "Dining", alt: "Round wooden dining table with rattan chairs under paper pendant lamps" },
  { src: hero3, label: "Lounge", alt: "Cream sofa in a sunlit room with white columns" },
  { src: hero4, label: "Bedroom", alt: "Bedroom with a white headboard, a bedside lamp and a tall wooden wardrobe" },
];
const SLIDE_MS = 6000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// The rooms are the hero: a full-bleed photograph, with the copy set in one colour over a
// soft shade on the left, and a row of room names to switch between them.
const Hero = () => {
  const [active, setActive] = useState(0);
  // Visitors who ask for less motion get a still photograph until they pick a room
  const [paused, setPaused] = useState(prefersReducedMotion);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section
      className="relative isolate flex min-h-[38rem] overflow-hidden bg-forest-deep text-cream lg:min-h-[calc(100vh-6.5rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(prefersReducedMotion())}
    >
      {/* PHOTOGRAPHS */}
      {slides.map(({ src, alt }, index) => (
        <img
          key={src}
          src={src}
          alt={alt}
          aria-hidden={index !== active}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${
            index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />
      ))}
      {/* Shade so the copy stays readable on any photograph */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/70 to-forest-deep/20 lg:bg-gradient-to-r lg:from-forest-deep/95 lg:via-forest-deep/60 lg:to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-56 bg-gradient-to-t from-forest-deep/90 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="align-element flex w-full flex-col justify-end gap-10 px-5 pb-8 pt-40 sm:px-8 lg:justify-between lg:pb-8 lg:pt-16">
        {/* COPY */}
        <div className="max-w-xl">
          <p className="eyebrow animate-fade-up">Deluxe Furniture · Addis Ababa</p>
          <h1 className="display mt-6 text-[clamp(3.25rem,7vw,6.5rem)] leading-[0.92]">
            <span className="sr-only">Quiet comfort, made to last</span>
            <span aria-hidden="true" className="lines-animate block">
              <Lines lines={["Quiet comfort,", "made to last"]} />
            </span>
          </h1>
          <p className="mt-8 max-w-md animate-fade-up text-base leading-7 text-cream/85 [animation-delay:400ms]">
            Sofas, beds, dining and office pieces with honest materials and careful craftsmanship,
            delivered to your door across Addis Ababa.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:550ms]">
            <Link to="/products" className="btn group gap-3 border-cream bg-cream px-7 text-forest-deep hover:border-cream-dark hover:bg-cream-dark">
              Shop now
              <BsArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link to="/about" className="btn btn-ghost border-cream/40 text-cream hover:border-cream hover:bg-cream/10">
              Our story
            </Link>
          </div>
        </div>

        {/* FOOTER ROW: promises on the left, room picker on the right */}
        <div className="flex flex-col gap-8 border-t border-cream/20 pt-6 animate-fade-up [animation-delay:700ms] lg:flex-row lg:items-end lg:justify-between">
          <dl className="grid max-w-md grid-cols-3 gap-6">
            {[
              ["COD", "cash on delivery"],
              ["Free", "shipping on selected pieces"],
              ["ETB", "local prices, VAT shown"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="display text-3xl">{value}</dd>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/80" aria-hidden="true">
                  {label}
                </dd>
              </div>
            ))}
          </dl>

          <div role="group" aria-label="Choose a room" className="flex flex-wrap gap-x-6 gap-y-3">
            {slides.map(({ src, label }, index) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setActive(index);
                  setPaused(true);
                }}
                aria-pressed={index === active}
                className={`relative pb-2 text-left font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                  index === active ? "text-cream" : "text-cream/65 hover:text-cream"
                }`}
              >
                <span className="mr-2 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                {label}
                {/* Track under each name; the active one fills up until the next room */}
                <span className="absolute inset-x-0 bottom-0 h-px bg-cream/25" aria-hidden="true" />
                {index === active && (
                  <span
                    key={`${active}-${paused}`}
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-cream"
                    style={paused ? undefined : { animation: `marquee-progress ${SLIDE_MS}ms linear both` }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
