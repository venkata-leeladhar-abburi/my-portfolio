import { site } from "@/data/site";
import Draggable from "./Draggable";
import { IconEye, IconSpark } from "./Icons";
import ImageSlot from "./ImageSlot";

function Polaroid({ image, caption }: { image: string | null; caption: string }) {
  return (
    <figure className="polaroid">
      <div className="polaroid-img">
        <ImageSlot src={image} alt={caption} label="photo" />
      </div>
      <figcaption className="hand">{caption}</figcaption>
    </figure>
  );
}

const tiles = [
  // one icon tile after each skill tag, in the tag's colour
  <span key="a" className="tile tile-yellow"><IconSpark size={36} /></span>,
  <span key="b" className="tile tile-ink"><span className="tile-flower" /><span className="tile-core" /></span>,
  <span key="c" className="tile tile-pink"><IconEye size={52} /><span className="tile-star"><IconSpark size={18} /></span></span>,
  <span key="d" className="tile tile-blue"><span className="tile-grid"><i /><i /><i /><i /></span></span>,
];
const tagColors = ["yellow", "green", "pink", "blue"];

export default function About() {
  return (
    <section className="about">
      <svg className="about-wave" viewBox="0 0 930 94" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C 140 10, 260 10, 380 52 S 620 96, 760 40 S 900 18, 930 30" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="about-inner" id="about">
        <div className="about-deco">
          <p className="hand about-me">about me!</p>
        </div>

        <div className="whats-up" data-reveal="">
          <span className="sq tl" />
          <span className="sq tr" />
          <span className="sq bl" />
          <span className="sq br" />
          <h2>what&apos;s up</h2>
        </div>

        <div className="polaroids">
          <Draggable className="pol-l" rotate={12}>
            <Polaroid {...site.about.polaroidLeft} />
          </Draggable>
          <Draggable className="pol-r" rotate={-14}>
            <Polaroid {...site.about.polaroidRight} />
          </Draggable>
        </div>

        <p className="about-text" data-reveal="">
          I&apos;m {site.firstName} <span className="inline-sticker s-blue big"><IconSpark size={30} /></span> a UX
          designer in Ongole who gets excited <span className="inline-sticker s-yellow big s-folder" /> about making
          complicated things simple <span className="inline-sticker s-pink big s-check" />.
        </p>

        <ul className="skills">
          {site.about.skills.map((s, i) => (
            <li key={s} className="skill-pair" data-reveal="" style={{ "--i": i } as React.CSSProperties}>
              <span className={`skill skill-${tagColors[i]}`}>{s}</span>
              {tiles[i]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
