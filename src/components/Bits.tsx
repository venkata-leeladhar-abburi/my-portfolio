import type { CSSProperties, ReactNode } from "react";
import { Pointer } from "./Icons";
import Slant from "./Slant";

/** Four small squares on the corners of a frame, like a selected layer in Figma. */
export function Corners({ color }: { color?: string }) {
  const style = color ? ({ "--cc": color } as CSSProperties) : undefined;
  return (
    <span className="corners" style={style} aria-hidden="true">
      <i className="c-tl" />
      <i className="c-tr" />
      <i className="c-bl" />
      <i className="c-br" />
    </span>
  );
}

/** A multiplayer-style name tag with a pointer, hanging off the edge of a box. */
export function CursorTag({ label, color, dark, className = "" }: { label: string; color: string; dark?: boolean; className?: string }) {
  return (
    <span className={`cursor-tag ${className}`} style={{ "--tc": color, color: dark ? "var(--white)" : "var(--ink)" } as CSSProperties} aria-hidden="true">
      <Pointer className="cursor-tag-ptr" fill={color} />
      <span className="mono">{label}</span>
    </span>
  );
}

/** A coloured label shaped like a little folder: tab + slope on top, text below. */
export function FolderTag({ color, dark, children }: { color: string; dark?: boolean; children: ReactNode }) {
  return (
    <span className="ftag2" style={{ "--tc": color, color: dark ? "var(--white)" : "var(--ink)" } as CSSProperties}>
      <span className="ftag2-top" aria-hidden="true">
        <span />
        <Slant />
      </span>
      <span className="ftag2-body mono">{children}</span>
    </span>
  );
}

/** Small solid section label: "Main bio", "How I work"… */
export function SectionLabel({ color, dark, children }: { color: string; dark?: boolean; children: ReactNode }) {
  return (
    <p className="sec-label mono" style={{ background: color, color: dark ? "var(--white)" : "var(--ink)" }}>
      {children}
    </p>
  );
}

/** The hand-drawn arrow used beside handwritten notes. */
export function HandArrow({ flip, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg className={`hand-arrow ${className}`} viewBox="0 0 71 35" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" style={flip ? { scale: "-1 1" } : undefined}>
      <path d="M1.4 1.5C19.8 14.5 43.6 23 66.1 22.4" />
      <path d="M54.8 11.3C59.3 18 65 22.4 70.4 22.2" />
      <path d="M55.3 33.9C59.5 27 65 22.4 70.4 22.2" />
    </svg>
  );
}
