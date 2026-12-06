"use client";

import { useEffect, useRef } from "react";

/** Figma-style multiplayer cursor with a label. Desktop pointers only. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    let x = -100, y = -100, frame = 0;

    const render = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("on");
      const t = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button");
      const text = t ? t.dataset.cursor ?? "Click" : "You";
      if (label.current && label.current.textContent !== text) label.current.textContent = text;
      el.classList.toggle("hot", !!t);
      if (!frame) frame = requestAnimationFrame(render);
    };
    const leave = () => el.classList.remove("on");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      html.classList.remove("has-cursor");
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 28 26">
        <path d="M 0 0 L 12 26 L 14 13 L 28 9.5 Z" fill="var(--blue)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span ref={label}>You</span>
    </div>
  );
}
