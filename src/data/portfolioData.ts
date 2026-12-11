export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  headline: string;
  summary: string;
  role: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  siteSnip?: string;
  adminSnip?: string;
}

const snip = (file: string) => `${import.meta.env.BASE_URL}snips/${file}?v=3`;

export const PROFILE = {
  name: 'Mohammad Abdul Rawoof',
  shortName: 'Abdul Rawoof',
  location: 'Andhra Pradesh, India',
  email: 'abdulrawoof9457@gmail.com',
  phone: '+91 8074070649',
  github: 'https://github.com/rauf-git',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sevenstar',
    title: 'Sevenstar Beach Resort',
    category: 'RESORT & D1 BACKEND',
    headline: 'Coastal resort platform powered by Cloudflare D1 SQLite',
    summary:
      'Engineered an animated resort storefront with room detail views, safety policy modals, and a dedicated backend connected to Cloudflare D1 migrations for live inventory and inquiry management.',
    role: 'Full-Stack Developer',
    tech: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'React Router', 'Cloudflare D1', 'Wrangler'],
    repoUrl: 'https://github.com/sevenstarchirala/sevenstar',
    siteSnip: snip('sevenstar-site.png'),
  },
  {
    id: 'fleu',
    title: 'Fleu CMS',
    category: 'NEXT.JS ADMIN SUITE',
    headline: 'Dual-shell editorial CMS with analytics, tables, and donation tracking',
    summary:
      'Designed and built two interchangeable Next.js admin dashboard architectures using shadcn/ui and Base UI — featuring KPI summary cards, donation bar charts, and membership request tables.',
    role: 'Frontend & UI Engineer',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Base UI', 'Sonner', 'Lucide'],
    siteSnip: snip('fleu-admin.png'),
    adminSnip: snip('fleu-admin2.png'),
  },
  {
    id: 'shiva',
    title: 'Shiva Irrigation Systems',
    category: 'E-COMMERCE & OWNER PORTAL',
    headline: 'Agricultural product catalog with edge-hosted owner admin',
    summary:
      'Developed a product catalog, shopping bag flow, and owner sign-in admin portal on Cloudflare Pages and D1, complete with unit test coverage via Vitest and TypeScript strict checks.',
    role: 'Full-Stack Developer',
    tech: ['React', 'TypeScript', 'Motion', 'React Router', 'Cloudflare D1', 'Vitest', 'Tailwind CSS'],
    liveUrl: 'https://shivairrigation.in',
    repoUrl: 'https://github.com/shivairrigations/shivairrigations',
    siteSnip: snip('shiva-site.png'),
    adminSnip: snip('shiva-admin.png'),
  },
  {
    id: 'inflix',
    title: 'Inflix Marketing',
    category: 'AGENCY & STANDALONE CMS',
    headline: 'Digital agency site with an isolated standalone admin dashboard',
    summary:
      'Created an SEO-routed marketing agency web app with animated hero typography and a standalone AdminDashboard view that cleanly unmounts public DOM to prevent scroll bleed.',
    role: 'Frontend Developer',
    tech: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Lucide React'],
    liveUrl: 'https://inflixmarketing.in',
    repoUrl: 'https://github.com/Inflixmarketing/inflix-website',
    siteSnip: snip('inflix-site.png'),
    adminSnip: snip('inflix-admin.png'),
  },
  {
    id: 'sadhana',
    title: 'Sadhana Green Society',
    category: 'NGO & CARBON PORTAL',
    headline: 'Multi-page agroforestry & carbon-credits portal with CMS Studio',
    summary:
      'Built a multi-route NGO web platform covering agroforestry, AWD, and carbon credit programs alongside a custom dark-themed CMS Studio admin login and management portal.',
    role: 'Web Developer',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page Architecture', 'Custom Admin Portal'],
    liveUrl: 'https://sadanagreensociety.com',
    siteSnip: snip('sadhana-site.png'),
    adminSnip: snip('sadhana-admin.png'),
  },
  {
    id: 'travel',
    title: 'TravelLogo',
    category: 'TRAVEL & MOTION UI',
    headline: 'Interactive travel showcase with Framer Motion transitions',
    summary:
      'Crafted a high-contrast destination discovery landing experience featuring cliffside villa hero imagery, destination cards, and smooth Framer Motion layout choreography.',
    role: 'Frontend Developer',
    tech: ['React', 'Vite', 'Framer Motion', 'Tailwind CSS', 'clsx'],
    siteSnip: snip('travel-site.png'),
  },
  {
    id: 'abroad',
    title: 'GlobalScholar',
    category: 'CONSULTANCY LANDING',
    headline: 'Overseas education consultancy deployed on Vercel',
    summary:
      'Delivered a fast, zero-dependency study-abroad web platform with country destination cards, responsive CSS grid layouts, and instant static edge delivery on Vercel.',
    role: 'Frontend Developer',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'Vercel'],
    liveUrl: 'https://globalscholar-study-abroad.vercel.app',
    siteSnip: snip('abroad-site.png'),
  },
  {
    id: 'genophyte',
    title: 'Genophyte',
    category: 'AUTOMATED PIPELINE',
    headline: 'Custom frontend & Python-automated WordPress/WooCommerce deploy',
    summary:
      'Engineered a custom frontend paired with Python deployment scripts (build_site.py, create_custom_theme.py) to automate theme generation, product creation, and WordPress publishing.',
    role: 'Web & Automation Engineer',
    tech: ['HTML/CSS/JS', 'Python Automation', 'WordPress', 'WooCommerce'],
    liveUrl: 'https://genophyteremedies.com',
  },
  {
    id: 'kavuri',
    title: 'Kavuri Grand',
    category: 'HOSPITALITY & ADMIN CMS',
    headline: 'Hotel booking showcase with a full multi-module admin portal',
    summary:
      'Built a responsive hospitality web app paired with an authenticated CMS covering Rooms, Amenities, Gallery, Content, Settings, and Security routes backed by Cloudflare Pages Functions and Zod validation.',
    role: 'Full-Stack Developer',
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'Zod', 'Tailwind CSS', 'Cloudflare Pages'],
    repoUrl: 'https://github.com/sevenstarchirala/kavuri',
    siteSnip: snip('kavuri-site.png'),
    adminSnip: snip('kavuri-admin.png'),
  },
];

