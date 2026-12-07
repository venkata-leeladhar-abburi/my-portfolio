// Words for the About, Case study, Services and Contact pages.
// Images: set a path (e.g. "/me/portrait.jpg", file placed in /public/me) instead of null.

export const aboutPage = {
  portrait: { image: "/me/avatar.jpg" as string | null, caption: "it's me" },
  intro: [
    "I design the tools people use to run a school, a silk factory or a police district. The people using them are busy, often on a phone, and have real work to finish. My job is to make the screen the easy part of their day.",
    "I've designed for teams of two and led a team of ten. I've interviewed principals, weavers, hotel staff and students, and I've built design systems from scratch for products with eleven different roles. What stays the same is talking to the people first, working closely with developers, and testing every release before it goes live.",
  ],
  now: "Right now I run One Stop Solutions, a small design and development studio with clients in India and the US. Before that I spent six months at Vision Triad shipping Timelly and the Beere Silks ERP, two products that are now used every day.",
  offScreen:
    "When I'm not designing, I'm studying Computer Science at RGUKT Ongole, building with Claude Code and n8n, or helping out with Helping Hands, our campus welfare group.",
  principles: [
    {
      title: "Talking to people first",
      body: "Before any wireframe, I sit with the people who'll use it. For Ornate '26 I interviewed about twenty students and learned that recognition, not prizes, made people show up. The whole design followed from that.",
      note: "ask first, draw later.",
      color: "var(--sky)",
    },
    {
      title: "One product, many roles",
      body: "Most of what I design has admins, teachers, parents, staff and owners all looking at the same data. I map every role and its daily tasks so each person sees only what they need.",
      note: "who is this screen for?",
      color: "var(--cream)",
    },
    {
      title: "Shipping with developers",
      body: "I write working front-end in React and Next.js, so handoff is a conversation, not a file. I test each release against what the client asked for before it goes live.",
      note: "we, not me.",
      color: "var(--mint)",
    },
    {
      title: "Small details, real trust",
      body: "A clear error message, a QR code a hotel clerk can scan in seconds, a dashboard that loads on a slow phone. These small things decide whether people keep using a product.",
      note: "details build trust.",
      color: "#fabed1",
    },
  ],
  timeline: [
    {
      org: "One Stop Solutions",
      role: "Founder & UI/UX Lead",
      body: "I lead a 10-person design and development team working with 7 clients in India and the US. Projects include the Sapience S2P website, the NGB course platform, the AARAVI Collectives store and an AI voice agent that books hospital appointments.",
      dates: "Jan 2026 – Now",
      current: true,
      mark: "OS",
      color: "var(--blue)",
    },
    {
      org: "Vision Triad Technologies",
      role: "Software Development Intern",
      body: "I led research, UX and client calls for the Beere Silks ERP, and designed Timelly, the school platform now used by 717 students and 30+ teachers at Lotus School. I also tested each release with the developers before go-live.",
      dates: "May 2026 – Nov 2026",
      current: false,
      mark: "VT",
      color: "var(--yellow)",
    },
    {
      org: "Shraddha",
      role: "UI/UX Design Intern",
      body: "I designed the Foreign Nationals Grievance Portal used by Sri Sathya Sai District Police, and was the only designer on S-Campus, a 9-portal college system, and a hostel system now live at SSE Engineering College.",
      dates: "Jul 2025 – Jan 2026",
      current: false,
      mark: "SH",
      color: "var(--pink)",
    },
    {
      org: "SSIT Solutions",
      role: "UI/UX Design Intern",
      body: "I interviewed college management and studied existing platforms to scope 11 role-based dashboards for a university system, then built its design system and handed the admin dashboard to developers with documentation.",
      dates: "Feb 2025 – Aug 2025",
      current: false,
      mark: "SS",
      color: "var(--green)",
    },
    {
      org: "RGUKT Ongole",
      role: "B.Tech, Computer Science · CGPA 8.1",
      body: "Studying computer science, with certificates in User Experience Design (Accenture) and UI/UX Design (Tutedude). Team lead for the Ornate '26 fest platform.",
      dates: "2023 – 2027",
      current: false,
      mark: "RG",
      color: "var(--brown)",
    },
  ],
};

