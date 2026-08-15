import {
  Application,
  ResumeDocument,
  SharedLink,
  Template
} from '../models/models';

export const DOCUMENTS: ResumeDocument[] = [
  {
    id: 'senior-frontend-engineer-2026',
    title: 'Senior Frontend Engineer — 2026',
    type: 'resume',
    templateLabel: 'Modern',
    updatedAt: 'Aug 13, 2026, 1:03:53 PM',
    tags: ['resume', 'Modern'],
    email: 'snapshots.1786606431636@resumeflow.test',
    sections: [
      {
        id: 'contact',
        heading: 'Contact',
        bullets: [
          'Bengaluru, Karnataka, India',
          'ada@lovelace.dev · +91 98000 12345',
          'github.com/adalovelace · linkedin.com/in/adalovelace'
        ]
      },
      {
        id: 'skills',
        heading: 'Technical Skills',
        bullets: [
          'TypeScript, Angular, React, RxJS',
          'Node.js, Express, PostgreSQL, MySQL',
          'Playwright, Jest, Cypress, CI pipelines'
        ]
      },
      {
        id: 'languages',
        heading: 'Languages',
        bullets: ['English — Fluent', 'Hindi — Native']
      },
      {
        id: 'awards',
        heading: 'Awards',
        bullets: ['Internal engineering award for the 2024 performance programme']
      },
      {
        id: 'profile',
        heading: 'Profile',
        bullets: [
          'Frontend engineer with eight years building design systems and data-heavy product surfaces. I care about accessibility, render performance, and code other people can maintain.'
        ]
      },
      {
        id: 'experience',
        heading: 'Work Experience',
        bullets: [
          'Senior Frontend Engineer, Northwind (2022 — present)',
          'Rebuilt the reporting dashboard on a virtualised table; first paint fell from 4.1s to 900ms.',
          'Led the design-system migration across 40 screens and wrote the accessibility test harness.',
          'Frontend Engineer, Cartography Labs (2019 — 2022)',
          'Shipped the map editor used by 12k weekly users; owned the undo/redo and offline sync layers.'
        ]
      },
      {
        id: 'education',
        heading: 'Education',
        bullets: ['B.Tech Computer Science, IIT Roorkee (2015 — 2019)']
      }
    ]
  },
  {
    id: 'cover-letter-linear',
    title: 'Cover letter — Linear',
    type: 'cover-letter',
    templateLabel: 'Classic',
    updatedAt: 'Aug 13, 2026, 1:03:53 PM',
    tags: ['cover-letter', 'Classic'],
    sections: [
      {
        id: 'body',
        heading: 'Letter',
        bullets: ['I would love to bring my frontend experience to the Linear team.']
      }
    ]
  },
  {
    id: 'academic-cv',
    title: 'Academic CV',
    type: 'cv',
    templateLabel: 'Technical',
    updatedAt: 'Aug 13, 2026, 1:03:53 PM',
    tags: ['cv', 'Technical'],
    sections: [
      {
        id: 'summary',
        heading: 'Summary',
        bullets: ['Research-oriented computer scientist focused on human-computer interaction.']
      }
    ]
  },
  {
    id: 'resume-product-roles',
    title: 'Resume — product roles',
    type: 'resume',
    templateLabel: 'test',
    updatedAt: 'Aug 13, 2026, 1:03:53 PM',
    tags: ['resume', 'test'],
    sections: [
      {
        id: 'summary',
        heading: 'Summary',
        bullets: ['Frontend engineer transitioning into product-facing roles.']
      }
    ]
  }
];

export const TEMPLATES: Template[] = [
  { id: 'classic', name: 'Classic', style: 'simple', accentColor: '#4d8dff' },
  { id: 'modern', name: 'Modern', style: 'simple', accentColor: '#2fe3ad' },
  { id: 'technical', name: 'Technical', style: 'sidebar', accentColor: '#e35b5b' },
  { id: 'test', name: 'test', style: 'sidebar', accentColor: '#2fe3ad' },
  { id: 'sidebar-gold', name: 'Sidebar Gold', style: 'sidebar', accentColor: '#e3a72f' },
  { id: 'sidebar-teal', name: 'Sidebar Teal', style: 'sidebar', accentColor: '#2fe3ad' },
  { id: 'sidebar-blue', name: 'Sidebar Blue', style: 'sidebar', accentColor: '#4d8dff' },
  { id: 'simple', name: 'Simple', style: 'simple', accentColor: '#6b7577' }
];

export const APPLICATIONS: Application[] = [
  { id: 'figma', company: 'Figma', role: 'Product Engineer', stage: 'Saved', date: 'Aug 13, 2026' },
  { id: 'retool', company: 'Retool', role: 'Frontend Engineer', stage: 'Saved', date: 'Aug 13, 2026' },
  {
    id: 'linear',
    company: 'Linear',
    role: 'Senior Frontend Engineer',
    stage: 'Applied',
    linkedDocumentTitle: 'Senior Frontend Engineer — 2026',
    date: 'Aug 13, 2026'
  },
  {
    id: 'airtable',
    company: 'Airtable',
    role: 'Senior Engineer',
    stage: 'Applied',
    linkedDocumentTitle: 'Resume — product roles',
    date: 'Aug 13, 2026'
  },
  {
    id: 'vercel',
    company: 'Vercel',
    role: 'Staff Engineer, Web',
    stage: 'Interview',
    linkedDocumentTitle: 'Senior Frontend Engineer — 2026',
    date: 'Aug 13, 2026'
  },
  {
    id: 'notion',
    company: 'Notion',
    role: 'Senior Engineer, Growth',
    stage: 'Offer',
    linkedDocumentTitle: 'Resume — product roles',
    date: 'Aug 13, 2026'
  },
  {
    id: 'stripe',
    company: 'Stripe',
    role: 'Frontend Engineer',
    stage: 'Rejected',
    linkedDocumentTitle: 'Senior Frontend Engineer — 2026',
    date: 'Aug 13, 2026'
  }
];

export const SHARED_LINKS: SharedLink[] = [
  {
    id: 'senior-frontend-engineer-2026',
    documentTitle: 'Senior Frontend Engineer — 2026',
    url: 'http://localhost:4300/r/senior-frontend-engineer-2026-1lypho',
    createdAt: 'Aug 13, 2026, 1:03:53 PM'
  },
  {
    id: 'academic-cv',
    documentTitle: 'Academic CV',
    url: 'http://localhost:4300/r/academic-cv-fjn2gh',
    createdAt: 'Aug 13, 2026, 1:03:53 PM'
  },
  {
    id: 'resume-product-roles',
    documentTitle: 'Resume — product roles',
    url: 'http://localhost:4300/r/resume-product-roles-9o2smc',
    createdAt: 'Aug 13, 2026, 1:03:53 PM'
  }
];
