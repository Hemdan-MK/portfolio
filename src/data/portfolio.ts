export interface WhatIDoItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ExperienceRow {
  type: 'experience' | 'education';
  role: string;
  company: string;
  platform: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  stack: string;
  result: string;
  mediaType: 'video' | 'long-image' | 'image' | 'carousel';
  mediaSrc: string;
  gallery?: string[];
  alt: string;
  href: string;
  liveUrl?: string;
}

export const BRAND = {
  name: 'HEMDAN M K',
  firstLine: 'HEMDAN',
  secondLine: 'M K',
  heroLabel: 'SOFTWARE DEVELOPER · BENGALURU',
  heroStatement:
    'I build backend systems, React interfaces and the monitoring that keeps them honest.',
  email: 'hemdanmkonline@gmail.com',
  linkedinLabel: 'LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/hemdan-m-k/',
  linkedinProjectsUrl: 'https://www.linkedin.com/in/hemdan-m-k/details/projects/',
  githubLabel: 'GitHub',
  githubUrl: 'https://github.com/Hemdan-MK',
  copyright: '© 2026',
};

export const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
];

export const STACK_MARQUEE = [
  'TypeScript',
  'Node.js',
  'Express',
  'React',
  'PostgreSQL',
  'pgvector',
  'RAG',
  'AWS Lambda',
  'Playwright',
  'Docker',
  'Redis',
  'BullMQ',
  'Socket.IO',
  'Sequelize',
  'Snyk',
];

export const WHAT_I_DO: WhatIDoItem[] = [
  {
    index: '01',
    title: 'Backend',
    description:
      'REST APIs, authorisation and data integrity in TypeScript and Express. I have worked on a Rails-to-Node.js migration and closed the parity gaps along the way.',
    tags: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
  },
  {
    index: '02',
    title: 'Frontend',
    description:
      'React and Redux features with permission-gated actions, localisation across ten locales and UI state that stays in sync.',
    tags: ['React', 'Redux Toolkit', 'Tailwind CSS', 'i18n'],
  },
  {
    index: '03',
    title: 'Cloud & AI Tooling',
    description:
      'Multi-region AWS monitoring, CI pipelines, permission-aware RAG, and an MCP-based workflow that turns CloudWatch logs into faster root-cause analysis.',
    tags: ['AWS Lambda', 'CloudWatch', 'Playwright', 'MCP', 'RAG'],
  },
];

