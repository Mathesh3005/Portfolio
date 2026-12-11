export interface SkillItem {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'database' | 'devops';
}

export interface ServiceItem {
  id: string;
  title: string;
  bullets: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  titleMain: string;
  titleAccent: string;
  subtitle: string;
  description: string;
  stack: string[];
  githubUrl: string;
  mockupType: 'campusflow' | 'flowforge' | 'cpms' | 'nirai';
}

export interface ShelfComponentItem {
  id: string;
  name: string;
  category: string;
  tag: string;
  summary: string;
  previewType: 'auth' | 'pipeline' | 'query' | 'container' | 'api' | 'grid';
}

export const PROFILE = {
  name: 'Mathesh S.',
  brandHeader: 'MATHESH S.',
  rolePrimary: 'Java Full Stack',
  roleAccent: 'Developer',
  education: 'B.E. Computer Science and Engineering (Cyber Security)',
  college: 'Sethu Institute of Technology',
  location: 'Tamil Nadu, India',
  github: 'https://github.com/Mathesh3005',
  linkedin: 'https://www.linkedin.com/in/mathesh-s-261222330',
};

export const SKILLS_ROWS: SkillItem[][] = [
  [
    { name: 'Java', category: 'language' },
    { name: 'Spring Boot', category: 'backend' },
    { name: 'Spring Framework', category: 'backend' },
    { name: 'Hibernate', category: 'backend' },
    { name: 'REST API Development', category: 'backend' },
    { name: 'React.js', category: 'frontend' },
  ],
  [
    { name: 'JavaScript', category: 'frontend' },
    { name: 'HTML', category: 'frontend' },
    { name: 'CSS', category: 'frontend' },
    { name: 'MySQL', category: 'database' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'Docker', category: 'devops' },
  ],
  [
    { name: 'C', category: 'language' },
    { name: 'C++', category: 'language' },
    { name: 'Data Structures and Algorithms', category: 'language' },
    { name: 'Git and GitHub', category: 'devops' },
    { name: 'Spring Boot', category: 'backend' },
    { name: 'PostgreSQL', category: 'database' },
  ],
  [
    { name: 'Java', category: 'language' },
    { name: 'Hibernate', category: 'backend' },
    { name: 'React.js', category: 'frontend' },
    { name: 'REST API Development', category: 'backend' },
    { name: 'Docker', category: 'devops' },
    { name: 'MySQL', category: 'database' },
  ],
];

