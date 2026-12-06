import type { Metadata } from "next";
import { Corners, HandArrow } from "@/components/Bits";
import Draggable from "@/components/Draggable";
import { Squiggle } from "@/components/Icons";
import ImageSlot from "@/components/ImageSlot";
import NoteForm from "@/components/NoteForm";
import Ruler from "@/components/Ruler";
import Shell from "@/components/Shell";
import { contactPage as c } from "@/data/pages";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact · Leeladhar Abburi",
  description: "Leave me a note about a project, a role or a hard design problem.",
};

const socials = [
  {
    label: "LinkedIn",
    href: site.linkedin,
    d: "M19.8 2a2.2 2.2 0 0 1 2.2 2.2v15.6a2.2 2.2 0 0 1-2.2 2.2H4.2A2.2 2.2 0 0 1 2 19.8V4.2A2.2 2.2 0 0 1 4.2 2h15.6Zm-.6 17.2v-5.9a3.6 3.6 0 0 0-3.6-3.6c-.9 0-2 .6-2.6 1.4V9.9H9.9v9.3H13v-5.5a1.5 1.5 0 0 1 3.1 0v5.5h3.1ZM6.3 8.2a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8Zm1.6 11V9.9H4.8v9.3h3.1Z",
  },
  {
    label: "GitHub",
    href: site.github,
    d: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    d: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.4 7H3.9l-.1.9L12 14l8.2-6.1-.1-.9h-.5L12 12.2Z",
  },
];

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

export default function ContactPage() {
  return (
    <Shell active="contact" footer={false} pill={false}>
      <main className="page ct-page">
        <Ruler />
        <div className="ct-main">
          <div className="ct-polaroids">
            <Draggable className="ct-pol" rotate={-20}>
              <Polaroid {...c.polaroidLeft} />
            </Draggable>
            <Draggable className="ct-pol" rotate={27}>
              <Polaroid {...c.polaroidRight} />
            </Draggable>
          </div>

          <div className="ct-center">
            <div className="ct-note-label pop" style={{ "--pd": "0.1s" } as React.CSSProperties}>
              <h2 className="hand">leave me a note</h2>
              <Squiggle />
            </div>
            <div className="ct-title pop" style={{ "--pd": "0.2s" } as React.CSSProperties}>
              <Corners color="var(--blue)" />
              <h1 className="display">Contact</h1>
            </div>
            <div className="pop" style={{ "--pd": "0.35s", width: "100%", maxWidth: 380 } as React.CSSProperties}>
              <NoteForm />
            </div>
          </div>

          <p className="ct-quote pop" style={{ "--pd": "0.5s" } as React.CSSProperties}>
            <HandArrow />
            <span className="hand">{c.available}</span>
          </p>
        </div>

        <nav className="ct-social pop" style={{ "--pd": "0.6s" } as React.CSSProperties} aria-label="Elsewhere">
          {socials.map((s) => (
            <a key={s.label} href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="ct-social-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d={s.d} />
              </svg>
              <span className="mono">{s.label}</span>
            </a>
          ))}
        </nav>
      </main>
    </Shell>
  );
}