export const EXPERIENCE_ROWS: ExperienceRow[] = [
  {
    type: 'experience',
    role: 'Software Development Engineer',
    company: 'Diligent Corporation',
    platform: 'Diligent One platform (Robotics, ACL AI Studio) · Bengaluru, India',
    period: 'Nov 2025 – Nov 2026',
    summary:
      'Backend, frontend, database optimization, Playwright automation, and MCP-based AWS monitoring across nine deployment regions.',
    highlights: [
      'API Migration & Backend: Triaged 130+ Rails-vs-Node.js parity findings, audited 26 controllers, and closed RBAC & validation gaps in TypeScript/Express APIs.',
      'Frontend & i18n: Delivered React UI features and fixed permission-gated actions, stale state, schedule validation, and messaging across 10 locales.',
      'Test Automation & DB: Built Playwright TypeScript E2E suites in GitHub Actions & AWS CodeBuild (98%+ pass rate, 9 regions); fixed Sequelize/PostgreSQL FK deletes.',
      'AI Monitoring & Security: Built MCP CloudWatch & Lambda 5xx monitoring across 9 AWS regions; fixed 100+ Snyk CVEs, S3 ARN leak, and Node 24.x Docker images.',
    ],
    stack: 'TypeScript · Node.js · Express · React · PostgreSQL · Playwright · AWS · MCP',
  },
  {
    type: 'education',
    role: 'Full Stack Developer, Industry Training Program',
    company: 'Brototype',
    platform: 'Kozhikode, Kerala, India',
    period: 'Aug 2024 – Oct 2025',
    summary:
      'Intensive full-stack engineering program focused on Node.js, TypeScript, React, Express.js, PostgreSQL, and MongoDB.',
    highlights: [
      'Cut API response time by 30% through database query optimization and caching strategies.',
      'Built CodeBattle — a real-time multiplayer coding arena with Socket.IO, WebRTC, Redis, and Docker-sandboxed execution on AWS.',
      'Built HELDEN — an e-commerce platform with Google OAuth, OTP verification, Razorpay, wallet/referrals, and sales analytics.',
    ],
    stack: 'Node.js · TypeScript · React · Express · PostgreSQL · MongoDB · Redis · Docker',
  },
  {
    type: 'education',
    role: 'B.Tech, Computer Science and Engineering',
    company: 'Rajagiri School of Engineering and Technology',
    platform: 'Kochi, Kerala, India',
    period: '2020 – 2024',
    summary:
      'Four-year undergraduate engineering degree in Computer Science, building core foundations in software systems and algorithms.',
    highlights: [
      'Studied data structures, algorithms, operating systems, computer networks, and relational database management systems.',
      'Applied software engineering principles and object-oriented design across academic and personal web development projects.',
    ],
    stack: 'Computer Science · Algorithms · Operating Systems · DBMS · Networks',
  },
];

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: 'orbitdesk',
    title: 'OrbitDesk',
    stack: 'TypeScript · React 19 · Express · GraphQL · PostgreSQL · pgvector · RAG · BullMQ · Redis · Stripe',
    result:
      'AI Business Workflow Intelligence Platform connecting Jira, Slack, Google Drive, and GitHub with permission-aware pgvector RAG, citation-backed AI synthesis, and durable BullMQ workflows gated by a human Approval Center.',
    mediaType: 'carousel',
    mediaSrc: '/images/orbitdesk/08-dashboard-graphite-dark.png',
    gallery: [
      '/images/orbitdesk/08-dashboard-graphite-dark.png',
      '/images/orbitdesk/00-login-liquid-glass.png',
      '/images/orbitdesk/02-ai-assistant-studio.png',
      '/images/orbitdesk/03-workflows-and-reports.png',
      '/images/orbitdesk/04-jira-sync-history.png',
      '/images/orbitdesk/05-approval-center.png',
      '/images/orbitdesk/06-knowledge-graphql.png',
      '/images/orbitdesk/07-billing-embedded-checkout.png',
      '/images/orbitdesk/01-dashboard-liquid-glass.png',
    ],
    alt: 'OrbitDesk AI Business Workflow Intelligence Platform showcase',
    href: 'https://github.com/Hemdan-MK/OrbitDesk',
    liveUrl: 'https://orbit-desk-taupe.vercel.app',
  },
  {
    id: 'codebattle',
    title: 'CodeBattle',
    stack: 'Node.js · TypeScript · React · Socket.IO · WebRTC · Redis · Docker · AWS · Nginx',
    result:
      'Real-time multiplayer coding platform with matchmaking, live collaboration and Docker-sandboxed execution, deployed on AWS behind Nginx.',
    mediaType: 'long-image',
    mediaSrc: '/images/codebattle.jpg',
    alt: 'CodeBattle real-time multiplayer coding platform preview',
    href: 'https://github.com/Hemdan-MK/Code_Battle',
  },
  {
    id: 'helden',
    title: 'HELDEN',
    stack: 'Node.js · Express.js · MongoDB · EJS · Razorpay · Passport/JWT · PM2',
    result:
      'E-commerce platform with catalogue, cart, coupons, referrals, Razorpay and cash-on-delivery payments.',
    mediaType: 'video',
    mediaSrc: '/media/helden.mp4',
    alt: 'HELDEN e-commerce platform video walkthrough',
    href: 'https://github.com/Hemdan-MK/HELDEN',
  },
  {
    id: 'ums',
    title: 'User Management System',
    stack: 'TypeScript · Express.js · PostgreSQL · Sequelize · React · Redux Toolkit',
    result:
      'TypeScript REST API with JWT auth, Cloudinary uploads and a React client with protected routes.',
    mediaType: 'image',
    mediaSrc: '/images/ums.jpg',
    alt: 'User Management System dashboard preview',
    href: 'https://github.com/Hemdan-MK/usermanagement',
  },
];

export const BIO = {
  heading: 'About Hemdan.',
  paragraphs: [
    "I'm a software developer from Kerala, now working in Bengaluru. My day job is backend APIs, React interfaces and test automation on a multi-region AWS platform.",
    'I care most about the boring parts that keep systems honest: authorisation checks, validation, regression suites and the alerts that tell you something broke before a customer does. I use AI tools daily for log analysis and debugging, and I review their output like any other code.',
    'I speak English, Malayalam and Hindi, and I still read the logs myself.',
  ],
  resumeLabel: 'Download resume (PDF)',
  resumeHref: '/Hemdan_MK_Resume.pdf',
};

export const BOOKING = {
  heading: "Let's build something.",
  body1:
    'Tell me the role or project, the stack, the team size and the timeline. A rough sketch of the problem is more useful than a polished brief.',
  body2:
    'Open to full-time engineering roles and selected freelance backend or full-stack work.',
  ctaEmail: 'hemdanmkonline@gmail.com',
  gmailSubject: 'Opportunity / Project Inquiry — Hemdan M K',
  gmailBody:
    'Hi Hemdan,\n\nI came across your portfolio and would like to connect.\n\nRole / Project:\nTech Stack:\nTeam Size & Timeline:\n\nBest regards,',
};
