import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Avatar from "@/components/Avatar";
import { Corners, FolderTag } from "@/components/Bits";
import Draggable from "@/components/Draggable";
import { IconBolt, IconEye, IconFast, IconHeart, IconSpark, IconStairs, IconWork, Squiggle } from "@/components/Icons";
import Process from "@/components/Process";
import Ruler from "@/components/Ruler";
import Shell from "@/components/Shell";
import SplitText from "@/components/SplitText";
import { servicesPage as s } from "@/data/pages";

export const metadata: Metadata = {
  title: "Services · Leeladhar Abburi",
  description: "Product design, web design, design systems, dashboards and AI tools.",
};

const shapes: Record<string, string> = {
  burst:
    "M124.9 4.9 105.8 86l43.8-70.8c1.4-2.2 4.4-2.6 6.2-.8l29.8 29.7c1.8 1.8 1.5 4.9-.7 6.2L114 94.2l81.1-19.1c2.5-.6 4.9 1.3 4.9 3.9V121c0 2.6-2.4 4.5-4.9 3.9L114 105.8l70.8 43.8c2.2 1.4 2.6 4.4.8 6.2l-29.7 29.8c-1.8 1.8-4.9 1.5-6.2-.7L105.8 114l19.1 81.1c.6 2.5-1.3 4.9-3.9 4.9H79c-2.6 0-4.5-2.4-3.9-4.9L94.2 114l-43.8 70.8c-1.4 2.2-4.4 2.6-6.2.8L14.4 155.9c-1.8-1.8-1.5-4.9.7-6.2L86 105.8 4.9 124.9C2.4 125.5 0 123.6 0 121V79c0-2.6 2.4-4.5 4.9-3.9L86 94.2 15.2 50.4c-2.2-1.4-2.6-4.4-.8-6.2l29.7-29.8c1.8-1.8 4.9-1.5 6.2.8L94.2 86 75.1 4.9C74.5 2.4 76.4 0 79 0h42c2.6 0 4.5 2.4 3.9 4.9ZM100 111.4a11.4 11.4 0 1 0 0-22.8 11.4 11.4 0 0 0 0 22.8Z",
  plus: "M107.1 0H92.9v82.8L34.3 24.2 24.2 34.3l58.6 58.6H0v14.2h82.8l-58.6 58.6 10.1 10.1 58.6-58.6V200h14.2v-82.8l58.6 58.6 10.1-10.1-58.6-58.6H200V92.9h-82.8l58.6-58.6-10.1-10.1-58.6 58.6V0Z",
  clover: "M50 100a50 50 0 0 0 50-50 50 50 0 0 0 50 50 50 50 0 0 0-50 50 50 50 0 0 0-50-50Zm0 0a50 50 0 1 0 50 50 50 50 0 1 0 50-50 50 50 0 1 0-50-50 50 50 0 1 0-50 50Z",
  flower: "M100 138.7C14.6 254.8-54.7 185.5 61.3 100-54.8 14.5 14.5-54.7 100 61.3c85.5-116 154.8-46.8 38.7 38.7 116 85.5 46.7 154.8-38.7 38.7Z",
};

