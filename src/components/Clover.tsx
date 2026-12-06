"use client";

import { useEffect, useRef } from "react";

/** The green clover mascot: eyes follow the pointer, body turns as you scroll. */
export default function Clover() {
  const wrap = useRef<HTMLDivElement>(null);
  const eyes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const onScroll = () => {
      if (frame || reduce) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = wrap.current!.getBoundingClientRect();
        const p = (r.top + r.height / 2) / innerHeight; // 1 → 0 as it crosses the screen
        wrap.current!.style.setProperty("--spin", `${(0.5 - p) * 40 + 5}deg`);
      });
    };
    const onMove = (e: PointerEvent) => {
      const r = eyes.current!.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400) * 10;
      eyes.current!.style.setProperty("--ex", `${(dx / d) * k}px`);
      eyes.current!.style.setProperty("--ey", `${(dy / d) * k}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="clover" ref={wrap} data-cursor="Hello!">
      <svg viewBox="0 0 200 200" className="clover-body" aria-hidden="true">
        <path
          d="M99.9995 168.564C29.6713 227.335 -27.3348 170.329 31.4359 100C-27.3348 29.6718 29.6713 -27.3343 99.9995 31.4363C170.314 -27.3343 227.334 29.6718 168.563 100C227.334 170.275 170.314 227.335 99.9995 168.564Z"
          fill="var(--green)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
      </svg>
      <div className="clover-eyes" ref={eyes}>
        <span />
        <span />
      </div>
    </div>
  );
}
