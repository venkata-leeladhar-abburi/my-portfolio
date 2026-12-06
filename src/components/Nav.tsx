"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/data/site";
import Avatar from "./Avatar";
import { IconFlower, IconHeart, IconHome, IconPill, IconStairs, IconWork, Logo } from "./Icons";

export type NavKey = "home" | "about" | "case-study" | "services" | "contact";

const links = [
  { key: "home", label: "Home", href: "/", Icon: IconHome },
  { key: "about", label: "About", href: "/about", Icon: IconFlower },
  { key: "case-study", label: "Case study", href: "/case-study", Icon: IconWork },
  { key: "services", label: "Services", href: "/services", Icon: IconPill },
] as const;

export default function Nav({ active }: { active: NavKey }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  };

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <nav className="nav-inner" aria-label="Main">
        <div className="nav-left">
          <Link href="/" className="nav-logo" aria-label="Home">
            <Logo />
          </Link>
          <span className="nav-rule" />
          <button className="nav-menu-btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="mono">Menu</span>
            <span className="burger" />
          </button>
        </div>

        <ul className="nav-links">
          {links.map(({ key, label, href, Icon }) => (
            <li key={key}>
              <Link
                href={href}
                className={`nav-link${active === key ? " is-active" : ""}`}
                aria-current={active === key ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <Icon />
                <span className="mono">{label}</span>
              </Link>
            </li>
          ))}
          <li>
            <a href={site.github} className="nav-link" target="_blank" rel="noreferrer">
              <IconStairs />
              <span className="mono">GitHub</span>
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <button className="chip mono" onClick={copyEmail} data-cursor={copied ? "Copied!" : "Copy email"} aria-label="Copy email address">
            {copied ? "OK" : "EM"}
          </button>
          <a className="chip mono" href={site.linkedin} target="_blank" rel="noreferrer" data-cursor="LinkedIn" aria-label="LinkedIn">
            IN
          </a>
          <Avatar className="nav-avatar" />
          <Link className={`btn-outline mono${active === "contact" ? " is-active" : ""}`} href="/contact" onClick={() => setOpen(false)}>
            <IconHeart />
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
