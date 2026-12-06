"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Smooth scroll + reveal-on-view.
 * On the home page they wait for the intro loader; on other pages they start straight away.
 */
export default function Effects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    const start = () => {
      document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
      if (!reduce) lenis = new Lenis({ autoRaf: true, anchors: { offset: -48 } });
    };

    // No intro on this page: mark the site ready ourselves.
    if (!html.classList.contains("is-loaded") && !document.querySelector(".loader")) {
      html.classList.add("is-loaded");
    }

    if (html.classList.contains("is-loaded")) start();
    else document.addEventListener("site:loaded", start, { once: true });

    return () => {
      document.removeEventListener("site:loaded", start);
      io.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
