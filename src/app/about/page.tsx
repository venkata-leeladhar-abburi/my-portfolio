import type { Metadata } from "next";
import Avatar from "@/components/Avatar";
import { Corners, CursorTag, HandArrow, SectionLabel } from "@/components/Bits";
import Draggable from "@/components/Draggable";
import { IconBolt } from "@/components/Icons";
import ImageSlot from "@/components/ImageSlot";
import Ruler from "@/components/Ruler";
import Shell from "@/components/Shell";
import SideNav from "@/components/SideNav";
import SplitText from "@/components/SplitText";
import { aboutPage as a } from "@/data/pages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About · Leeladhar Abburi",
  description: "UX designer in Ongole, India. How I work and where I've worked.",
};

function Clover({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M50 100a50 50 0 0 0 50-50 50 50 0 0 0 50 50 50 50 0 0 0-50 50 50 50 0 0 0-50-50Zm0 0a50 50 0 1 0 50 50 50 50 0 1 0 50-50 50 50 0 1 0-50-50 50 50 0 1 0-50 50Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <Shell active="about">
      <main className="page">
        <Ruler />
        <div className="about-page">
          <aside className="side-col">
            <SideNav />
          </aside>

          <div className="ap-content">
            <SplitText as="h1" className="display page-title" text="About" mode="x" stagger={0.06} />

            {/* ── Bio ── */}
            <section className="ap-section" id="bio">
              <SectionLabel color="var(--yellow)">Main bio</SectionLabel>
              <div className="ap-box" style={{ "--bc": "var(--yellow)" } as React.CSSProperties}>
                <Corners color="var(--yellow)" />
                <p className="ap-lead" data-reveal="">
                  I&apos;m {site.firstName}{" "}
                  <Avatar className="lead-img" />{" "}
                  a UX designer in Ongole who gets excited <span className="inline-sticker big s-yellow s-folder" /> about making complicated things simple{" "}
                  <span className="inline-sticker big s-pink s-check" />.
                </p>
                {a.intro.map((t) => (
                  <p key={t.slice(0, 20)} className="ap-p" data-reveal="">
                    {t}
                  </p>
                ))}
                <div className="ap-row">
                  <div className="ap-note" data-reveal="">
                    {a.now}
                  </div>
                  <Draggable className="ap-polaroid" rotate={6}>
                    <figure className="polaroid">
                      <div className="polaroid-img">
                        <ImageSlot src={a.portrait.image} alt="Portrait of Leeladhar" label="photo" />
                      </div>
                      <figcaption className="hand">{a.portrait.caption}</figcaption>
                    </figure>
                  </Draggable>
                </div>
                <div className="ap-note ap-note-tilt" data-reveal="">
                  {a.offScreen}
                </div>
                <CursorTag label={site.firstName} color="var(--yellow)" className="ap-tag" />
              </div>
            </section>

            {/* ── Story ── */}
            <section className="ap-section ap-wide" id="story">
              <SectionLabel color="var(--pink)" dark>
                How I work
              </SectionLabel>
              <div className="ap-box ap-story" style={{ "--bc": "var(--pink)" } as React.CSSProperties}>
                <Corners color="var(--pink)" />
                {a.principles.map((p, i) => (
                  <div key={p.title} className={`story-row${i % 2 ? " flip" : ""}`}>
                    <article className="story-card" style={{ background: p.color }} data-reveal="">
                      <h3>{p.title}</h3>
                      <p>{p.body}</p>
                    </article>
                    <div className="story-note">
                      {i % 2 ? (
                        <>
                          <span className="hand" style={{ rotate: "9deg" }}>{p.note}</span>
                          <HandArrow flip />
                        </>
                      ) : (
                        <>
                          <HandArrow />
                          <span className="hand" style={{ rotate: "-15deg" }}>{p.note}</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
                <CursorTag label="My story" color="var(--pink)" dark className="ap-tag" />
              </div>
            </section>

            {/* ── Work ── */}
            <section className="ap-section ap-narrow" id="work">
              <SectionLabel color="var(--blue)">Where I&apos;ve worked</SectionLabel>
              <div className="ap-box ap-timeline" style={{ "--bc": "var(--blue)" } as React.CSSProperties}>
                <Corners color="var(--blue)" />
                <h2 className="tl-head">Timeline</h2>
                <ol className="tl-list">
                  {a.timeline.map((t) => (
                    <li key={t.org} className="tl-item" data-reveal="">
                      <span className="tl-mark mono" style={{ background: t.color, color: t.color === "var(--brown)" ? "var(--white)" : "var(--ink)" }}>
                        {t.mark}
                      </span>
                      <div className="tl-text">
                        <h3>{t.org}</h3>
                        <p className="tl-role mono">{t.role}</p>
                        <p>{t.body}</p>
                        <span className={`tl-date mono${t.current ? " is-current" : ""}`}>
                          {t.current ? <IconBolt size={18} /> : <Clover size={18} />}
                          {t.dates}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
                <CursorTag label="My work" color="var(--blue)" className="ap-tag" />
              </div>
            </section>
          </div>
        </div>
      </main>
    </Shell>
  );
}
