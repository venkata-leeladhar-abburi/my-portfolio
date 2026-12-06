import Link from "next/link";
import { site } from "@/data/site";
import Avatar from "./Avatar";
import Clover from "./Clover";
import { IconBolt, IconFast } from "./Icons";
import Ruler from "./Ruler";
import SplitText from "./SplitText";

function PatternIcon() {
  return (
    <span className="cta-icon" aria-hidden="true">
      <span className="cta-pattern">
        <i /><i /><i /><i />
      </span>
      <span className="cta-fast">
        <IconFast size={32} />
      </span>
    </span>
  );
}

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <div className="talk">
          <div className="talk-art">
            <Clover />
          </div>
          <div className="talk-text">
            <SplitText as="h2" className="display talk-title" text="Let's Talk" mode="x" stagger={0.05} />
            <p className="talk-body" data-reveal="">
              {site.cta.body}
            </p>
          </div>
        </div>

        <div className="cta-box">
          <svg className="cta-shape" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 330 L640 215 L470 360 L560 352 L330 600 L0 600 Z" fill="var(--yellow)" />
          </svg>
          <span className="cta-float f1" />
          <span className="cta-float f2" />
          <span className="cta-float f3" />

          <Link className="cta-btn" href="/contact" data-reveal="" data-cursor="Say hi">
            <span className="cta-btn-fill" />
            <span className="cdot tl" />
            <span className="cdot tr" />
            <span className="cdot bl" />
            <span className="cdot br" />
            <PatternIcon />
            <span className="display cta-word">Contact</span>
            <PatternIcon />
          </Link>

          <div className="comment" data-reveal="">
            <p className="comment-head">Comment</p>
            <div className="comment-body">
              <Avatar className="comment-avatar" />
              <div>
                <p className="comment-name">{site.firstName}</p>
                <p>{site.cta.comment}</p>
                <span className="react mono">
                  <IconBolt size={18} /> 1
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-links mono">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.studio} target="_blank" rel="noreferrer">One Stop Solutions</a>
          <a href={site.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
      </div>
      <Ruler />
    </footer>
  );
}
