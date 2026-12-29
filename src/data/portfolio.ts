import ironvaultHeroImg from '../assets/images/ironvault_hero.jpg';
import beanCrumbImg from '../assets/images/project_bean_crumb_preview_1798386243352.jpg';
import leadFinderImg from '../assets/images/project_leadfinder_visual_1797643186036.jpg';
import automationImg from '../assets/images/project_automation_visual_1797643184920.jpg';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  projectTypeValue: string;
}

export interface ProjectFeature {
  label: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: 'websites' | 'webapps' | 'automation';
  status: string;
  statusNote: string;
  shortDescription: string;
  overview: string;
  direction: string;
  features: ProjectFeature[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageNote: string;
  liveUrl: string;
  repoUrl: string;
  relatedProjectType: string;
  accent: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Business Website Development',
    description: 'Premium websites for local businesses, brands and growing companies.',
    detail: 'Custom responsive design, clear messaging, fast performance, and a structure built to turn visitors into enquiries.',
    projectTypeValue: 'Business Website Development',
  },
  {
    number: '02',
    title: 'Custom Web Applications',
    description: 'Interactive applications designed around real business requirements.',
    detail: 'From booking flows to dashboards, built with clean UI and practical functionality that people actually use.',
    projectTypeValue: 'Custom Web Application',
  },
  {
    number: '03',
    title: 'Business Automation',
    description: 'Practical automation solutions to reduce repetitive manual work.',
    detail: 'Connect tools, organize data, and automate routine tasks so your team can focus on real work.',
    projectTypeValue: 'Business Automation',
  },
  {
    number: '04',
    title: 'AI Integrations & Digital Solutions',
    description: 'AI-powered features, API integrations and connected digital workflows.',
    detail: 'Useful AI and API integrations scoped around real needs - not hype, just practical value.',
    projectTypeValue: 'AI Integration & Digital Solution',
  },
  {
    number: '05',
    title: 'Website Maintenance & Support',
    description: 'Ongoing improvements, updates and technical support.',
    detail: 'Content updates, fixes, performance tuning, and steady improvements after launch.',
    projectTypeValue: 'Website Maintenance & Support',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ironvault',
    number: '01',
    title: 'IRONVAULT',
    category: 'Fitness Website / Web Application',
    filterGroup: 'webapps',
    status: 'Live Demo',
    statusNote: 'Real project built in this repository. Frontend demo - bookings are stored in localStorage (no real payments).',
    shortDescription:
      'A premium gym website with a full membership booking flow, class reservations, and a bold editorial design system.',
    overview:
      'IRONVAULT is a complete multi-page fitness club website built to feel like a real product, not a template. It includes plan selection, a 4-step membership booking flow, class seat reservations, form validation, and a personal bookings dashboard.',
    direction:
      'Dark cinematic visuals, oversized typography, and structured layouts give the brand a confident premium feel - while clear CTAs and a real booking flow move visitors from interest to action.',
    features: [
      { label: 'Multi-page experience', note: 'Home, Memberships, Classes, Trainers, About, Contact, and Book Now.' },
      { label: 'Membership booking flow', note: '4-step flow: plan, duration, details/validation, review, confirmation.' },
      { label: 'Class reservations', note: 'Filterable schedule, seat availability, booking modal, and cancellation.' },
      { label: 'Interactive UI', note: 'Motion reveals, gallery lightbox, FAQ, toasts, counters, responsive nav.' },
      { label: 'Persistent demo data', note: 'Bookings saved in localStorage for a realistic demo experience.' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image: ironvaultHeroImg,
    imageAlt: 'IRONVAULT gym website hero showing premium dark fitness branding',
    imageNote: 'Actual project from this repository (IronValut folder).',
    liveUrl: 'https://charanpatnaik-dev.github.io/ironvault-gym/',
    repoUrl: 'https://github.com/Charanpatnaik-dev/ironvault-gym',
    relatedProjectType: 'Custom Web Application',
    accent: '#CCFF00',
  },
  {
    id: 'bean-and-crumb',
    number: '02',
    title: 'Bean & Crumb',
    category: 'Cafe Website / Brand Presence',
    filterGroup: 'websites',
    status: 'Live Demo',
    statusNote: 'Live concept demo deployed on GitHub Pages, with case study notes on brand direction and website structure.',
    shortDescription:
      'A warm, modern cafe website concept designed to showcase menu, atmosphere, and visit details with clarity.',
    overview:
      'Bean & Crumb explores how a local cafe can present its brand with personality while keeping key actions obvious - view the menu, find the location, and get in touch.',
    direction:
      'Friendly visual character paired with clean structure, so customers can browse comfortably on mobile and decide to visit quickly.',
    features: [
      { label: 'Brand-first homepage', note: 'Hero, highlights, and atmosphere sections with a clear identity.' },
      { label: 'Menu presentation', note: 'Readable layout designed for quick scanning on phones.' },
      { label: 'Visit/contact flow', note: 'Clear location, hours, and contact actions for local customers.' },
      { label: 'Responsive design', note: 'Built to feel natural across mobile, tablet, and desktop.' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    image: beanCrumbImg,
    imageAlt: 'Bean and Crumb cafe website concept preview',
    imageNote: 'Live concept demo deployed on GitHub Pages.',
    liveUrl: 'https://charanpatnaik-dev.github.io/Bean-and-crumb-cafe/',
    repoUrl: 'https://github.com/Charanpatnaik-dev/Bean-and-crumb-cafe',
    relatedProjectType: 'Business Website Development',
    accent: '#D4A574',
  },
  {
    id: 'local-business-lead-finder',
    number: '03',
    title: 'Local Business Lead Finder',
    category: 'Python Automation / Business Research',
    filterGroup: 'automation',
    status: 'In Development',
    statusNote: 'In active development. Features below represent the intended working scope.',
    shortDescription:
      'A Python tool that collects publicly available business information and organizes results into clean spreadsheets.',
    overview:
      'Built to reduce repetitive manual research when creating local outreach lists. The tool focuses on structured inputs and clean spreadsheet output that is easy to review and use.',
    direction:
      'Practical utility over complexity: reliable data handling, duplicate reduction, and simple exports that save real time.',
    features: [
      { label: 'Category + location search', note: 'Find businesses by niche and area.' },
      { label: 'Public business fields', note: 'Collect publicly listed names and supported contact details.' },
      { label: 'Spreadsheet export', note: 'Export cleaned records for review and outreach.' },
      { label: 'Duplicate detection', note: 'Reduce repeated entries before export.' },
    ],
    stack: ['Python', 'APIs', 'Spreadsheet Export', 'Data Cleaning'],
    image: leadFinderImg,
    imageAlt: 'Editorial visual representing structured research and spreadsheet organization',
    imageNote: 'Conceptual visual for the automation workflow.',
    liveUrl: '',
    repoUrl: '',
    relatedProjectType: 'Business Automation',
    accent: '#8FA3A8',
  },
  {
    id: 'ai-workflow-automation',
    number: '04',
    title: 'AI Workflow Automation',
    category: 'AI Integration / Workflow Automation',
    filterGroup: 'automation',
    status: 'Planned',
    statusNote: 'Planned concept. Included to show the kind of automation systems I can design and build.',
    shortDescription:
      'A workflow concept for connecting apps, APIs, and AI to handle repetitive tasks with human review where needed.',
    overview:
      'This concept explores how small teams can automate routine information handling: collecting inputs, summarizing or routing data, and sending useful notifications without losing control.',
    direction:
      'Maintainable automation - transparent steps, simple integrations, and clear handoff points for human decisions.',
    features: [
      { label: 'Information processing', note: 'Parse incoming inquiries, forms, or structured notes.' },
      { label: 'AI-assisted responses', note: 'Draft summaries or first-pass replies for review.' },
      { label: 'Workflow integration', note: 'Connect tools across APIs/webhooks using n8n-style flows.' },
      { label: 'Notifications & reporting', note: 'Route updates and digests to the right channel.' },
    ],
    stack: ['n8n', 'REST APIs', 'AI Models', 'Webhooks'],
    image: automationImg,
    imageAlt: 'Minimalist visual representing connected workflows and systems integration',
    imageNote: 'Conceptual visual for connected systems.',
    liveUrl: '',
    repoUrl: '',
    relatedProjectType: 'AI Integration & Digital Solution',
    accent: '#FF6A2B',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Discover', description: 'Understand the business, audience, and what success looks like.' },
  { number: '02', title: 'Plan', description: 'Define the structure, experience, and functionality.' },
  { number: '03', title: 'Design & Develop', description: 'Build the solution with clean UI and solid implementation.' },
  { number: '04', title: 'Test & Refine', description: 'Improve responsiveness, usability, and performance.' },
  { number: '05', title: 'Launch', description: 'Deploy, hand over, and support what comes next.' },
];

export const WHY_POINTS = [
  { title: 'Built around your business', description: 'Solutions shaped by real goals and practical needs - not generic templates.' },
  { title: 'Clean, responsive development', description: 'Fast, mobile-ready work with attention to detail across devices.' },
  { title: 'Modern user experiences', description: 'Interfaces that feel premium, clear, and easy to use.' },
  { title: 'Direct communication', description: 'Work directly with me - clear updates, no confusion.' },
  { title: 'Practical & affordable', description: 'Smart solutions that deliver value without unnecessary complexity.' },
  { title: 'Focused on real outcomes', description: 'The goal is simple: a digital presence that actually helps your business.' },
];

export const PROJECT_TYPE_OPTIONS = [
  'Business Website Development',
  'Custom Web Application',
  'Business Automation',
  'AI Integration & Digital Solution',
  'Website Maintenance & Support',
  'General Inquiry',
] as const;
