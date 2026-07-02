"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const animationScrollDistance = 2600;

export default function WorkSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const isPinnedRef = useRef(false);
  const progressRef = useRef(0);
  const touchYRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefetchTimer = window.setTimeout(() => {
      router.prefetch("/work");
    }, 500);

    return () => window.clearTimeout(prefetchTimer);
  }, [router]);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previousRootOverflow = "";
    let previousBodyOverflow = "";
    let isScrollLocked = false;

    if (reduceMotionQuery.matches) {
      frameRef.current = requestAnimationFrame(() => {
        setProgress(1);
        frameRef.current = null;
      });
      return () => {
        if (frameRef.current != null) {
          cancelAnimationFrame(frameRef.current);
        }
      };
    }

    const getSectionTop = () => section.getBoundingClientRect().top + window.scrollY;

    const lockScroll = () => {
      if (isScrollLocked) {
        return;
      }

      previousRootOverflow = document.documentElement.style.overflow;
      previousBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      isScrollLocked = true;
    };

    const unlockScroll = () => {
      if (!isScrollLocked) {
        return;
      }

      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      isScrollLocked = false;
    };

    const pinSection = () => {
      window.scrollTo(0, getSectionTop());
    };

    const commitProgress = (nextProgress: number) => {
      const clampedProgress = clamp(nextProgress);

      progressRef.current = clampedProgress;
      isPinnedRef.current = clampedProgress > 0 && clampedProgress < 1;
      if (isPinnedRef.current) {
        lockScroll();
      } else {
        unlockScroll();
      }
      setProgress(clampedProgress);
    };

    const updateProgress = () => {
      const sectionTop = getSectionTop();
      const scrollY = window.scrollY;
      const progress = progressRef.current;

      if (scrollY < sectionTop - 4) {
        commitProgress(0);
      } else if (scrollY > sectionTop + 4 && progress < 1 && scrollY < sectionTop + window.innerHeight) {
        commitProgress(Math.max(progress, 0.01));
        pinSection();
      } else if (isPinnedRef.current) {
        pinSection();
      }

      frameRef.current = null;
    };

    const requestUpdate = () => {
      if (frameRef.current == null) {
        frameRef.current = requestAnimationFrame(updateProgress);
      }
    };

    const drivePinnedAnimation = (deltaY: number) => {
      const sectionTop = getSectionTop();
      const scrollY = window.scrollY;
      const nextScrollY = scrollY + deltaY;
      const progress = progressRef.current;
      const enteringFromTop = deltaY > 0 && progress < 1 && scrollY < sectionTop && nextScrollY >= sectionTop;
      const continuingForward = deltaY > 0 && progress > 0 && progress < 1;
      const reversingFromBottom =
        deltaY < 0 &&
        progress > 0 &&
        scrollY <= sectionTop + window.innerHeight + 4 &&
        scrollY >= sectionTop - 4;
      const isPinned =
        scrollY >= sectionTop - 4 &&
        scrollY <= sectionTop + 4 &&
        ((deltaY > 0 && progress < 1) || (deltaY < 0 && progress > 0));

      if (!enteringFromTop && !continuingForward && !reversingFromBottom && !isPinned && !isPinnedRef.current) {
        return false;
      }

      lockScroll();
      pinSection();
      commitProgress(progress + deltaY / animationScrollDistance);
      return true;
    };

    const onWheel = (event: WheelEvent) => {
      if (drivePinnedAnimation(event.deltaY)) {
        event.preventDefault();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const scrollKeys: Record<string, number> = {
        ArrowDown: 180,
        ArrowUp: -180,
        PageDown: 520,
        PageUp: -520,
        " ": event.shiftKey ? -520 : 520,
      };
      const deltaY = scrollKeys[event.key];

      if (deltaY != null && drivePinnedAnimation(deltaY)) {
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

      if (drivePinnedAnimation(deltaY * 1.7)) {
        event.preventDefault();
      }
    };

    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      unlockScroll();

      if (frameRef.current != null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const eased = 1 - Math.pow(1 - progress, 3);
  const phoneScale = 1 - eased * 0.24;
  const phoneX = eased * 13;
  const titleOpacity = clamp(1 - progress * 2.6);
  const videoOpacity = clamp((progress - 0.58) / 0.28);
  const copyProgress = clamp((progress - 0.45) / 0.38);

  const openWorkPage = () => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;

    root.style.scrollBehavior = "auto";
    router.push("/work");

    window.setTimeout(() => {
      root.style.scrollBehavior = previousScrollBehavior;
    }, 800);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative h-svh bg-[#0B0B0D]"
      aria-labelledby="work-title"
    >
      <div className="flex h-svh items-center overflow-hidden px-4 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(180,28,54,0.22),transparent_28%),radial-gradient(circle_at_22%_60%,rgba(255,255,255,0.08),transparent_30%)]" />

        <div
          className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-start"
          style={{
            opacity: 0.35 + copyProgress * 0.65,
          }}
        >
          <div
            className="w-full max-w-[18rem] pr-0 text-right sm:max-w-[23rem] lg:w-1/2 lg:max-w-[30rem] lg:pr-8"
            style={{
              opacity: copyProgress,
              transform: `translate3d(${(1 - copyProgress) * -26}px, 0, 0)`,
            }}
          >
            <p className="text-[0.62rem] uppercase tracking-[0.3em] text-white/50 sm:text-[0.68rem] sm:tracking-[0.38em]">
              Selected Work
            </p>
            <h2
              id="work-title"
              className="mt-4 text-[clamp(1.55rem,4.8vw,3.65rem)] font-light leading-[1.02] text-white"
              style={{ fontFamily: "var(--font-libre-baskerville)" }}
            >
              Social content built to stop the scroll.
            </h2>
            <p className="ml-auto mt-7 max-w-sm text-xs leading-6 text-white/58 sm:text-sm sm:leading-7">
              Concepts, art direction, edits and campaign systems for vertical-first launches.
            </p>
            <button
              type="button"
              onClick={openWorkPage}
              onMouseEnter={() => router.prefetch("/work")}
              className="mt-9 inline-flex items-center rounded-full border border-white/15 bg-white px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.24em] text-black transition hover:bg-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-5 sm:py-3 sm:text-[0.68rem]"
            >
              Voir plus
            </button>
          </div>
        </div>

        <div
          className="absolute left-1/2 top-1/2 z-20 w-[min(68vw,22rem)] origin-center sm:w-[min(44vw,26rem)] lg:w-[min(34vw,29rem)]"
          style={{
            transform: `translate3d(calc(-50% + ${phoneX}vw), -50%, 0) scale(${phoneScale})`,
          }}
        >
          <div className="relative aspect-[9/16] overflow-hidden rounded-[2.15rem] border border-white/20 bg-[#050505] p-2 shadow-[0_35px_120px_rgba(0,0,0,0.58)] sm:rounded-[2.8rem] sm:p-3">
            <div className="absolute left-1/2 top-3 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-black sm:top-4 sm:h-6 sm:w-28" />
            <div className="relative h-full overflow-hidden rounded-[1.65rem] bg-[linear-gradient(150deg,#171719_0%,#080809_48%,#2a0710_100%)] sm:rounded-[2.2rem]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ opacity: videoOpacity }}
              >
                <source src="/background.mp4" type="video/mp4" />
              </video>

              <div
                className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.12),transparent_32%)]"
                style={{ opacity: titleOpacity }}
              >
                <p className="text-[clamp(2rem,10vw,4.6rem)] font-semibold uppercase leading-none tracking-[0.08em] text-white">
                  Work
                </p>
              </div>

              <div
                className="absolute inset-0 bg-black transition-opacity duration-300"
                style={{ opacity: 0.22 - videoOpacity * 0.12 }}
              />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-[0.48rem] uppercase tracking-[0.2em] text-white/65 sm:text-[0.56rem]">
                <span>XX</span>
                <span>agency</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
