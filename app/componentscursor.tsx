"use client";

import React, { useEffect, useRef } from "react";

const trail = Array.from({ length: 18 }, (_, index) => {
  const progress = index / 17;

  return {
    size: 118 - progress * 72,
    lag: 0.42 - progress * 0.24,
    opacity: 0.68 - progress * 0.46,
    blur: 3 + progress * 12,
    delay: index * 0.17,
  };
});

export default function Cursor(): React.JSX.Element | null {
  const particleRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const previousTargetRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef(trail.map(() => ({ x: 0, y: 0 })));
  const initializedRef = useRef(false);
  const idleFramesRef = useRef(0);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches || reduceMotionQuery.matches) {
      return;
    }

    document.body.classList.add("has-liquid-cursor");

    const tick = () => {
      const velocity = velocityRef.current;
      const speed = Math.hypot(velocity.x, velocity.y);
      const time = performance.now() / 1000;

      trail.forEach((particle, index) => {
        const current = particlesRef.current[index];
        const leader = index === 0 ? targetRef.current : particlesRef.current[index - 1];

        current.x += (leader.x - current.x) * particle.lag;
        current.y += (leader.y - current.y) * particle.lag;

        const next = index === 0 ? targetRef.current : particlesRef.current[Math.max(0, index - 1)];
        const dx = next.x - current.x;
        const dy = next.y - current.y;
        const segmentSpeed = Math.hypot(dx, dy);
        const angle = segmentSpeed > 0.01 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
        const flow = Math.min((speed + segmentSpeed) / 46, 1);
        const wave = Math.sin(time * 3.2 + particle.delay) * 0.08;
        const driftX = Math.sin(time * 2.1 + index * 0.8) * (2 + flow * 5);
        const driftY = Math.cos(time * 1.9 + index * 0.65) * (2 + flow * 5);
        const stretch = 1 + flow * (1.15 - index * 0.025);
        const squash = 1 - flow * 0.18 + wave;

        const el = particleRefs.current[index];
        if (!el) {
          return;
        }

        el.style.opacity = `${Math.max(particle.opacity * (0.7 + flow * 0.6), 0.08)}`;
        el.style.filter = `blur(${particle.blur + flow * 5}px) saturate(${1.35 + flow * 0.65}) contrast(${1.05 + flow * 0.15})`;
        el.style.transform = `translate3d(${current.x - particle.size / 2 + driftX}px, ${current.y - particle.size / 2 + driftY}px, 0) rotate(${angle + wave * 32}deg) scale(${stretch}, ${squash})`;
        el.style.setProperty("--liquid-seed", `${index * 11}%`);
        el.style.setProperty("--liquid-flow", `${flow}`);
      });

      velocityRef.current.x *= 0.88;
      velocityRef.current.y *= 0.88;

      if (speed < 0.03) {
        idleFramesRef.current += 1;
      } else {
        idleFramesRef.current = 0;
      }

      if (idleFramesRef.current > 120) {
        particleRefs.current.forEach((el) => {
          if (el) {
            el.style.opacity = "0";
          }
        });
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const x = event.clientX;
      const y = event.clientY;

      if (!initializedRef.current) {
        particlesRef.current.forEach((particle) => {
          particle.x = x;
          particle.y = y;
        });
        targetRef.current = { x, y };
        previousTargetRef.current = { x, y };
        initializedRef.current = true;
      }

      velocityRef.current.x += (x - previousTargetRef.current.x) * 0.72;
      velocityRef.current.y += (y - previousTargetRef.current.y) * 0.72;
      targetRef.current = { x, y };
      previousTargetRef.current = { x, y };
      idleFramesRef.current = 0;

      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      document.body.classList.remove("has-liquid-cursor");
      window.removeEventListener("pointermove", onMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <>
      {trail.map((particle, index) => (
        <div
          key={index}
          ref={(element) => {
            particleRefs.current[index] = element;
          }}
          aria-hidden
          className="cursor-liquid-particle fixed left-0 top-0 pointer-events-none z-[99999]"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: 0,
            transform: "translate3d(-9999px, -9999px, 0)",
          }}
        />
      ))}
    </>
  );
}
