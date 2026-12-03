// Edit this file to update everything on your portfolio.
// Content below was pulled from linkedin.com/in/aforamit.

export const site = {
  name: 'AmitKumar Rai',
  handle: 'amit', // shown in handwriting as the logo
  role: 'Full Stack Engineer',
  heading: 'Full stack engineer, building with AI',
  intro:
    "Hey! I'm a full stack engineer with 5+ years of experience building\nscalable products — lately with LLMs and MCP servers in the loop.",
  location: 'Mumbai, India',
  openToWork: true, // shows the "Open to work" pill
  email: 'hello@amitrai.fyi',
  resumeUrl: '/resume.pdf', // file lives in /public
  github: 'https://github.com/aforamitdev',
  linkedin: 'https://www.linkedin.com/in/aforamit/',
  x: 'https://x.com/aforamitrai',
  website: 'https://amitrai.fyi', // where this portfolio is meant to live
  blog: 'https://blogs.amitrai.fyi/', // Hugo blog, source in /blog
  gaId: 'G-YV9HEJLRM6', // Google Analytics 4 measurement ID ('' to turn off)
  // Search & social previews
  seoTitle: 'AmitKumar Rai — Full Stack Engineer in Mumbai (React, Go, AI)',
  seoDescription:
    'Full stack engineer in Mumbai with 5+ years building scalable products in React, TypeScript, Node.js and Go — now shipping LLM workflows and MCP servers.',
  xHandle: '@aforamitrai',
};

export const skills = [
  'React',
  'TypeScript',
  'Node.js',
  'Go',
  '.NET Core',
  'PostgreSQL',
  'Docker',
  'AWS',
  'LLM integrations',
  'MCP servers',
];

export const about = [
  'I specialize in performant frontends with React and TypeScript, backend services in Node.js and Go, and scalable systems built on microservices, caching and cloud infrastructure.',
  'Most of my recent work is AI-integrated. At KatanaPIM I brought LLM-assisted workflows into a system handling millions of product records. For Rai Computer I built MCP servers that let Claude run the business day to day — catalog, marketplace listings, quotations, the cost estimator and social posts — through typed, checked tool calls.',
  'I enjoy hard engineering problems, optimizing systems for scale, and working closely with product teams to ship features that matter.',
];

export type Project = {
  /** Used in the URL when the detail view is open, e.g. amitrai.fyi/#katanapim */
  slug: string;
  title: string;
  /** One line shown on the card. */
  description: string;
  /** Longer write-up shown in the detail view, one string per paragraph. */
  details: string[];
  year: string;
  role?: string;
  stack?: string[];
  /** Cover image in src/assets, e.g. '/projects/one.png'. Without one, a gradient card is shown.
   *  .png covers are treated as screenshots (cropped from the top); photos (.jpg/.webp) are centred. */
  image?: string;
  /** More images shown under the cover in the detail view, in order. */
  gallery?: { src: string; caption?: string }[];
  /** Gradient colours for the placeholder card. */
  colors?: [string, string];
  link?: string;
};

