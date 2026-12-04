// Everything the page says lives here, so it is easy to edit.

// the live address; set NEXT_PUBLIC_SITE_URL to build for another one
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://easin.scaleupweb.xyz").replace(/\/$/, "");

export const me = {
  name: "Easin Arafat",
  // the same one line everywhere: this site, GitHub bio, LinkedIn headline
  headline: "Full-stack software engineer in Dhaka, Bangladesh",
  summary:
    "Full-stack software engineer in Dhaka, Bangladesh. Sole developer at Next Leaders and founder of ScaleUp Web. I build SaaS products, online stores, Chrome extensions and Android apps with TypeScript, React, Next.js, Node.js and MongoDB, and I run the servers they live on.",
  fullName: "MD Easin Arafat",
  role: "Developer and founder",
  city: "Dhaka, Bangladesh",
  email: "mdeasinarafat016456@gmail.com",
  github: "https://github.com/easinarafatbd",
  linkedin: "https://linkedin.com/in/easinarafatbd",
  // your Facebook profile or page link; while empty, the QR on the profile card opens LinkedIn instead
  facebook: "",
  cv: "/cv/Easin-Arafat-CV.pdf",
  photo: "/images/team/easin-arafat.webp",
};

export type Project = {
  name: string;
  kind: string;
  line: string;
  points?: string[];
  image: string;
  full?: { src: string; h: number }; // the whole home page, 1440px wide, scrolled on hover
  url?: string; // left out when the site is offline
  note?: string;
  stack: string[];
};

export const featured: Project = {
  name: "Amar Organic Shop",
  kind: "E-commerce store",
  line: "A custom store for honey, dates, ghee and organic food, built from scratch on the MERN stack.",
  points: [
    "Stops fake orders: flags and blocks repeat orders from the same IP before they reach packing.",
    "Admin panel for products, stock, orders and order status.",
    "Coupons, customer accounts, order history and order tracking.",
  ],
  image: "/images/work/amar-organic.webp",
  full: { src: "/images/work/amar-organic-full.webp", h: 4800 },
  url: "https://amarorganicshop.com/",
  note: "Admin panel demo on request",
  stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
};

export const products: Project[] = [
  {
    name: "FB Lead Finder",
    kind: "SaaS at Next Leaders · paying users",
    line: "Business lead discovery from the public Meta Ad Library: type a keyword, see every business advertising for it.",
    points: ["About 200,000 pages and 1,000,000 ads processed, for paying users", "Billing and credits, CRM, Google Sheets sync", "Web, Chrome extension, Android app and an MCP server"],
    image: "/images/work/specter.webp",
    full: { src: "/images/work/specter-full.webp", h: 3100 },
    url: "https://specter.monster/",
    stack: ["Node.js", "MongoDB", "Puppeteer", "React", "Docker"],
  },
  {
    name: "BD Live Ad Map",
    kind: "Web + Android at Next Leaders",
    line: "A live map of every business advertising on Facebook in Bangladesh, by district, area and category.",
    points: ["All 64 districts, with SEO pages", "Offline geocoder for English and Bangla addresses", "Feeds users and credits into FB Lead Finder"],
    image: "/images/work/ad-map.webp",
    full: { src: "/images/work/ad-map-full.webp", h: 4800 },
    url: "https://map.specter.monster/",
    stack: ["React", "MapLibre GL", "Node.js", "Python", "React Native"],
  },
];

export const more: Project[] = [
  {
    name: "NECOB",
    kind: "Community platform",
    line: "Home of eFootball in Bangladesh: players, clubs, tournaments, rankings and a transfer market.",
    image: "/images/work/necob.webp",
    stack: [],
  },
  {
    name: "Postman",
    kind: "SaaS",
    line: "SMS campaigns with a unique short link for every recipient, so you see exactly who clicked.",
    image: "/images/work/postman.webp",
    url: "https://www.postman.asia/",
    stack: [],
  },
  {
    name: "HavItAll",
    kind: "E-commerce store",
    line: "An online store, designed and built end to end.",
    image: "/images/work/havitall.webp",
    stack: [],
  },
  {
    name: "The Reform Times",
    kind: "News portal",
    line: "A news site in Bangla and English.",
    image: "/images/work/reform-times.webp",
    stack: [],
  },
];

export const jobs = [
  {
    org: "Next Leaders",
    role: "Software developer, sole developer",
    when: "Sep 2026 – now",
    note: "In Omar Sharif Ibn Hai's team. I own all company software, and I built and run its production server on a mini PC.",
  },
  {
    org: "ScaleUp Web",
    role: "Founder and full-stack developer",
    when: "Jan 2025 – now",
    note: "My studio. E-commerce stores, news sites and SaaS for clients, from first call to launch and upkeep.",
  },
  {
    org: "e-Learning & Earning Ltd.",
    role: "Assistant instructor",
    when: "Nov 2025 – Jan 2026",
    note: "Taught 75 learners digital marketing in a Government of Bangladesh skills programme.",
  },
  {
    org: "Programming Hero",
    role: "Complete Web Development",
    when: "2023 – 2024",
    note: "Where I started writing code. Now on Next Level Web Development and a BSc in CSE.",
  },
];


export const teaching = {
  students: 75,
  labs: 3,
  topics: ["SEO", "Facebook Ads", "Google Ads", "Graphic design", "Building a website"],
};

export const education = [
  { what: "BSc in Computer Science & Engineering", where: "University of Scholars, Dhaka", when: "2025 – now" },
  { what: "Alim, Science · GPA 4.88 / 5", where: "Jhalakathi N.S. Kamil Madrasa", when: "2024" },
  { what: "Dakhil, Science · GPA 5.00 / 5", where: "Jhalakathi N.S. Kamil Madrasa", when: "2022" },
  { what: "Freelancing training, 600 hours", where: "Government of Bangladesh programme", when: "2025" },
  { what: "Complete Web Development", where: "Programming Hero, batch 8", when: "2023" },
];
