"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const revealScrollDistance = 1900;

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const isPinnedRef = useRef(false);
  const revealProgressRef = useRef(0);
  const touchYRef = useRef<number | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotionQuery.matches) {
      frameRef.current = window.requestAnimationFrame(() => {
        revealProgressRef.current = 1;
        setRevealProgress(1);
        frameRef.current = null;
      });

      return () => {
        if (frameRef.current != null) {
          window.cancelAnimationFrame(frameRef.current);
        }
      };
    }

    const getSectionTop = () => section.getBoundingClientRect().top + window.scrollY;

    const pinSection = () => {
      window.scrollTo(0, getSectionTop());
    };

    const commitRevealProgress = (nextProgress: number) => {
      const clampedProgress = clamp(nextProgress);

      revealProgressRef.current = clampedProgress;
      isPinnedRef.current = clampedProgress > 0 && clampedProgress < 1;
      setRevealProgress(clampedProgress);
    };

    const updateReveal = () => {
      const sectionTop = getSectionTop();
      const scrollY = window.scrollY;
      const progress = revealProgressRef.current;

      if (scrollY < sectionTop - 4) {
        commitRevealProgress(0);
      } else if (scrollY > sectionTop + 4 && progress < 1 && scrollY < sectionTop + window.innerHeight) {
        commitRevealProgress(Math.max(progress, 0.01));
        pinSection();
      } else if (isPinnedRef.current) {
        pinSection();
      }

      frameRef.current = null;
    };

    const requestRevealUpdate = () => {
      if (frameRef.current == null) {
        frameRef.current = window.requestAnimationFrame(updateReveal);
      }
    };

    const drivePinnedReveal = (deltaY: number) => {
      const sectionTop = getSectionTop();
      const scrollY = window.scrollY;
      const nextScrollY = scrollY + deltaY;
      const progress = revealProgressRef.current;
      const enteringFromTop = deltaY > 0 && progress < 1 && scrollY < sectionTop && nextScrollY >= sectionTop;
      const continuingForward = deltaY > 0 && progress > 0 && progress < 1;
      const reversingFromContact =
        deltaY < 0 &&
        progress > 0 &&
        scrollY <= sectionTop + window.innerHeight + 4 &&
        scrollY >= sectionTop - 4;
      const isPinned =
        scrollY >= sectionTop - 4 &&
        scrollY <= sectionTop + 4 &&
        ((deltaY > 0 && progress < 1) || (deltaY < 0 && progress > 0));

      if (!enteringFromTop && !continuingForward && !reversingFromContact && !isPinned && !isPinnedRef.current) {
        return false;
      }

      pinSection();
      commitRevealProgress(progress + deltaY / revealScrollDistance);
      return true;
    };

    const onWheel = (event: WheelEvent) => {
      if (drivePinnedReveal(event.deltaY)) {
        event.preventDefault();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const scrollKeys: Record<string, number> = {
        ArrowDown: 170,
        ArrowUp: -170,
        PageDown: 500,
        PageUp: -500,
        " ": event.shiftKey ? -500 : 500,
      };
      const deltaY = scrollKeys[event.key];

      if (deltaY != null && drivePinnedReveal(deltaY)) {
        event.preventDefault();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touchY = event.touches[0]?.clientY;

      if (touchY == null || touchYRef.current == null) {
        return;
      }

      const deltaY = touchYRef.current - touchY;
      touchYRef.current = touchY;

      if (drivePinnedReveal(deltaY * 1.7)) {
        event.preventDefault();
      }
    };

    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    requestRevealUpdate();
    window.addEventListener("scroll", requestRevealUpdate, { passive: true });
    window.addEventListener("resize", requestRevealUpdate);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("scroll", requestRevealUpdate);
      window.removeEventListener("resize", requestRevealUpdate);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);

      if (frameRef.current != null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const bordeauxGlowScale = 0.35 + revealProgress * 1.45;
  const bordeauxGlowOpacity = clamp((revealProgress - 0.06) / 0.74);
  const bordeauxWashOpacity = clamp((revealProgress - 0.18) / 0.72);

  return (
    <section ref={sectionRef} id="contact" className="flex h-svh items-end justify-center px-3 py-5 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="relative flex min-h-[72svh] w-full max-w-none items-stretch overflow-hidden rounded-[1.25rem] bg-[#0B0B0D] p-2 shadow-[0_30px_100px_rgba(10,2,4,0.55)] sm:min-h-[78svh] sm:rounded-[2.5rem] sm:p-7 lg:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#1a0308_0%,#3f0712_46%,#7a0f22_100%)]"
          style={{ opacity: bordeauxWashOpacity }}
        />
        <div
          className="pointer-events-none absolute left-1/2 bottom-[-45%] h-[110%] w-[115%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(122,15,34,0.95)_0%,rgba(92,8,24,0.78)_32%,rgba(34,4,11,0.42)_60%,transparent_74%)] blur-[2px]"
          style={{
            opacity: bordeauxGlowOpacity,
            transform: `translate3d(-50%, 0, 0) scale(${bordeauxGlowScale})`,
            transformOrigin: "50% 100%",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1),transparent_35%),radial-gradient(circle_at_50%_100%,rgba(255,114,135,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.28),transparent_42%)]" />
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
        <div className="relative flex w-full flex-col justify-between gap-12 rounded-[1rem] p-6 sm:rounded-[2rem] sm:p-10 lg:p-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[0.66rem] uppercase tracking-[0.32em] text-white/70 sm:text-[0.7rem] sm:tracking-[0.4em]">Contact</p>
              <h2 className="mt-6 text-[2.45rem] font-light leading-[1.02] text-white sm:text-5xl lg:mt-8 lg:text-7xl" style={{ fontFamily: "var(--font-libre-baskerville)" }}>
                Une communication qui vous ressemble.
              </h2>
            </div>

            <div className="w-full max-w-sm rounded-[1rem] border border-white/15 bg-black/10 px-5 py-5 backdrop-blur-sm sm:rounded-[1.5rem] sm:px-7 sm:py-8">
              <p className="text-xs uppercase tracking-[0.26em] text-white/70 sm:text-sm sm:tracking-[0.3em]">Email</p>
              <a
                href="mailto:xxagency@email.com"
                className="mt-2 block break-words text-base font-medium text-white transition hover:text-white/80 sm:text-xl"
              >
                xxagency@email.com
              </a>
              <p className="mt-6 text-sm text-white/70">Paris Â· Remote Â· Worldwide</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-white/70 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pt-8">
            <p className="uppercase tracking-[0.24em] sm:tracking-[0.3em]">XX Agency</p>
            <p>Branding Â· Digital Â· Content</p>
          </div>
        </div>
      </div>
    </section>
  );
}
