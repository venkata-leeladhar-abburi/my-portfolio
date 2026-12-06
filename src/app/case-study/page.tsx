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
  description: "Products I designed that are in live use: a school platform, a silk ERP, a police portal and a college fest game.",
};

export default function CaseStudyPage() {
  return (
    <Shell active="case-study">
      <main className="page">
        <Ruler />
        <section className="cs-page">
          <SplitText as="h1" className="display page-title" text="Case studies" mode="x" stagger={0.05} />
          <div className="cs-grid">
            {projects.map((p, i) => {
              const external = p.href.startsWith("http");
              return (
                <a
                  key={p.slug}
                  href={p.href}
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
                        {caseStudies.dates[p.slug]}
                      </span>
                      <Slant className="cs-slant" />
                    </div>
                    <div className="cs-media">
                      <div className="cs-img">
                        <ImageSlot src={p.image} alt={`${p.title} preview`} label={`${p.slug}.jpg`} />
                      </div>
                    </div>
                  </div>
                  <div className="cs-text">
                    <h2>{p.title}</h2>
                    <p>{caseStudies.lines[p.slug]}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </Shell>
  );
}