// Real screenshots where a public site exists; illustrations otherwise.
export const projects: Project[] = [
  {
    slug: 'webthreads',
    title: 'WebThreads',
    description: 'The workspace your AI keeps up to date: notes, tasks, dashboards and a link box, over MCP.',
    details: [
      'WebThreads is my own product: a workspace for notes, tasks, dashboards and saved links that your AI keeps up to date. Notes and tasks live in spaces with nested folders, and every space and folder doubles as a task board with its own status columns. Notes are Markdown with images, galleries, slide decks and diagrams; tasks have subtasks and link back to notes.',
      'It ships an MCP server, so Claude and ChatGPT can read and change the workspace directly: list tasks, search notes, save a link for later or build a dashboard. Results come back as interactive widgets right in the chat, and every change shows up live in the browser. Dashboards are grids of widgets that can pull live data from any JSON endpoint.',
    ],
    year: '2026',
    role: 'Founder · Builder',
    stack: ['Model Context Protocol', 'MCP Apps', 'Claude', 'ChatGPT'],
    image: '/projects/webthreads-notes.png',
    gallery: [
      { src: '/projects/webthreads-claude.png', caption: 'Asking Claude for my tasks and notes: WebThreads answers with live widgets in the chat.' },
      { src: '/projects/webthreads-linkbox.png', caption: 'The link box: links saved to read later, in groups, with revisit dates.' },
    ],
    colors: ['#16a34a', '#0b2620'],
    link: 'https://webthreads.app',
  },
  {
    slug: 'katanapim',
    title: 'KatanaPIM',
    description: 'Moved a PIM with millions of product records to React, cut builds 65%, added LLM workflows.',
    details: [
      'KatanaPIM is a product information management platform. Brands, wholesalers and retailers use it to collect, enrich and publish product data to every sales channel, and it handles millions of product records for 60+ clients.',
      'I moved the frontend from .NET MVC to React and TypeScript, replaced Webpack with Rspack to cut build times by 65%, containerized the .NET Core services with Docker for Linux deployment, and introduced AI-assisted workflows using LLM integrations. I also built data import and export workflows across e-commerce platforms and led Scrum planning for the team.',
    ],
    year: '2023 – Now',
    role: 'Software Engineer',
    stack: ['React', 'TypeScript', 'Jotai', 'React Query', '.NET Core', 'Docker', 'MS SQL', 'GitLab CI'],
    image: '/projects/katanapim.png',
    gallery: [
      { src: '/projects/katanapim-features.png', caption: 'Feature overview: collect, enrich and publish product data.' },
      { src: '/projects/katanapim-integrations.png', caption: 'Integrations with e-commerce platforms, marketplaces and ERPs.' },
      { src: '/projects/katanapim-wholesalers.png', caption: 'Built for brands, wholesalers and retailers.' },
      { src: '/projects/katanapim-agentic-commerce.png', caption: 'Product data ready for AI-driven, agentic commerce.' },
      { src: '/projects/katanapim-customer-stories.png', caption: 'Customer stories from teams running on KatanaPIM.' },
    ],
    colors: ['#f97316', '#db2777'],
    link: 'https://katanapim.com',
  },
  {
    slug: 'rai-computer-mcp',
    title: 'Rai Computer MCP',
    description: 'MCP server that lets Claude manage the catalog, listings, quotes and social posts.',
    details: [
      'An MCP server that gives Claude the same admin tools a staff member uses to run Rai Computer: the product catalog and specs, marketplace listings and prices, landing pages, the workstation cost estimator, customer quotations, and posts to Instagram, Facebook and LinkedIn.',
      'Every tool is typed and checks its input, and changes land as drafts that are published only when asked. That makes jobs like adding a new build, listing it in the marketplace and announcing it something you can do in one conversation.',
    ],
    year: 'Recent',
    role: 'Builder',
    stack: ['Model Context Protocol', 'Claude', 'LLM tool use'],
    image: '/projects/rai-mcp.svg',
    colors: ['#10b981', '#0b2620'],
  },
  {
    slug: 'iot-rental-network',
    title: 'IoT rental network',
    description: 'Real-time station tracking PWA with Google Maps, QR check-in and Socket.io.',
    details: [
      'At POWER KICK I built the web apps behind a network of rental stations: an installable Vue PWA with multiple payment gateways, plus tools for tracking delivery agents and power-station cycles with location-based QR verification.',
      'A React PWA on Google Maps shows every station with custom icons, dynamic search and live status over Socket.io. I set up GitLab CI/CD for automated deploys and sped up delivery with AWS CloudFront.',
    ],
    year: '2020 – 2023',
    role: 'Web Developer',
    stack: ['Vue', 'React', 'PWA', 'Socket.io', 'Google Maps', 'GitLab CI/CD', 'AWS CloudFront'],
    image: '/projects/powerkick-powerbank.webp',
    gallery: [
      { src: '/projects/powerkick-station.webp', caption: 'A POWER KICK rental station with its power banks.' },
      { src: '/projects/rental-network.svg', caption: 'The station finder: live status, distance and QR check-in.' },
    ],
    colors: ['#6366f1', '#06b6d4'],
  },
  {
    slug: 'valores',
    title: 'Valores NFT marketplace',
    description: 'A marketplace where independent artists collaborate on and mint NFT art.',
    details: [
      'Valores is an NFT marketplace where independent artists collaborate on and create NFT art.',
      'I worked on the web app as a freelance developer, building it in TypeScript.',
    ],
    year: '2022',
    role: 'Web Developer · Freelance',
    stack: ['TypeScript'],
    image: '/projects/valores.svg',
    colors: ['#a855f7', '#f43f5e'],
  },
  {
    slug: 'rai-computer',
    title: 'Rai Computer',
    description: 'IT services platform for Mumbai: hardware marketplace, service areas, quotations and AMC.',
    details: [
      'Rai Computer provides doorstep IT support and annual maintenance contracts for offices, shops, clinics and schools across Mumbai and Navi Mumbai, plus repairs, upgrades and new machines for homes.',
      'The site brings it together: an online marketplace for four hardware lines (Edge, Core, Start and Legacy), service-area pages, the workstation cost estimator and online quotation requests.',
    ],
    year: 'Recent',
    role: 'Builder',
    image: '/projects/raicomputer.png',
    gallery: [
      { src: '/projects/raicomputer-admin-catalog.webp', caption: 'Admin: the product catalog, with publish status, HSN codes and missing-spec checks.' },
      { src: '/projects/raicomputer-admin-orders.webp', caption: 'Admin: orders from the marketplace, customer portal and staff, with payment status.' },
      { src: '/projects/raicomputer-admin-estimator.webp', caption: 'Admin: cost estimator price ranges per part and level, edited as a draft before going live.' },
      { src: '/projects/raicomputer-marketplace.png', caption: 'The hardware marketplace, with every spec explained.' },
      { src: '/projects/raicomputer-solutions.png', caption: 'Solutions for schools, businesses, healthcare and hospitality.' },
      { src: '/projects/raicomputer-estimate.png', caption: 'The workstation cost estimator.' },
    ],
    colors: ['#1f7a64', '#0b2620'],
    link: 'https://raicomputer.com',
  },
];

