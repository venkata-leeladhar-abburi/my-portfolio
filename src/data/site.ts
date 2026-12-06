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
  avatar: null as string | null, // e.g. "/me/avatar.jpg"
  currentlyAt: "Founder at One Stop Solutions",
  previouslyAt: "Previously at Vision Triad",
  available: "Open to UX roles & thoughtful projects",
  heroLine: "I design enterprise products people actually use",
  about: {
    polaroidLeft: { image: null as string | null, caption: "me, 2026" },
    polaroidRight: { image: null as string | null, caption: "my desk" },
    // Rendered as: "I'm Leeladhar [sticker] a UX designer in Ongole who gets excited [sticker] about making complicated things simple [sticker]."
    skills: ["User Research", "Design Systems", "Prototyping", "Dashboards"],
  },
  worksNote:
    "Real products, live in a school, a silk factory and a police district. Here is how they came together.",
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
      "717 students and 30+ teachers at Lotus School swapped paper and WhatsApp for one school platform.",
    tags: ["EdTech SaaS", "Dashboards"],
    theme: "blue",
    image: null,
    href: "https://app.timelly.in",
  },
  {
    slug: "beere-erp",
    number: "02",
    date: "Vision Triad · 2026",
    title: "Beere Silks ERP",
    blurb:
      "Inventory, production, weavers and geofenced attendance for a silk house, in one live ERP.",
    tags: ["Manufacturing", "Role-based"],
    theme: "ink",
    image: null,
    href: "https://erp.beere-kesava-and-brothers.org",
  },
  {
    slug: "grievance-portal",
    number: "03",
    date: "Shraddha · 2025",
    title: "Police Portal",
    blurb:
      "Visitors register by QR code at hotels, and Sri Sathya Sai District Police track arrivals in real time.",
    tags: ["GovTech", "Public safety"],
    theme: "yellow",
    image: null,
    href: "/contact",
  },
  {
    slug: "ornate-26",
    number: "04",
    date: "RGUKT Ongole · 2026",
    title: "Ornate '26",
    blurb:
      "A college fest turned into a space world where 6,000+ students chase points, badges and certificates.",
    tags: ["Gamification", "Team lead"],
    theme: "pink",
    image: null,
    href: "https://ornate-one.vercel.app",
  },
];
