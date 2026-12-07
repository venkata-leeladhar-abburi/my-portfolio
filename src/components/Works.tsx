import { projects, site, type Project } from "@/data/site";
import { IconArrow, IconImage, IconStairs, Squiggle } from "./Icons";
import ImageSlot from "./ImageSlot";
import Slant from "./Slant";
import SplitText from "./SplitText";

function Tag({ text }: { text: string }) {
  return (
    <span className="ftag">
      <span className="ftag-top">
        <span />
        <Slant />
      </span>
      <span className="ftag-body mono">{text}</span>
    </span>
  );
}

function Folder({ p, index }: { p: Project; index: number }) {
  return (
    <article className={`folder theme-${p.theme}`} id={`pj${index + 1}`} style={{ "--n": index } as React.CSSProperties}>
      <div className="folder-tabrow">
        <span className="folder-spacer" />
        {index > 0 && <Slant flip className="folder-slant slant-left" />}
        <span className="folder-tab mono">
          <IconStairs size={16} />
          project {p.number}
        </span>
        <Slant className="folder-slant" />
      </div>

      <div className="folder-card">
        <div className="folder-content">
          <div className="folder-text">
            <p className="folder-date mono">
              <span className="dot" />
              {p.date}
            </p>
            <SplitText as="h3" className="folder-title" text={p.title} stagger={0.03} />
            <SplitText as="p" className="folder-blurb" text={p.blurb} stagger={0.006} delay={0.2} />
            <a className="link-under mono" href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <IconArrow size={16} className="link-arrow" />
              View project
            </a>
          </div>
          <div className="folder-tags">
            <Tag text={p.tags[0]} />
            <Tag text={p.tags[1]} />
          </div>
        </div>

        <div className="folder-media">
          <div className="frame">
            <div className="frame-img">
              <ImageSlot src={p.image} alt={`${p.title} preview`} label={p.title} />
            </div>
            <span className="frame-line" />
            <span className="fsq tl" />
            <span className="fsq tr" />
            <span className="fsq bl" />
            <span className="fsq br" />
            <span className="frame-chip mono">
              <IconImage size={20} />
              {p.image ? p.image.split("/").pop() : `${p.slug}.jpg`}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Works() {
  return (
    <section className="works" id="work">
      <div className="works-head">
        <div className="works-deco">
          <p className="hand">explore my work!</p>
          <Squiggle />
        </div>
        <h2 className="display works-title">
          <SplitText text="Featured" mode="x" stagger={0.05} />
          <br />
          <SplitText text="Works" mode="x" stagger={0.05} delay={0.3} />
        </h2>
        <p className="works-note" data-reveal="">
          {site.worksNote}
        </p>
      </div>

      <div className="folders">
        {projects.map((p, i) => (
          <Folder key={p.slug} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
