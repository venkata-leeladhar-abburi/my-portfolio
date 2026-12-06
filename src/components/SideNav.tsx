"use client";

import { useEffect, useState } from "react";
import { IconWork } from "./Icons";

const items = [
  { id: "bio", label: "Bio", Icon: Ring },
  { id: "story", label: "Story", Icon: Step },
  { id: "work", label: "Work", Icon: IconWork },
];

function Ring({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M18.4 66.2C15.6 53.3 19.3 39.3 29.3 29.3S53.3 15.6 66.2 18.4C73.4 7.3 85.8 0 100 0s26.6 7.3 33.8 18.4c12.9-2.8 26.9.9 36.9 10.9s13.7 24 10.9 36.9C192.7 73.4 200 85.8 200 100s-7.3 26.6-18.4 33.8c2.8 12.9-.9 26.9-10.9 36.9s-24 13.7-36.9 10.9C126.6 192.7 114.2 200 100 200s-26.6-7.3-33.8-18.4c-12.9 2.8-26.9-.9-36.9-10.9s-13.7-24-10.9-36.9C7.3 126.6 0 114.2 0 100s7.3-26.6 18.4-33.8Zm53.1 62.3a40 40 0 1 0 56.8-56.8 40 40 0 0 0-56.8 56.8Z" />
    </svg>
  );
}
function Step({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
      <path d="M100 22C100 9.8 90.2 0 78 0H22C9.8 0 0 9.8 0 22v56.7c0 12.2 9.8 22 22 22h56c12.2 0 22 9.9 22 22V178c0 12.2 9.8 22 22 22h56c12.2 0 22-9.8 22-22v-56.7c0-12.2-9.8-22-22-22h-56c-12.2 0-22-9.9-22-22V22Z" />
    </svg>
  );
}

/** Sticky Bio / Story / Work switcher that follows the section in view. */
export default function SideNav() {
  const [active, setActive] = useState("bio");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="side-nav" aria-label="On this page">
      {items.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} className={`side-link${active === id ? " is-active" : ""}`} aria-current={active === id ? "true" : undefined}>
          <Icon size={24} />
          <span className="mono">{label}</span>
        </a>
      ))}
    </nav>
  );
}