/** Zigzag edge between two colour bands, with the little square handles of a vector path. */
function Zigzag({ fill, className = "" }: { fill: string; className?: string }) {
  const pts = [
    [0, 100],
    [14, 14],
    [33, 91],
    [58, 26],
    [78, 87],
    [100, 0],
  ];
  return (
    <div className={`zigzag ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polygon points={`0,0 ${pts.map((p) => p.join(",")).join(" ")} 100,0`} fill={fill} />
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {pts.map(([x, y]) => (
        <i key={x} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
    </div>
  );
}

function Quarters({ size = 100 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 357 357" fill="currentColor" aria-hidden="true">
      <path d="M0 356.4c98.4 0 178.2-79.8 178.2-178.2H0v178.2Z" />
      <path d="M178.2 178.2C178.2 79.8 258 0 356.4 0v178.2H178.2Z" />
      <path d="M178.2 178.2C79.8 178.2 0 98.4 0 0h178.2v178.2Z" />
      <path d="M356.3 356.4c0-98.4-79.7-178.2-178.1-178.2v178.2h178.1Z" />
    </svg>
  );
}

const stepIcons = [<IconEye key="a" size={56} />, <IconStairs key="b" size={44} />, <IconSpark key="c" size={52} />, <IconFast key="d" size={44} />];
const faqIcons = [IconBolt, IconSpark, IconHeart, IconEye];

// Where each sticky note sits inside its capability panel (left %, top %, rotation)
const notePos = [
  [23, 34, -6],
  [33, 62, 2],
  [65, 12, -9],
  [76, 46, -9],
  [61, 84, 6],
];

export default function ServicesPage() {
  return (
    <Shell active="services">
      <main className="page">
        <Ruler />

        {/* ── Hero ── */}
        <section className="sv-hero">
          <p className="sv-avail pop" style={{ "--pd": "0.1s" } as CSSProperties}>
            <Avatar className="sv-avail-av" />
            <span className="mono">{s.available}</span>
          </p>
          <h1 className="sv-title">
            <SplitText className="display sv-what" text="what" mode="x" stagger={0.06} />
            <span className="sv-ido" data-reveal="">
              <Corners />
              <span className="sv-ido-icon">
                <IconWork size={100} />
              </span>
              <SplitText className="display" text="i do" mode="x" stagger={0.06} delay={0.25} />
              <span className="sv-ido-icon">
                <Quarters size={100} />
              </span>
            </span>
          </h1>
          <SplitText as="p" className="sv-intro" text={s.intro} stagger={0.006} delay={0.3} />
          <Link href="/contact" className="btn-dark" data-reveal="">
            <span className="btn-dark-icon">
              <IconFast size={16} />
            </span>
            <span className="mono">Contact me</span>
            <span className="btn-dots" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
          </Link>
        </section>

        {/* ── Services ── */}
        <section className="sv-list">
          <div className="sv-deco">
            <p className="hand">my services</p>
            <Squiggle />
          </div>
          <div>
            {s.services.map((sv, i) => (
              <section key={sv.title} className="sv-band" style={{ background: sv.bg } as CSSProperties} id={`service-${i + 1}`}>
                <Zigzag fill={i === 0 ? "var(--white)" : s.services[i - 1].bg} className="zz-top" />
                <svg className={`sv-shape shape-${sv.shape}`} viewBox="0 0 200 200" fill={sv.color} aria-hidden="true">
                  <path fillRule="evenodd" d={shapes[sv.shape]} />
                </svg>
                <div className="sv-band-head">
                  <span className="sv-num mono">(0{i + 1})</span>
                  <SplitText as="h2" className="display sv-band-title" text={sv.title} mode="x" stagger={0.04} />
                  <p className="sv-band-body" data-reveal="">
                    {sv.body}
                  </p>
                </div>
                <ul className="sv-tags">
                  {sv.tags.map((t, ti) => (
                    <li key={t} data-reveal="" style={{ transitionDelay: `${ti * 0.06}s` }}>
                      <FolderTag color={sv.color} dark={sv.dark}>
                        {t}
                      </FolderTag>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <Zigzag fill={s.services[s.services.length - 1].bg} className="zz-end" />
          </div>
        </section>

        {/* ── Process ── */}
        <Process
          steps={s.process.map((p, i) => ({ ...p, icon: stepIcons[i] }))}
          heading={
            <h2 className="display process-title">
              <SplitText text="How i" mode="x" stagger={0.05} />
              <br />
              <SplitText text="work" mode="x" stagger={0.05} delay={0.2} />
            </h2>
          }
        />

        {/* ── Capabilities ── */}
        <section className="caps">
          <h2 className="display caps-title">
            <SplitText text="core" mode="x" stagger={0.05} />
            <br />
            <SplitText text="capabilities" mode="x" stagger={0.04} delay={0.15} />
          </h2>
          <div className="caps-grid">
            {s.capabilities.map((c) => (
              <div key={c.label} className="cap-cell">
                <FolderTag color={c.color} dark={c.dark}>
                  {c.label}
                </FolderTag>
                <div className="cap-board">
                  {c.items.map((it, ii) => {
                    const [x, y, r] = notePos[ii];
                    return (
                      <Draggable key={it} className="cap-note" rotate={r} style={{ left: `${x}%`, top: `${y}%`, background: c.note }}>
                        {it}
                      </Draggable>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="faq">
          <SplitText as="h2" className="display faq-title" text="FAQ" mode="x" stagger={0.06} />
          <div className="faq-cols">
            {[s.faq.slice(0, 2), s.faq.slice(2)].map((col, ci) => (
              <div key={ci} className={`faq-col${ci ? " faq-col-r" : ""}`}>
                {col.map((f, fi) => {
                  const Icon = faqIcons[ci * 2 + fi];
                  return (
                    <article key={f.q} className="faq-card" data-reveal="">
                      <p className="comment-head">Question</p>
                      <div className="faq-row">
                        <span className="faq-user" style={{ background: f.color }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2a4.4 4.4 0 1 0 0 9.1A4.4 4.4 0 0 0 12 2ZM7.4 13.5A4.4 4.4 0 0 0 3 18.1v1.4c0 .9.6 1.7 1.5 1.8 5 .9 10 .9 15 0 .9-.1 1.5-.9 1.5-1.8v-1.4a4.4 4.4 0 0 0-4.4-4.6h-.4c-.2 0-.4 0-.6.1l-1 .4a8 8 0 0 1-5.2 0l-1-.4a2 2 0 0 0-.6-.1h-.4Z" />
                          </svg>
                        </span>
                        <div className="faq-q">
                          <p className="faq-who">Visitor</p>
                          <h3>{f.q}</h3>
                          <span className="react mono" style={{ "--rc": f.react } as CSSProperties}>
                            <Icon size={18} /> 1
                          </span>
                        </div>
                      </div>
                      <div className="faq-row">
                        <Avatar className="faq-av" />
                        <p className="faq-a">{f.a}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      </main>
    </Shell>
  );
}
