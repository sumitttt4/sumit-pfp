export const profile = {
  name: "Sumit Sharma",
  email: "sumitsharma9128@gmail.com",
  location: "Gurgaon, India",
  github: "https://github.com/sumitttt4",
  source: "https://github.com/sumitttt4/sumit-pfp",
  twitter: "https://x.com/sumitthq",
  twitterHandle: "@sumitthq",
  linkedin: "https://linkedin.com/in/sumitsharma4",
  timezone: "India (IST, UTC+5:30)",
  calendar: "https://cal.com/sumit-sharma/15min",
  resume:
    "https://drive.google.com/file/d/1rEQ2cCs-dJg18AEAcPp4AU5LHI4iTI9u/view?usp=sharing",
};

/* Newest first. Dates match the résumé. */
export const experience = [
  {
    company: "Fedup Studio",
    href: "https://fedup.studio",
    role: "Independent design engineer",
    date: "Jul 2025 to Present",
    current: true,
    description:
      "Landing pages, product interfaces and dashboards for early-stage teams, including an operations dashboard for a delivery startup running 500+ orders a day.",
  },
  {
    company: "Glyph",
    href: "https://glyph.software",
    role: "Founder & Developer",
    date: "Feb 2026 to Jun 2026",
    current: false,
    description:
      "Designed, built, and launched a brand identity generator, from the product experience to payments and launch.",
  },
  {
    company: "Metry AI",
    role: "Design engineer intern",
    date: "Aug 2025 to Jan 2026",
    current: false,
    remote: "remote for a Tokyo team",
    description:
      "Designed and built onboarding and product flows for a SaaS platform with 10k+ users, plus shared patterns for forms, tables, modals and empty states.",
  },
];

/* Shown on Home and About so a hiring team sees it without opening the résumé. */
export const availability = {
  roles: "design engineer, frontend and founding engineer roles",
  terms: "remote, full-time or contract",
};

export const stack = [
  { title: "Build", tools: [["TypeScript", "typescript"], ["React", "react"], ["Next.js", "nextjs"], ["Tailwind CSS", "tailwind"], ["Motion", "motion"]] },
  { title: "Design", tools: [["Figma", "figma"], ["Paper", "paper"], ["Paper Shaders", "paper"]] },
  { title: "Ship", tools: [["Supabase", "supabase"], ["Polar", "polar.png"], ["Vercel", "vercel"]] },
  { title: "AI", tools: [["Claude Code", "claude"], ["Codex", "codex"]] },
];
