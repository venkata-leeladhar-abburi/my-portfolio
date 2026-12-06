import type { ReactNode } from "react";
import { site } from "@/data/site";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Effects from "./Effects";
import Nav, { type NavKey } from "./Nav";

/** Everything every page shares: nav, the "Let's Talk" footer, resume pill, cursor and scroll effects. */
export default function Shell({ active, children, footer = true, pill = true }: { active: NavKey; children: ReactNode; footer?: boolean; pill?: boolean }) {
  return (
    <>
      <noscript>
        <style>{`.loader{display:none}.split .ch,.pop,[data-reveal]{opacity:1!important;transform:none!important;translate:none!important;scale:none!important}html body{overflow:auto!important}`}</style>
      </noscript>
      <Nav active={active} />
      {children}
      {footer && <Contact />}
      {pill && (
        <a className="resume-pill mono" href={site.resume} target="_blank" rel="noreferrer">
          Resume ↓
        </a>
      )}
      <Cursor />
      <Effects />
    </>
  );
}
