"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { CursorTag } from "./Bits";
import { IconArrow } from "./Icons";

type Step = { title: string; body: string; color: string; tag: string; icon: ReactNode };

/**
 * "How I work": the section pins while you scroll and the phone cards slide in from the right,
 * growing and straightening as they reach the middle. Below 1200px it is a plain grid.
 */
export default function Process({ steps, heading }: { steps: Step[]; heading: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const tr = track.current!;
    const phones = [...tr.querySelectorAll<HTMLElement>(".phone-wrap")];
    const wide = matchMedia("(min-width: 1200px)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const reset = () => {
      tr.style.transform = "";
      phones.forEach((p) => (p.style.transform = ""));
    };

    const tick = () => {
      raf = 0;
      if (!wide.matches) return reset();
      const r = el.getBoundingClientRect();
      const run = el.offsetHeight - innerHeight;
      const prog = Math.min(1, Math.max(0, -r.top / run));
      const cellW = phones[0]?.parentElement?.offsetWidth ?? 0;
      // travel until the last card's centre sits at 62% of the screen
      const shift = Math.max(0, tr.scrollWidth - cellW / 2 - innerWidth * 0.62);
      tr.style.transform = `translate3d(${-prog * shift}px,0,0)`;
      phones.forEach((p, i) => {
        if (reduce) return (p.style.transform = "none");
        const b = p.getBoundingClientRect();
        const center = b.left + b.width / 2;
        // full size once the card's centre is at 62% of the screen, half size just past the right edge
        const t = Math.min(1, Math.max(0, 1 - (center - innerWidth * 0.62) / (innerWidth * 0.45)));
        const s = 0.5 + 0.5 * t;
        const rot = (i % 2 ? 5 : -5) * (1 - t);
        p.style.transform = `scale(${s}) rotate(${rot}deg)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="process" ref={wrap}>
      <div className="process-pin">
        <div className="process-track" ref={track}>
          <div className="process-head">{heading}</div>
          {steps.map((s, i) => (
            <div className="process-cell" key={s.title}>
              <div className="phone-wrap">
                <article className="phone" style={{ background: s.color } as CSSProperties}>
                  <span className="phone-notch" />
                  <span className="phone-icon">{s.icon}</span>
                  <div className="phone-text">
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                  <span className="phone-go">
                    <IconArrow size={20} />
                  </span>
                  <CursorTag label={`step 0${i + 1}`} color={s.tag} className="phone-tag" />
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
