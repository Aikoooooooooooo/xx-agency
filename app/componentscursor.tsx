"use client";

import React, { useEffect, useRef, useState } from "react";

export default function Cursor(): React.JSX.Element | null {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const haloRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef({ x: 0, y: 0 });
  const haloPos = useRef({ x: 0, y: 0 });
  const flowTarget = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const hoveringRef = useRef(false);

  const size = 28;
  const shadowColor = "#800020";

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches || reduceMotionQuery.matches) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const dx = x - lastRef.current.x;
      const dy = y - lastRef.current.y;
      lastRef.current.x = x;
      lastRef.current.y = y;
      posRef.current = { x, y };

      setPos({ x, y });

      const flowFactor = 0.22;
      const maxFlow = 48;
      flowTarget.current.x = Math.max(Math.min(-dx * flowFactor, maxFlow), -maxFlow);
      flowTarget.current.y = Math.max(Math.min(-dy * flowFactor, maxFlow), -maxFlow);

      if (rafRef.current == null) {
        const tick = () => {
          const smoothing = 0.12;
          const targetX = posRef.current.x + flowTarget.current.x;
          const targetY = posRef.current.y + flowTarget.current.y;

          haloPos.current.x += (targetX - haloPos.current.x) * smoothing;
          haloPos.current.y += (targetY - haloPos.current.y) * smoothing;

          flowTarget.current.x *= 0.94;
          flowTarget.current.y *= 0.94;

          const el = haloRef.current;
          if (el) {
            const haloSize = size * (hoveringRef.current ? 8 : 6);
            const tx = haloPos.current.x - haloSize / 2;
            const ty = haloPos.current.y - haloSize / 2;

            const fx = flowTarget.current.x;
            const fy = flowTarget.current.y;
            const mag = Math.hypot(fx, fy);
            const angle = mag > 0.001 ? (Math.atan2(fy, fx) * 180) / Math.PI : 0;
            const stretch = 1 + Math.min(mag / 14, 3);

            el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${angle}deg) scaleX(${stretch})`;
            const bpX = 50 + fx * 0.9;
            const bpY = 50 + fy * 0.9;
            el.style.backgroundPosition = `${bpX}% ${bpY}%`;
            el.style.backgroundSize = `${100 + mag * 80}% ${100 - Math.min(mag * 8, 40)}%`;
            el.style.filter = `blur(${18 + Math.min(mag * 0.6, 20)}px)`;
            el.style.opacity = `${0.95 - Math.min(mag * 0.02, 0.6)}`;
          }

          if (
            Math.abs(flowTarget.current.x) < 0.12 &&
            Math.abs(flowTarget.current.y) < 0.12 &&
            Math.abs(posRef.current.x - haloPos.current.x) < 0.6 &&
            Math.abs(posRef.current.y - haloPos.current.y) < 0.6
          ) {
            rafRef.current = null;
            return;
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hoverable = target.closest('a, button, input, textarea, select, label, [role="button"], [data-cursor-hover]');
      const nextState = Boolean(hoverable);
      hoveringRef.current = nextState;
      setIsHovering(nextState);
    };

    const onOut = () => {
      hoveringRef.current = false;
      setIsHovering(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerout", onOut);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerout", onOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scale = isHovering ? 2.2 : 1;

  return (
    <>
      <div
        ref={haloRef}
        aria-hidden
        className={`fixed pointer-events-none z-[9998] cursor-halo ${isHovering ? "animate flow" : ""}`}
        style={{
          left: 0,
          top: 0,
          width: `${size * (isHovering ? 10 : 6)}px`,
          height: `${size * (isHovering ? 10 : 6)}px`,
          transform: `translate3d(${pos.x - (size * (isHovering ? 8 : 6)) / 2}px, ${pos.y - (size * (isHovering ? 8 : 6)) / 2}px, 0)`,
          transition: "width 260ms cubic-bezier(.2,.9,.2,1), height 260ms cubic-bezier(.2,.9,.2,1), opacity 260ms ease, transform 260ms ease",
          filter: isHovering ? "blur(14px)" : "blur(18px)",
        }}
      />

      <div
        aria-hidden
        className="fixed rounded-full bg-white pointer-events-none z-[9999] custom-cursor"
        style={{
          left: pos.x,
          top: pos.y,
          width: `${size}px`,
          height: `${size}px`,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transition: "transform 180ms cubic-bezier(.2,.9,.2,1)",
          border: isHovering ? `2px solid rgba(255,255,255,0.95)` : `1px solid rgba(255,255,255,0.85)`,
          boxShadow: isHovering
            ? `0 20px 46px ${shadowColor}33, 0 6px 18px rgba(0,0,0,0.35)`
            : `0 10px 26px ${shadowColor}22, 0 2px 6px rgba(0,0,0,0.35)`,
        }}
      />
    </>
  );
}
