import Link from "next/link";
import { site } from "@/data/site";
import Avatar from "./Avatar";
import Clock from "./Clock";
import { IconFast, IconSpark, Pointer, Squiggle } from "./Icons";
import Ruler from "./Ruler";
import SplitText from "./SplitText";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <Ruler />
        <Clock timeZone={site.timeZone} />
      </div>

      <div className="hero-content">
        <div className="bubble bubble-l pop" style={{ "--pd": "1.1s" } as React.CSSProperties}>
          <Avatar />
        </div>
        <div className="bubble bubble-r pop" style={{ "--pd": "1.25s" } as React.CSSProperties}>
          <Avatar />
        </div>

        <div className="hero-name-group">
          <div className="hello pop" style={{ "--pd": ".1s" } as React.CSSProperties}>
            <p className="hand">my name is</p>
            <Squiggle />
          </div>

          <div className="name-box" data-cursor="Hi there!">
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <SplitText as="h1" className="display name" text={site.firstName} mode="x" stagger={0.06} delay={0.15} />
            <p className="note note-mint pop" style={{ "--pd": ".9s" } as React.CSSProperties}>
              {site.currentlyAt}
            </p>
            <p className="note note-cream pop" style={{ "--pd": "1s" } as React.CSSProperties}>
              {site.previouslyAt}
            </p>
          </div>

          <div className="available">
            <span className="dot" />
            <SplitText className="mono" text={site.available} stagger={0.015} delay={0.5} />
          </div>
        </div>

        <div className="hero-bottom">
          <p className="hero-line pop" style={{ "--pd": "1.1s" } as React.CSSProperties}>
            I design <span className="inline-sticker s-blue"><IconSpark size={18} /></span> enterprise products people
            actually use <span className="inline-sticker s-pink"><IconFast size={14} /></span>.
          </p>
          <Link href="/contact" className="btn-dark pop" style={{ "--pd": "1.2s" } as React.CSSProperties}>
            <span className="btn-dark-icon">
              <IconFast size={16} />
            </span>
            <span className="mono">Contact me</span>
            <span className="btn-dots" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
          </Link>

          <div className="badge badge-role pop" style={{ "--pd": "1.35s" } as React.CSSProperties}>
            <span className="mono">{site.role}</span>
            <Pointer className="badge-ptr" fill="var(--yellow)" />
          </div>
          <div className="badge badge-loc pop" style={{ "--pd": "1.45s" } as React.CSSProperties}>
            <Pointer className="badge-ptr" fill="var(--pink)" />
            <span className="mono">{site.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
