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
  { src: hero3, label: "Lounge", alt: "Brown sectional sofa facing a wall-mounted TV on a wood-panelled wall" },
  { src: hero4, label: "Bedroom", alt: "Bedroom with a white headboard, a bedside lamp and a tall wooden wardrobe" },
];
const SLIDE_MS = 5000;

const Hero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Move to the next room every few seconds, unless the visitor is hovering or has picked one
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section className="grid bg-forest text-cream lg:min-h-[calc(100vh-6.5rem)] lg:grid-cols-[1.35fr_1fr]">
      {/* COPY */}
      <div className="relative flex flex-col justify-center overflow-hidden px-5 py-16 sm:px-12 lg:py-20 xl:pl-[max(3rem,calc((100vw-80rem)/2+2rem))]">
        <p className="eyebrow animate-fade-up">Deluxe Furniture · Addis Ababa</p>
        <h1 className="display mt-6 text-[clamp(3.5rem,9vw,8.5rem)]">
          <span className="sr-only">Quiet comfort, made to last</span>
          <span aria-hidden="true" className="lines-animate block">
            <Lines lines={["Quiet", "comfort,"]} />
            <span className="line-mask text-oak">
              <span style={{ "--line": 2 }}>made to last</span>
            </span>
          </span>
        </h1>
        <p className="mt-8 max-w-md animate-fade-up text-base leading-7 opacity-80 [animation-delay:400ms]">
          Sofas, beds, dining and office pieces with honest materials and careful craftsmanship,
          delivered to your door across Addis Ababa.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:550ms]">
          <Link to="/products" className="btn btn-secondary group gap-3 px-7">
            Shop now
            <BsArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link to="/about" className="btn btn-ghost border-cream/30 text-cream hover:border-cream hover:bg-cream/10">
            Our story
          </Link>
        </div>
        <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-6 animate-fade-up [animation-delay:700ms]">
          {[
            ["COD", "cash on delivery"],
            ["Free", "shipping on selected pieces"],
            ["ETB", "local prices, VAT shown"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="display text-3xl">{value}</dd>
              <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] opacity-60" aria-hidden="true">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ROOMS */}
      <div
        className="relative flex min-h-[26rem] flex-col bg-cream text-forest-deep"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative flex-1 overflow-hidden">
          {slides.map(({ src, alt }, index) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading={index === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${
                index === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            />
          ))}
          <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] backdrop-blur">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · {slides[active].label}
          </span>
        </div>
        {/* THUMBNAILS */}
        <div className="grid grid-cols-4 gap-2 p-3" role="group" aria-label="Choose a room">
          {slides.map(({ src, label }, index) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setActive(index);
                setPaused(true);
              }}
              aria-label={`Show ${label}`}
              aria-pressed={index === active}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl transition duration-300 ${
                index === active ? "ring-2 ring-forest ring-offset-2 ring-offset-cream" : "opacity-60 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              {index === active && !paused && (
                <span
                  key={active}
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-cream"
                  style={{ animation: `marquee-progress ${SLIDE_MS}ms linear both` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;
