"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/** Drag anywhere, stays where dropped. Used for the polaroids. */
export default function Draggable({ className, rotate, style, children }: { className?: string; rotate: number; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, sx: 0, sy: 0, dragging: false });

  const set = (lift: boolean) => {
    const p = pos.current;
    ref.current!.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${lift ? rotate * 0.4 : rotate}deg) scale(${lift ? 1.06 : 1})`;
  };

  return (
    <div
      ref={ref}
      className={`draggable ${className ?? ""}`}
      data-cursor="Drag me"
      style={{ ...style, transform: `rotate(${rotate}deg)` }}
      onPointerDown={(e) => {
        const p = pos.current;
        p.dragging = true;
        p.sx = e.clientX - p.x;
        p.sy = e.clientY - p.y;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.classList.add("dragging");
        set(true);
      }}
      onPointerMove={(e) => {
        const p = pos.current;
        if (!p.dragging) return;
        p.x = e.clientX - p.sx;
        p.y = e.clientY - p.sy;
        set(true);
      }}
      onPointerUp={(e) => {
        pos.current.dragging = false;
        e.currentTarget.classList.remove("dragging");
        set(false);
      }}
    >
      {children}
    </div>
  );
}
