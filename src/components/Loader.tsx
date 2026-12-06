"use client";

import { useEffect, useState } from "react";

const LINES = ["Hi there!", "I'm Leeladhar"];

/** Intro: a chat bubble types two lines, then the sheet lifts away. */
export default function Loader() {
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    let cancelled = false;

    const finish = () => {
      html.classList.add("is-loaded");
      document.dispatchEvent(new Event("site:loaded"));
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("intro-seen")) {
      finish();
      const id = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(id);
    }

    (async () => {
      await wait(250);
      for (let l = 0; l < LINES.length; l++) {
        if (cancelled) return;
        setLine(l);
        for (let c = 1; c <= LINES[l].length; c++) {
          await wait(55);
          if (cancelled) return;
          setTyped(LINES[l].slice(0, c));
        }
        await wait(l === LINES.length - 1 ? 500 : 650);
      }
      if (cancelled) return;
      sessionStorage.setItem("intro-seen", "1");
      setLeaving(true);
      finish();
      await wait(900);
      if (!cancelled) setGone(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader${leaving ? " is-leaving" : ""}`} aria-hidden="true">
      <div className={`loader-bubble${line === 1 ? " alt" : ""}`}>
        {typed}
        <span className="caret" />
      </div>
    </div>
  );
}
