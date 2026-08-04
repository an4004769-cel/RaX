import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

interface Item {
  id: string;
  image: string;
  rotate: number;
}

const COLUMN_A: Item[] = [
  { id: "explore-1", image: "/Picture/1.png", rotate: -3 },
  { id: "explore-2", image: "/Picture/2.jpg", rotate: 2 },
  { id: "explore-3", image: "/Picture/3.jpg", rotate: -1.5 },
];

const COLUMN_B: Item[] = [
  { id: "explore-4", image: "/Picture/4.jpg", rotate: 3 },
  { id: "explore-5", image: "/Picture/5.png", rotate: -2.5 },
  { id: "explore-6", image: "/Picture/6.jpg", rotate: 1.5 },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const colARef = useRef<HTMLDivElement | null>(null);
  const colBRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the center content while the section scrolls
      if (contentRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: contentRef.current,
          pinSpacing: false,
        });
      }

      // Parallax columns move at different speeds
      if (colARef.current) {
        gsap.to(colARef.current, {
          y: -180,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (colBRef.current) {
        gsap.to(colBRef.current, {
          y: 220,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative min-h-[300vh] bg-bg"
    >
      {/* Layer 1: pinned center content */}
      <div
        ref={contentRef}
        className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            {t.explorations.label}
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display text-text-primary mb-4">
          {t.explorations.titlePrefix}{" "}
          <span className="italic">{t.explorations.titleHighlight}</span>
        </h2>
        <p className="text-sm md:text-base text-muted max-w-md mb-8">
          {t.explorations.description}
        </p>
        <a
          href="https://drive.google.com/drive/folders/1sAGewTtCqNndzMQkvmvMjUKXsG8mM09G?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="group relative inline-flex rounded-full"
        >
          <span
            className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #FF512F 0%, #F09819 100%)",
            }}
          />
          <span className="relative flex items-center gap-2 rounded-full bg-text-primary text-bg px-6 py-3 text-sm">
            {t.explorations.cta}
            <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>

      {/* Layer 2: parallax columns */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-12 md:gap-40 max-w-[1400px] w-full px-6">
          <div ref={colARef} className="flex flex-col gap-10 md:gap-16">
            {COLUMN_A.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item.image)}
                className="pointer-events-auto aspect-square max-w-[320px] w-full mx-auto overflow-hidden rounded-2xl border border-stroke bg-surface transition-transform duration-300 hover:scale-105"
                style={{ transform: `rotate(${item.rotate}deg)` }}
              >
                <img
                  src={item.image}
                  alt="RaX t-shirt design exploration"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          <div ref={colBRef} className="flex flex-col gap-10 md:gap-16 mt-24 md:mt-40">
            {COLUMN_B.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item.image)}
                className="pointer-events-auto aspect-square max-w-[320px] w-full mx-auto overflow-hidden rounded-2xl border border-stroke bg-surface transition-transform duration-300 hover:scale-105"
                style={{ transform: `rotate(${item.rotate}deg)` }}
              >
                <img
                  src={item.image}
                  alt="RaX t-shirt design exploration"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[999] bg-bg/90 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt=""
            className="max-w-full max-h-full rounded-2xl border border-stroke"
          />
        </div>
      )}
    </section>
  );
}