export type Job = {
  company: string;
  title: string;
  period: string;
  /** Optional logo in /public, e.g. '/logos/acme.png'. Falls back to the first letter. */
  logo?: string;
  summary: string[];
};

export const experience: Job[] = [
  {
    company: 'KatanaPIM',
    title: 'Software Engineer',
    period: 'Feb 2023 – Present',
    logo: '/logos/katanapim.png',
    summary: [
      'Rebuilt the frontend from .NET MVC to React, replaced Webpack with Rspack to cut build times by 65%, and containerized .NET Core apps with Docker for Linux deployment.',
      'Introduced AI-assisted workflows using LLM integrations in a system handling millions of product records.',
      'Led Scrum planning, wrote epics and ran knowledge transfers. Managed product information for 60+ clients and built import/export workflows across e-commerce platforms.',
      'React, TypeScript, Jotai, React Query, .NET Core, Docker, MS SQL, GitLab CI.',
    ],
  },
  {
    company: 'Valores',
    title: 'Web Developer · Freelance',
    period: 'Mar 2022 – Feb 2023',
    summary: ['Built the web app for an NFT marketplace where independent artists collaborate and create NFT art.'],
  },
  {
    company: 'POWER KICK',
    title: 'Web Developer',
    period: 'Feb 2020 – Feb 2023',
    logo: '/logos/powerkick.png',
    summary: [
      'Built an installable Vue PWA with multiple payment gateways, plus apps for tracking delivery agents and power-station cycles with location-based QR verification.',
      'Shipped a React PWA on Google Maps with live station status over Socket.io, automated deploys with GitLab CI/CD, and sped up delivery with AWS CloudFront.',
    ],
  },
  {
    company: 'WE3 Academy',
    title: 'Full-stack Developer · Intern',
    period: 'Aug 2020 – Apr 2022',
    summary: [],
  },
  {
    company: 'MarketXLS',
    title: 'Web Developer · Intern',
    period: 'Sep 2019 – Dec 2019',
    logo: '/logos/marketxls.png',
    summary: [],
  },
];

export const education = [
  {
    school: 'Xavier Institute of Engineering',
    degree: 'B.E., Information Technology',
    period: '2016 – 2020',
  },
  {
    school: 'Wilson College, Mumbai',
    degree: 'HSC, Computer Science',
    period: '2014 – 2016',
  },
];
