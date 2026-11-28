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
  email: 'hello@example.com', // TODO: replace with the email you want public
  resumeUrl: '', // e.g. '/resume.pdf' (put the file in /public)
  github: 'https://github.com/aforamitdev',
  linkedin: 'https://www.linkedin.com/in/aforamit/',
  x: 'https://x.com/aforamitrai',
  website: 'https://amitrai.fyi', // where this portfolio is meant to live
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
  title: string;
  description: string;
  year: string;
  /** Optional screenshot in /public, e.g. '/projects/one.png'. Without one, a gradient card is shown. */
  image?: string;
  /** Gradient colours for the placeholder card. */
  colors?: [string, string];
  link?: string;
};

// Real screenshots where a public site exists; illustrations otherwise.
export const projects: Project[] = [
  {
    title: 'KatanaPIM',
    description: 'Moved a PIM with millions of product records to React, cut builds 65%, added LLM workflows.',
    year: '2023 – Now',
    image: '/projects/katanapim.png',
    colors: ['#f97316', '#db2777'],
    link: 'https://katanapim.com',
  },
  {
    title: 'Rai Computer MCP',
    description: 'MCP server that lets Claude manage the catalog, listings, quotes and social posts.',
    year: 'Recent',
    image: '/projects/rai-mcp.svg',
    colors: ['#10b981', '#0b2620'],
  },
  {
    title: 'IoT rental network',
    description: 'Real-time station tracking PWA with Google Maps, QR check-in and Socket.io.',
    year: '2020 – 2023',
    image: '/projects/rental-network.svg',
    colors: ['#6366f1', '#06b6d4'],
  },
  {
    title: 'Workstation cost estimator',
    description: 'Four questions in, a price range for every part out — with the reasoning shown.',
    year: 'Recent',
    image: '/projects/raicomputer-estimate.png',
    colors: ['#1f7a64', '#84cc16'],
    link: 'https://raicomputer.com/estimate',
  },
  {
    title: 'Valores NFT marketplace',
    description: 'A marketplace where independent artists collaborate on and mint NFT art.',
    year: '2022',
    image: '/projects/valores.svg',
    colors: ['#a855f7', '#f43f5e'],
  },
  {
    title: 'Rai Computer',
    description: 'IT services platform for Mumbai: hardware marketplace, service areas, quotations and AMC.',
    year: 'Recent',
    image: '/projects/raicomputer.png',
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
