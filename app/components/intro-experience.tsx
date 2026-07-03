"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function IntroExperience() {
  const [isEntering, setIsEntering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hasCheckedHash, setHasCheckedHash] = useState(false);
  const [shouldSkipIntro, setShouldSkipIntro] = useState(false);
  const [isPrimed, setIsPrimed] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const logoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setShouldSkipIntro(window.location.hash.length > 0);
      setHasCheckedHash(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (isHidden || shouldSkipIntro) {
      return;
    }

    const preventScroll = (event: WheelEvent | TouchEvent) => {
      event.preventDefault();
    };

    const preventScrollKeys = (event: KeyboardEvent) => {
      const scrollKeys = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];

      if (scrollKeys.includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys);

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };
  }, [isHidden, shouldSkipIntro]);

  useEffect(() => {
    const logo = logoRef.current;

    if (!logo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let nextTargetAt = 0;
    const current = { rotate: 0, scale: 1, x: 0, y: 0 };
    const target = { rotate: 0, scale: 1, x: 0, y: 0 };

    const chooseTarget = (time: number) => {
      target.x = Math.random() * 11 - 5.5;
      target.y = Math.random() * 7 - 3.5;
      target.rotate = Math.random() * 0.42 - 0.21;
      target.scale = 0.998 + Math.random() * 0.006;
      nextTargetAt = time + 2200 + Math.random() * 2800;
    };

    const drift = (time: number) => {
      if (time >= nextTargetAt) {
        chooseTarget(time);
      }

      current.x += (target.x - current.x) * 0.012;
      current.y += (target.y - current.y) * 0.012;
      current.rotate += (target.rotate - current.rotate) * 0.01;
      current.scale += (target.scale - current.scale) * 0.01;

      const waveX = Math.sin(time * 0.00031) * 1.7 + Math.sin(time * 0.00013 + 1.8) * 1.1;
      const waveY = Math.sin(time * 0.00023 + 0.8) * 1.15 + Math.sin(time * 0.00017 + 3.1) * 0.75;
      const waveRotate = Math.sin(time * 0.00021 + 2.4) * 0.08;

      logo.style.setProperty("--float-x", `${current.x + waveX}px`);
      logo.style.setProperty("--float-y", `${current.y + waveY}px`);
      logo.style.setProperty("--float-rotate", `${current.rotate + waveRotate}deg`);
      logo.style.setProperty("--float-scale", `${current.scale}`);

      frame = window.requestAnimationFrame(drift);
    };

    chooseTarget(0);
    frame = window.requestAnimationFrame(drift);

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const enterSite = () => {
    if (isEntering) {
      return;
    }

    setIsEntering(true);

    window.setTimeout(() => {
      setIsHidden(true);
    }, 1180);
  };

  if (!hasCheckedHash || isHidden || shouldSkipIntro) {
    return null;
  }

  return (
    <section
      className={`fixed inset-0 z-[90] flex min-h-svh overflow-hidden bg-[#030303] text-white transition-opacity duration-700 ${
        isEntering ? "pointer-events-none opacity-0" : "opacity-100"
      } ${isPrimed ? "intro-scene-primed" : ""}`}
      aria-label="Entrer dans l'univers XX Agency"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,#030303_88%)]" />
      <div
        className={`intro-camera-vignette pointer-events-none absolute inset-0 ${
          isEntering ? "intro-camera-vignette-enter" : ""
        }`}
      />
      <div
        className="intro-deep-fog pointer-events-none absolute left-1/2 top-1/2 h-[58rem] w-[58rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          transform: `translate3d(calc(-50% + ${pointer.x * -10}px), calc(-50% + ${pointer.y * -8}px), 0)`,
        }}
      />
      <div
        className="intro-cinema-light pointer-events-none absolute -left-[18%] top-[16%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(132,13,30,0.42)_0%,rgba(86,8,22,0.2)_36%,transparent_68%)] blur-2xl"
        style={{
          transform: `translate3d(${pointer.x * -24}px, ${pointer.y * -18}px, 0)`,
        }}
      />
      <div
        className="intro-cinema-horizon pointer-events-none absolute bottom-[-18%] left-1/2 h-[28rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(122,15,34,0.32)_0%,rgba(58,5,14,0.16)_42%,transparent_70%)] blur-3xl"
        style={{
          transform: `translate3d(calc(-50% + ${pointer.x * 16}px), ${pointer.y * 10}px, 0)`,
        }}
      />
      <div className="intro-cinema-shadow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_58%_38%,rgba(255,255,255,0.07),transparent_16%),radial-gradient(circle_at_52%_48%,transparent_0%,rgba(0,0,0,0.22)_52%,rgba(0,0,0,0.82)_100%)]" />
      <div
        className="intro-depth-tunnel intro-depth-tunnel-back pointer-events-none absolute left-1/2 top-1/2 h-[66rem] w-[66rem] rounded-full"
        style={{
          transform: `translate3d(calc(-50% + ${pointer.x * -12}px), calc(-50% + ${pointer.y * -10}px), 0)`,
        }}
      />
      <div
        className="intro-depth-tunnel intro-depth-tunnel-front pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] rounded-full"
        style={{
          transform: `translate3d(calc(-50% + ${pointer.x * -22}px), calc(-50% + ${pointer.y * -18}px), 0)`,
        }}
      />
      <div className="intro-starfield intro-starfield-far pointer-events-none absolute inset-0 opacity-35" />
      <div
        className="intro-starfield intro-starfield-near pointer-events-none absolute inset-0 opacity-45"
        style={{
          transform: `translate3d(${pointer.x * -8}px, ${pointer.y * -6}px, 0)`,
        }}
      />
      <div
        className="intro-dust-close pointer-events-none absolute inset-0 opacity-55"
        style={{
          transform: `translate3d(${pointer.x * -18}px, ${pointer.y * -14}px, 0)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
      <div
        className="intro-lens-ring pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035] opacity-70"
        style={{
          transform: `translate3d(calc(-50% + ${pointer.x * -18}px), calc(-50% + ${pointer.y * -18}px), 0)`,
        }}
      />
      <div
        className={`intro-entry-flash pointer-events-none absolute inset-0 ${
          isEntering ? "intro-entry-flash-active" : ""
        }`}
      />
      <div
        className={`intro-portal pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full ${
          isEntering ? "intro-portal-active" : ""
        }`}
      />

      <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-between px-4 pb-8 pt-12 sm:px-8 sm:pb-12 sm:pt-14">
        <p className="text-[0.58rem] uppercase tracking-[0.38em] text-white/35 sm:text-[0.68rem]">
          XX Agency
        </p>

        <div className="flex flex-1 items-center justify-center">
          <div
            ref={logoRef}
            className={`intro-logo-orbit relative flex aspect-square w-[min(76vw,28rem)] items-center justify-center sm:w-[min(48vw,34rem)] ${
              isEntering ? "intro-camera-enter" : ""
            }`}
            style={{
              transform: `perspective(900px) rotateX(${pointer.y * -8}deg) rotateY(${pointer.x * 10}deg) rotateZ(var(--float-rotate, 0deg)) translate3d(calc(${pointer.x * 18}px + var(--float-x, 0px)), calc(${pointer.y * 14}px + var(--float-y, 0px)), 0) scale(var(--float-scale, 1))`,
            }}
          >
            <div className="absolute inset-[10%] rounded-full bg-[#7a0f22]/18 blur-3xl" />
            <Image
              src="/xx-agency-logo-hero.png"
              alt="XX Agency"
              width={637}
              height={735}
              priority
              className="relative h-auto w-[72%] drop-shadow-[0_28px_80px_rgba(122,15,34,0.48)]"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-7 text-center">
          <p className="max-w-[18rem] text-[0.64rem] uppercase leading-6 tracking-[0.24em] text-white/42 sm:max-w-2xl sm:text-sm sm:tracking-[0.34em]">
            Creation · Strategie · Digital Experiences
          </p>
          <button
            type="button"
            onClick={enterSite}
            onPointerEnter={() => setIsPrimed(true)}
            onPointerLeave={() => setIsPrimed(false)}
            onFocus={() => setIsPrimed(true)}
            onBlur={() => setIsPrimed(false)}
            className="group relative overflow-hidden rounded-full border border-white/15 bg-white px-6 py-3 text-[0.66rem] uppercase tracking-[0.34em] text-black transition hover:bg-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-8 sm:py-3.5"
          >
            <span className="relative z-10">Enter XX</span>
            <span className="absolute inset-y-0 left-0 w-0 bg-[#7a0f22]/18 transition-all duration-500 group-hover:w-full" />
          </button>
        </div>
      </div>
    </section>
  );
}