export const SERVICES: ServiceItem[] = [
  {
    id: '01',
    title: 'JAVA FULL STACK DEVELOPMENT',
    bullets: [
      'End-to-end web applications with Java & React.js',
      'Clean layered architecture across controller, service & repository',
      'Spring Boot backend paired with responsive frontend interfaces',
      'Modular codebase structure built for maintainability',
      'Version-controlled workflows with Git and GitHub',
    ],
    description:
      'I build full-stack web applications from backend domain models to responsive React interfaces, connecting reliable server logic with clean user flows.',
  },
  {
    id: '02',
    title: 'SPRING BOOT & REST API ENGINEERING',
    bullets: [
      'RESTful API design with Spring Framework & Spring Boot',
      'ORM persistence & entity mapping using Hibernate',
      'Structured request validation & exception handling',
      'Role-based access control & security-conscious endpoints',
      'Clean JSON contracts for web and service consumers',
    ],
    description:
      'I design and implement structured REST APIs powered by Spring Boot and Hibernate, focusing on predictable data contracts and dependable backend behavior.',
  },
  {
    id: '03',
    title: 'FRONTEND & REACT.JS INTERFACES',
    bullets: [
      'Component-driven UI development with React.js',
      'Semantic HTML, modern CSS & interactive JavaScript',
      'Dashboard layouts, workflows & data-driven views',
      'Responsive layouts across desktop and mobile viewports',
      'Clean state management & API integration',
    ],
    description:
      'I craft structured, responsive frontend interfaces in React.js, HTML, CSS, and JavaScript that make complex workflows intuitive to navigate.',
  },
  {
    id: '04',
    title: 'DATABASE DESIGN & OPTIMIZATION',
    bullets: [
      'Relational schema design in MySQL and PostgreSQL',
      'Normalized tables, foreign keys & indexing strategies',
      'Hibernate / JPA entity relationships & query tuning',
      'Transactional consistency for multi-step operations',
      'Structured data modeling for enterprise & campus systems',
    ],
    description:
      'I model relational databases in MySQL and PostgreSQL with clear entity relationships, data integrity constraints, and efficient query patterns.',
  },
  {
    id: '05',
    title: 'DEVOPS & CONTAINERIZATION',
    bullets: [
      'Application containerization with Docker',
      'Reproducible local & production-ready environments',
      'Collaborative branching & pull-request workflows on GitHub',
      'Service separation across app, database & proxy layers',
      'Environment configuration & build automation',
    ],
    description:
      'I package full-stack services using Docker and manage collaborative source control through Git and GitHub for consistent deployment.',
  },
  {
    id: '06',
    title: 'ALGORITHMS & SECURITY-MINDED CODE',
    bullets: [
      'Strong foundation in C, C++, and Java',
      'Data Structures and Algorithms for problem solving',
      'Cyber Security academic focus from B.E. CSE',
      'Input sanitization & defensive coding practices',
      'Structured debugging & performance-conscious logic',
    ],
    description:
      'Grounded in Data Structures, Algorithms, and Cyber Security coursework, I write disciplined code that prioritizes correctness and resilience.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    titleMain: 'CAMPUS',
    titleAccent: 'flow',
    subtitle: 'Campus Placement Management Platform',
    description:
      'A centralized placement management platform designed to coordinate campus recruitment drives, student profiles, eligibility tracking, and company scheduling in one structured workflow.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
    githubUrl: 'https://github.com/Mathesh3005',
    mockupType: 'campusflow',
  },
  {
    id: '02',
    titleMain: 'FLOWFORGE',
    titleAccent: 'ai',
    subtitle: 'Enterprise Workflow Automation Platform',
    description:
      'An enterprise workflow automation platform built to orchestrate multi-step operational tasks, rule-based triggers, and intelligent process routing across teams.',
    stack: ['Java', 'Spring Framework', 'React.js', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/Mathesh3005',
    mockupType: 'flowforge',
  },
  {
    id: '03',
    titleMain: 'CPMS',
    titleAccent: 'system',
    subtitle: 'Company Project Management System',
    description:
      'A company project management system engineered for organizing project milestones, team assignments, task status tracking, and structured delivery oversight.',
    stack: ['Spring Boot', 'Hibernate', 'React.js', 'MySQL', 'REST APIs'],
    githubUrl: 'https://github.com/Mathesh3005',
    mockupType: 'cpms',
  },
  {
    id: '04',
    titleMain: 'NIRAI',
    titleAccent: 'response',
    subtitle: 'Emergency First Response Ecosystem',
    description:
      'An emergency first response ecosystem built to streamline incident reporting, rapid dispatch coordination, and real-time status visibility when response time matters.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React.js', 'Docker'],
    githubUrl: 'https://github.com/Mathesh3005',
    mockupType: 'nirai',
  },
];

export const SHELF_COMPONENTS: ShelfComponentItem[] = [
  {
    id: '01',
    name: 'AuthGuard',
    category: 'Spring Security',
    tag: 'JWT / RBAC',
    summary: 'Role-based request filter & token validation pipeline for protected REST endpoints.',
    previewType: 'auth',
  },
  {
    id: '02',
    name: 'FlowNode',
    category: 'Workflow Engine',
    tag: 'DAG / Async',
    summary: 'Composable step-execution node for enterprise workflow orchestration and state transitions.',
    previewType: 'pipeline',
  },
  {
    id: '03',
    name: 'SchemaMap',
    category: 'Hibernate / SQL',
    tag: 'ORM / Pool',
    summary: 'Clean entity-relationship mapping and transactional query layer for MySQL & PostgreSQL.',
    previewType: 'query',
  },
  {
    id: '04',
    name: 'DockPack',
    category: 'Containerization',
    tag: 'Docker / Compose',
    summary: 'Multi-service container blueprint isolating Spring Boot API, React client, and database.',
    previewType: 'container',
  },
  {
    id: '05',
    name: 'RestPulse',
    category: 'API Contract',
    tag: 'JSON / DTO',
    summary: 'Uniform response envelope, pagination wrapper, and global exception handler.',
    previewType: 'api',
  },
  {
    id: '06',
    name: 'GridDesk',
    category: 'React UI',
    tag: 'Filter / Sort',
    summary: 'Responsive interactive data table component for placement and project tracking views.',
    previewType: 'grid',
  },
];
