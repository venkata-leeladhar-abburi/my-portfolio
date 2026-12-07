// All the words on the site live here. Swap images in by setting a path
// (e.g. "/work/timelly.jpg" placed in /public/work) instead of null.

export const site = {
  firstName: "Leeladhar",
  fullName: "Venkata Leeladhar Abburi",
  role: "UX Designer",
  location: "Ongole, IN",
  timeZone: "Asia/Kolkata",
  email: "leeladharabburi2032@gmail.com",
  linkedin: "https://linkedin.com/in/venkata-leeladhar-abburi",
  github: "https://github.com/venkata-leeladhar-abburi",
  studio: "https://onestop-solutions.in",
  resume: "/resume.pdf",
  avatar: "/me/avatar.jpg" as string | null,
  currentlyAt: "Founder at One Stop Solutions",
  previouslyAt: "Previously at Vision Triad",
  available: "Open to UX roles & thoughtful projects",
  heroLine: "I design enterprise products people actually use",
  about: {
    polaroidLeft: { image: null as string | null, caption: "me, 2026" },
    polaroidRight: { image: "/me/exploring.jpg" as string | null, caption: "out exploring" },
    // Rendered as: "I'm Leeladhar [sticker] a UX designer in Ongole who gets excited [sticker] about making complicated things simple [sticker]."
    skills: ["User Research", "Design Systems", "Prototyping", "Dashboards"],
  },
  worksNote:
    "Real products, live in a school, a silk house, a college and a 6,000-student fest. Here is how they came together.",
  cta: {
    body:
      "I'm happiest digging into messy, role-heavy problems with smart people, and shipping things that make someone's working day easier.",
    comment:
      "Open to UX roles, freelance projects, and conversations about hard design problems.",
  },
};

export type Project = {
  slug: string;
  number: string;
  date: string;
  title: string;
  blurb: string;
  tags: [string, string];
  theme: "blue" | "ink" | "yellow" | "pink";
  image: string | null;
  href: string;
};

export const projects: Project[] = [
  {
    slug: "timelly",
    number: "01",
    date: "Vision Triad · 2026",
    title: "Timelly",
    blurb:
      "717 students and 30+ teachers at Lotus School swapped paper registers and WhatsApp groups for one school platform.",
    tags: ["EdTech SaaS", "Dashboards"],
    theme: "blue",
    image: "/work/timelly.webp",
    href: "https://app.timelly.in",
  },
  {
    slug: "beere-erp",
    number: "02",
    date: "Vision Triad · 2026",
    title: "Beere Silks ERP",
    blurb:
      "A Dharmavaram silk house making sarees since 1999 now runs yarn to sale in one ERP: six role portals, GST bills and WhatsApp reports.",
    tags: ["Manufacturing", "6 role portals"],
    theme: "ink",
    image: "/work/beere-erp.webp",
    href: "https://erp.beere-kesava-and-brothers.org",
  },
  {
    slug: "s-campus",
    number: "03",
    date: "Shraddha · 2025",
    title: "S-Campus",
    blurb:
      "Admissions to transport in one college system, with its own login for admins, faculty, students, parents and drivers.",
    tags: ["College SaaS", "9 portals"],
    theme: "yellow",
    image: "/work/s-campus.webp",
    href: "https://s-campus.figma.site",
  },
  {
    slug: "ornate-26",
    number: "04",
    date: "RGUKT Ongole · 2026",
    title: "Ornate '26",
    blurb:
      "A college fest turned into a space world: 6,000+ students unlock events like missions, and organisers run it all from one dashboard.",
    tags: ["Gamification", "Team lead"],
    theme: "pink",
    image: "/work/ornate-26.webp",
    href: "https://ornate-one.vercel.app",
  },
];