export const caseStudies = {
  // One short line per featured project, shown under the title on the Case study page.
  lines: {
    timelly: "A school swapped paper registers and WhatsApp groups for one calm dashboard.",
    "beere-erp": "From notebooks and phone calls to a live ERP that weavers, staff and owners all use.",
    "s-campus": "Nine portals, one platform for the whole college, from admissions to the bus route.",
    "ornate-26": "Turning a college fest into a game 6,000+ students actually wanted to play.",
  } as Record<string, string>,
  dates: {
    timelly: "Nov 2026",
    "beere-erp": "Oct 2026",
    "s-campus": "2025",
    "ornate-26": "Jan 2026",
  } as Record<string, string>,
  // More work from One Stop Solutions, shown after the featured four.
  more: [
    { slug: "aaravi", title: "Aaravi Collectives", tab: "Brand site", line: "A luxury silk label's heritage, told in cinematic scenes, with a waitlist before launch.", image: "/work/aaravi.webp", href: "https://aaravi-collectives.vercel.app" },
    { slug: "ngb", title: "NGB Evolve", tab: "Coaching site", line: "A bold black-and-lime site that turns a fitness creator's followers into sign-ups.", image: "/work/ngb.webp", href: "https://fitness-platform-ngb.vercel.app" },
    { slug: "ornate-core", title: "Ornate Core", tab: "Dashboards", line: "The event system behind Ornate: branches, events, schedules and live standings.", image: "/work/ornate-core.webp", href: "https://ornate-ems.figma.site" },
    { slug: "sapience", title: "Sapience S2P", tab: "AI website", line: "A website for an enterprise platform where AI agents run business processes end to end.", image: "/work/sapience.webp", href: "https://sapiences2p-bice.vercel.app" },
    { slug: "lumora", title: "Lumora Health", tab: "Clinic site", line: "Services, doctors and bookings for a gentle, modern dental clinic.", image: "/work/lumora.webp", href: "https://lumora-health-services.vercel.app" },
    { slug: "timelly-deck", title: "Timelly pitch deck", tab: "Pitch deck", line: "An investor deck built as a website, so the story scrolls instead of clicks.", image: "/work/timelly-deck.webp", href: "https://pitchdeck.timelly.in" },
  ],
  // Smaller or private projects, listed by name only.
  also: [
    { title: "Police Portal", note: "Foreign nationals grievance portal for Sri Sathya Sai District Police" },
    { title: "LimitX", note: "A Flutter app for paying tuition fees and finding tutors" },
    { title: "Agency OS", note: "Our own platform for running an agency", href: "https://agency-os-oss.vercel.app" },
    { title: "Billing app", note: "Store billing with WhatsApp offers" },
    { title: "BigLogic.ai", note: "Website for a US AI company", href: "https://big-logic-d3.vercel.app" },
    { title: "Bookaholic", note: "An online store for e-books", href: "https://bookaholic-main.vercel.app" },
    { title: "SSE College", note: "Moodle, a hostel system and a website redesign" },
    { title: "UMS for SSIT", note: "11 role-based dashboards and their design system" },
  ] as { title: string; note: string; href?: string }[],
};

export const servicesPage = {
  available: "Open for new projects",
  intro:
    "I'm happiest on projects where I can dig into messy problems, work with smart people, and ship things that make someone's working day easier.",
  services: [
    {
      title: "Product Design",
      body: "Role-based products, from the first interview to the final screen.",
      color: "var(--blue)",
      bg: "var(--sky)",
      shape: "burst",
      tags: ["UX research", "User flows", "Wireframing", "Prototyping", "Usability testing"],
    },
    {
      title: "Web Design",
      body: "Websites and landing pages with a clear story, designed to be built and shipped.",
      color: "var(--yellow)",
      bg: "var(--cream)",
      shape: "plus",
      tags: ["Art direction", "Web design", "Responsive design", "Framer & Next.js", "Motion & interaction"],
    },
    {
      title: "Design Systems",
      body: "Reusable components and tokens, so teams design and build faster.",
      color: "var(--pink)",
      bg: "#fabed1",
      shape: "clover",
      dark: true,
      tags: ["UI systems", "Component libraries", "Design tokens", "Documentation", "Developer handoff"],
    },
    {
      title: "Dashboards & AI",
      body: "Admin dashboards, AI agents and automations that save hours of manual work.",
      color: "var(--green)",
      bg: "var(--mint)",
      shape: "flower",
      tags: ["Role-based dashboards", "Data-heavy UI", "AI voice agents", "n8n automations", "Rapid AI prototypes"],
    },
  ],
  process: [
    { title: "Discover", body: "First I meet the people who'll use it and watch how they work today.", color: "var(--sky)", tag: "var(--blue)" },
    { title: "Define", body: "I turn what I learn into roles, flows and priorities everyone agrees on.", color: "var(--cream)", tag: "var(--yellow)" },
    { title: "Design", body: "Then I sketch, prototype and test until the flow feels obvious.", color: "#fabed1", tag: "var(--pink)" },
    { title: "Deliver", body: "Finally I hand off a documented system and test each release before go-live.", color: "var(--mint)", tag: "var(--green)" },
  ],
  capabilities: [
    { label: "Research", color: "var(--green)", note: "var(--mint)", items: ["User interviews", "Benchmarking", "Design thinking", "User flows", "Information architecture"] },
    { label: "Design", color: "var(--blue)", note: "var(--sky)", items: ["Wireframing", "Hi-fi prototypes", "Role-based dashboards", "Responsive design", "Accessibility (WCAG)"] },
    { label: "Systems", color: "var(--yellow)", note: "var(--cream)", items: ["Design systems", "Figma Variables", "Component libraries", "Developer handoff"] },
    { label: "Build", color: "var(--pink)", note: "#fabed1", dark: true, items: ["Claude Code", "n8n automations", "React & Next.js", "Framer"] },
  ],
  faq: [
    {
      q: "Do you design websites, or only products?",
      a: "Both. Most of my work is role-based products and dashboards, but through One Stop Solutions I also design websites and online stores, like the Sapience S2P site and AARAVI Collectives.",
      color: "var(--sky)",
      react: "var(--blue)",
    },
    {
      q: "Can you build a design system, not just screens?",
      a: "Yes. At SSIT Solutions I built the design system for a university platform with 11 role-based dashboards and handed it to developers with documentation.",
      color: "var(--cream)",
      react: "var(--yellow)",
    },
    {
      q: "What does your process look like?",
      a: "Discover, define, design, deliver. I start with interviews, map the roles and flows, prototype in Figma, then test each release with the developers. Timelly and the Beere Silks ERP were built this way.",
      color: "var(--mint)",
      react: "var(--green)",
    },
    {
      q: "Do you work with developers, or code yourself?",
      a: "Both. I write working front-end in React and Next.js and prototype quickly with Claude Code, so I know what's practical to build before handoff.",
      color: "#fabed1",
      react: "var(--pink)",
    },
  ],
};

export const contactPage = {
  polaroidLeft: { image: null as string | null, caption: "random shot" },
  polaroidRight: { image: null as string | null, caption: "tiny moment!" },
  available: "I'm available for new projects!",
};
