export interface Project {
  id: string;
  title: string;
  subtitle: string;
  categories: ('Full-Stack' | 'Backend & APIs' | 'Real-Time & Cloud')[];
  summary: string;
  highlights: string[];
  stack: string[];
  githubLabel: string;
  demoLabel: string;
  previewType: 'codebattle' | 'helden' | 'ums';
}

export interface ExperienceItem {
  company: string;
  role: string;
  subtitle: string;
  location: string;
  period: string;
  highlights: {
    label: string;
    detail: string;
  }[];
}

export interface TechCategory {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export const PROFILE = {
  name: 'Hemdan M K',
  role: 'Software Developer',
  headlineStack: 'Node.js · TypeScript · React · AWS',
  location: 'Bengaluru, India',
  phone: '+91 7306159667',
  email: 'hemdanmkonline@gmail.com',
  githubPlaceholder: '[GitHub]',
  linkedinPlaceholder: '[LinkedIn]',
  valueProposition:
    'I build resilient TypeScript backends, responsive React interfaces, and automated multi-region AWS workflows—shipping high-confidence code from API migration to production observability.',
  summary:
    'Software developer with hands-on experience in Node.js, TypeScript, Express.js, React.js, and PostgreSQL on a multi-region AWS platform. I contributed to a Ruby on Rails-to-Node.js API migration, delivered localized React UI features, built Playwright E2E regression suites, and developed an MCP-based AI-assisted monitoring workflow for AWS CloudWatch and HTTP 5xx root-cause analysis.',
};

export const BENTO_HIGHLIGHTS = [
  {
    id: 'platform',
    title: 'Multi-Region Backend & API Migration',
    description:
      'I build and harden TypeScript/Express REST APIs, closing RBAC gaps and triaging 130+ Rails-vs-Node.js parity findings across 26 controllers.',
    badge: '130+ parity findings',
    span: 'md:col-span-2',
  },
  {
    id: 'testing',
    title: '98%+ E2E Pass Rate',
    description:
      'Authored TypeScript Playwright API and UI regression suites integrated with GitHub Actions and AWS CodeBuild across Commercial, Gov, SLED, and DOD environments.',
    badge: '9 AWS regions',
    span: 'md:col-span-1',
  },
  {
    id: 'ai-monitoring',
    title: 'MCP-Based AI Monitoring',
    description:
      'Built an MCP workflow combining hourly Lambda HTTP 5xx checks, CloudWatch dashboards, and AI-assisted log analysis to speed up incident root-cause debugging.',
    badge: 'CloudWatch + Lambda',
    span: 'md:col-span-1',
  },
  {
    id: 'security-db',
    title: 'Security & Database Integrity',
    description:
      'Remediated 100+ Snyk vulnerabilities across Node.js, Ruby, and Python repos, resolved an S3 IAM ARN disclosure, upgraded Docker images (Node 24.x / AL2023), and fixed cascading delete FK failures in PostgreSQL.',
    badge: '100+ CVEs resolved',
    span: 'md:col-span-2',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'Backend & APIs',
  'Real-Time & Cloud',
] as const;

export const PROJECTS: Project[] = [
  {
    id: 'codebattle',
    title: 'CodeBattle',
    subtitle: 'Real-Time Multiplayer Coding Platform',
    categories: ['Full-Stack', 'Real-Time & Cloud'],
    summary:
      'Built a real-time competitive coding platform where developers matchmake, chat, collaborate, and execute code inside isolated Docker sandboxes.',
    highlights: [
      'Real-time matchmaking, live chat, and collaborative code editing via Socket.IO & WebRTC.',
      'Isolated Docker-sandboxed code execution with Redis-backed state and JWT authentication.',
      'Deployed on AWS behind Nginx reverse proxy for production routing.',
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'React',
      'Socket.IO',
      'WebRTC',
      'Redis',
      'MongoDB',
      'Docker',
      'AWS',
      'Nginx',
    ],
    githubLabel: '[CodeBattle GitHub]',
    demoLabel: '[Live Demo]',
    previewType: 'codebattle',
  },
  {
    id: 'helden',
    title: 'HELDEN',
    subtitle: 'E-commerce Platform',
    categories: ['Full-Stack', 'Backend & APIs'],
    summary:
      'Engineered complete customer and admin e-commerce workflows with multi-provider authentication, wallet/referral mechanics, and integrated payments.',
    highlights: [
      'Customer & admin flows covering catalog, cart, orders, coupons, wallet, referrals, and sales analytics.',
      'Secured with Google OAuth, OTP verification, and Passport/JWT authentication.',
      'Integrated Razorpay and cash-on-delivery payments, managed in production with PM2.',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'EJS',
      'Razorpay',
      'Passport/JWT',
      'PM2',
    ],
    githubLabel: '[HELDEN GitHub]',
    demoLabel: '[Live Demo]',
    previewType: 'helden',
  },
  {
    id: 'user-management',
    title: 'User Management System',
    subtitle: 'Layered TypeScript REST API & Redux Client',
    categories: ['Full-Stack', 'Backend & APIs'],
    summary:
      'Architected a cleanly layered TypeScript REST API and paired React client for secure user lifecycle management and media uploads.',
    highlights: [
      'Structured backend across controllers, services, middleware, and Sequelize models on PostgreSQL.',
      'Implemented bcrypt password hashing, JWT authentication, and Cloudinary media uploads.',
      'Built a React client with Redux Toolkit state management and protected route guards.',
    ],
    stack: [
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'React',
      'Redux Toolkit',
    ],
    githubLabel: '[User Management GitHub]',
    demoLabel: '[Live Demo]',
    previewType: 'ums',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Diligent Corporation',
    role: 'Software Development Engineer',
    subtitle: 'Diligent One platform (Robotics, ACL AI Studio)',
    location: 'Bengaluru, India',
    period: 'Nov 2025 – Nov 2026',
    highlights: [
      {
        label: 'API Migration & Backend',
        detail:
          'Contributed to migrating backend APIs from Ruby on Rails to Node.js/TypeScript. Triaged 130+ parity findings, audited 26 controllers for event-ordering issues, and closed RBAC and control-flow validation gaps in TypeScript/Express REST APIs.',
      },
      {
        label: 'Frontend & Localization',
        detail:
          'Implemented new React UI features and resolved defects around folder-limit warnings, schedule-time validation, stale UI state after deletion, permission-gated actions, and localized messaging across 10 locales.',
      },
      {
        label: 'Database Optimization',
        detail:
          'Fixed foreign-key failures in cascading deletes across jobs, tasks, robots, and result-data tables using Sequelize and PostgreSQL, and optimized legacy queries to improve database performance.',
      },
      {
        label: 'Test Automation',
        detail:
          'Built API and UI E2E regression suites in TypeScript with Playwright, integrated into GitHub Actions and AWS CodeBuild across Commercial, Gov, SLED, and DOD environments—achieving a 98%+ pass rate across 9 deployment regions.',
      },
      {
        label: 'AI-Assisted Monitoring & Security',
        detail:
          'Developed an MCP-based monitoring workflow across 9 AWS regions combining hourly Lambda HTTP 5xx checks, CloudWatch dashboards, and AI-assisted log analysis. Remediated 100+ Snyk vulnerabilities, fixed an S3 IAM ARN disclosure, and upgraded Docker images to Node.js 24.x and Amazon Linux 2023 for Wiz findings.',
      },
    ],
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'SQL', 'Java (Basic)', 'Python (Basic)'],
  },
  {
    title: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'REST API design',
      'Microservices architecture',
      'JWT / OIDC',
      'Google OAuth',
      'Passport.js',
      'Role-based authorization',
      'API migration',
    ],
  },
  {
    title: 'Frontend',
    items: [
      'React.js',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'EJS',
      'Responsive design',
      'Localization (i18n)',
      'Figma',
    ],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'Sequelize ORM', 'MongoDB', 'DynamoDB', 'Redis'],
  },
  {
    title: 'Cloud & Infrastructure',
    items: [
      'AWS Lambda',
      'API Gateway',
      'EventBridge',
      'SQS / SNS',
      'S3',
      'ECS / Fargate',
      'CloudWatch',
      'AWS CDK',
      'Docker',
      'Nginx',
      'PM2',
    ],
  },
  {
    title: 'Testing & Quality',
    items: [
      'Playwright',
      'Jest',
      'Postman',
      'API regression testing',
      'End-to-end testing',
      'Integration testing',
      'API parity testing',
    ],
  },
  {
    title: 'AI & Agentic Development',
    items: [
      'AI PDLC',
      'LLM prompting',
      'MCP (Model Context Protocol)',
      'AI-assisted log analysis',
      'Agentic workflows',
      'GitHub Copilot',
      'Claude Code',
      'OpenAI Codex',
      'Cursor',
    ],
  },
  {
    title: 'Tools & Integrations',
    items: [
      'CI/CD',
      'GitHub Actions',
      'AWS CodeBuild',
      'Socket.IO',
      'WebRTC',
      'Razorpay',
      'Cloudinary',
      'Git',
      'Snyk',
      'Wiz',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Full Stack Developer, Industry Training Program',
    institution: 'Brototype',
    location: 'Kozhikode, Kerala, India',
    period: 'Aug 2024 – Oct 2025',
    note: 'Full-stack training (Node.js, React, TypeScript, MongoDB); cut API response time by 30% via query optimization and caching.',
  },
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Rajagiri School of Engineering and Technology',
    location: 'Kochi, India',
    period: '2020 – 2024',
  },
];