export const TECH_GROUPS = [
  {
    title: 'FRONTEND & UI',
    items: [
      { name: 'React 19', note: 'SPA & component systems' },
      { name: 'Next.js', note: 'App Router & CMS shells' },
      { name: 'TypeScript', note: 'Strict end-to-end types' },
      { name: 'Tailwind CSS', note: 'Design tokens & layouts' },
      { name: 'Framer Motion / Motion', note: 'UI choreography' },
      { name: 'shadcn/ui & Base UI', note: 'Accessible primitives' },
      { name: 'React Router & Zod', note: 'Routing & schema validation' },
    ],
  },
  {
    title: 'BACKEND, EDGE & DATA',
    items: [
      { name: 'Cloudflare Pages & Workers', note: 'Edge serverless functions' },
      { name: 'Cloudflare D1 (SQLite)', note: 'Relational migrations & queries' },
      { name: 'Node.js', note: 'Scripts & API tooling' },
      { name: 'REST APIs', note: 'Auth & CRUD endpoints' },
      { name: 'Python', note: 'Build & CMS automation' },
      { name: 'WordPress / WooCommerce', note: 'Custom themes & stores' },
    ],
  },
  {
    title: 'TOOLING & DEPLOYMENT',
    items: [
      { name: 'Vite', note: 'Fast HMR & static bundling' },
      { name: 'Git & GitHub', note: 'Version control & workflows' },
      { name: 'GitHub Actions & Pages', note: 'CI/CD static hosting' },
      { name: 'Wrangler CLI', note: 'Local D1 & edge dev' },
      { name: 'Vitest', note: 'Unit & integration testing' },
      { name: 'Vercel', note: 'Preview & edge deploys' },
    ],
  },
];
