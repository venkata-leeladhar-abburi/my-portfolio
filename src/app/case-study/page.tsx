import type { Metadata } from "next";
import ImageSlot from "@/components/ImageSlot";
import Ruler from "@/components/Ruler";
import Shell from "@/components/Shell";
import Slant from "@/components/Slant";
import SplitText from "@/components/SplitText";
import { caseStudies } from "@/data/pages";
import { projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Case studies · Leeladhar Abburi",
  description: "Products I designed that are in live use: a school platform, a silk ERP, a college system and a fest game, plus websites and dashboards from One Stop Solutions.",
};

const cards = [
  ...projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    tab: caseStudies.dates[p.slug],
    line: caseStudies.lines[p.slug],
    image: p.image,
    href: p.href,
  })),
  ...caseStudies.more,
];

export default function CaseStudyPage() {
  return (
    <Shell active="case-study">
      <main className="page">
        <Ruler />
        <section className="cs-page">
          <SplitText as="h1" className="display page-title" text="Case studies" mode="x" stagger={0.05} />
          <div className="cs-grid">
            {cards.map((c, i) => {
              const external = c.href.startsWith("http");
              return (
                <a
                  key={c.slug}
                  href={c.href}
                  className="cs-card"
                  data-reveal=""
                  data-cursor={external ? "Visit live" : "Ask me"}
                  style={{ transitionDelay: `${(i % 2) * 0.12}s` }}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <div className="cs-folder">
                    <div className="cs-tabrow">
                      <span className="cs-tab mono">
                        <span className="dot" />
                        {c.tab}
                      </span>
                      <Slant className="cs-slant" />
                    </div>
                    <div className="cs-media">
                      <div className="cs-img">
                        <ImageSlot src={c.image} alt={`${c.title} preview`} label={`${c.slug}.jpg`} />
                      </div>
                    </div>
                  </div>
                  <div className="cs-text">
                    <h2>{c.title}</h2>
                    <p>{c.line}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="cs-also" data-reveal="">
            <h2 className="cs-also-title">Also worked on</h2>
            <ul className="cs-also-list">
              {caseStudies.also.map((a) => (
                <li key={a.title}>
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noreferrer">
                      {a.title}
                    </a>
                  ) : (
                    <span>{a.title}</span>
                  )}
                  <span className="cs-also-note">{a.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </Shell>
  );
}
