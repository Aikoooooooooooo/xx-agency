"use client";

import { useEffect, useRef, useState } from "react";

const copy = [
  {
    align: "left",
    label: "About",
    text: (
      <>
        Nous sommes une agence de communication spécialisée dans la conception
        d&apos;identités numériques audacieuses et d&apos;expériences de marque immersives.
      </>
    ),
  },
  {
    align: "right",
    label: undefined,
    text: (
      <>
        Nous construisons des univers visuels qui donnent une présence claire aux marques,
        du premier regard jusqu&apos;aux contenus qui restent en mémoire.
      </>
    ),
  },
  {
    align: "left",
    label: undefined,
    text: <>Chaque détail sert une direction: créer une image forte, fluide et immédiatement reconnaissable.</>,
  },
] as const;

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const revealAll = () => {
      const frame = window.requestAnimationFrame(() => {
        setVisibleItems(copy.map((_, index) => index));
      });

      return () => window.cancelAnimationFrame(frame);
    };

    if (!("IntersectionObserver" in window)) {
      return revealAll();
    }

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotionQuery.matches) {
      return revealAll();
    }

    const handleMotionPreferenceChange = () => {
      if (reduceMotionQuery.matches) {
        setVisibleItems(copy.map((_, index) => index));
      }
    };

    reduceMotionQuery.addEventListener("change", handleMotionPreferenceChange);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const index = Number((entry.target as HTMLElement).dataset.aboutIndex);
          setVisibleItems((current) => (current.includes(index) ? current : [...current, index]));
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -20% 0px",
        threshold: 0.2,
      },
    );

    const items = section.querySelectorAll<HTMLElement>("[data-about-index]");
    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      reduceMotionQuery.removeEventListener("change", handleMotionPreferenceChange);
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="px-2 py-40 sm:px-3 sm:py-56 lg:px-4 lg:py-72">
      <div className="flex w-full flex-col gap-44 sm:gap-64 lg:gap-[22rem]">
        {copy.map((item, index) => {
          const isVisible = visibleItems.includes(index);
          const isRight = item.align === "right";

          return (
            <div
              key={item.label ?? index}
              data-about-index={index}
              className={`w-[min(92vw,46rem)] transition-all duration-700 ease-out sm:w-[min(86vw,52rem)] lg:w-[min(58vw,60rem)] ${
                isRight ? "ml-auto pt-12 text-right sm:pt-20 lg:pt-32" : "mr-auto text-left"
              } ${isVisible ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-sm"}`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              {item.label ? (
                <p className="text-[0.64rem] uppercase tracking-[0.32em] text-white/42 sm:text-[0.7rem] sm:tracking-[0.45em]">
                  {item.label}
                </p>
              ) : null}
              <p
                className={`text-[1.65rem] leading-[1.08] text-white/72 sm:text-4xl lg:text-[3.25rem] ${
                  item.label ? "mt-8 sm:mt-10" : ""
                }`}
              >
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
