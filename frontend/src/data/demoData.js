/**
 * CLEARLY SEPARATED DEMO DATA (MODULE 1)
 * ---------------------------------------------------------------------------
 * Pre-stored sample documents and conversations have been cleared so the
 * workspace starts completely empty and ready for your own first PDF upload.
 */

export const DEMO_METADATA = {
  isDemo: true,
  label: 'Workspace Ready (Module 1)',
  notice:
    'No pre-stored documents are loaded. Upload your first PDF in My Documents; live RAG retrieval and PostgreSQL persistence arrive in upcoming modules.',
};

export const DEMO_USER = {
  name: 'Aarav Mehta',
  email: 'aarav.mehta@documind.ai',
  role: 'Senior Product Architect',
  initials: 'AM',
  plan: 'Pro Workspace',
};

export const DEMO_WORKSPACES = [
  { id: 'ws-core', name: 'Core Product R&D', plan: 'Pro', members: 8 },
  { id: 'ws-legal', name: 'Legal & Compliance', plan: 'Enterprise', members: 4 },
  { id: 'ws-personal', name: 'Personal Research', plan: 'Starter', members: 1 },
];

export const DEMO_DOCUMENTS = [];

export const DEMO_COLLECTIONS = [
  {
    id: 'col-arch',
    name: 'Architecture & Security',
    description: 'Zero-trust blueprints, API specs, and cloud infrastructure standards.',
    documentCount: 0,
    totalPages: 0,
    updatedAt: 'Empty',
    color: 'indigo',
  },
  {
    id: 'col-legal',
    name: 'Legal & Governance',
    description: 'SOC 2 audit reports, vendor MSAs, DPAs, and compliance checklists.',
    documentCount: 0,
    totalPages: 0,
    updatedAt: 'Empty',
    color: 'violet',
  },
  {
    id: 'col-ai',
    name: 'AI Research & Benchmarks',
    description: 'Embedding evaluations, RAG latency studies, and prompt guidelines.',
    documentCount: 0,
    totalPages: 0,
    updatedAt: 'Empty',
    color: 'emerald',
  },
  {
    id: 'col-ops',
    name: 'Customer Operations',
    description: 'Onboarding playbooks, SLA runbooks, and training manuals.',
    documentCount: 0,
    totalPages: 0,
    updatedAt: 'Empty',
    color: 'amber',
  },
];

export const SUGGESTED_QUESTIONS = [
  'Summarize this document.',
  'Explain the main concepts.',
  'What are the important points?',
  'Find specific information.',
];

export const DEMO_CONVERSATIONS = [];

export const DEMO_RECENT_QUESTIONS = [];

export const DEMO_UPLOAD_ACTIVITY = [
  { day: 'Mon', uploads: 0, queries: 0 },
  { day: 'Tue', uploads: 0, queries: 0 },
  { day: 'Wed', uploads: 0, queries: 0 },
  { day: 'Thu', uploads: 0, queries: 0 },
  { day: 'Fri', uploads: 0, queries: 0 },
  { day: 'Sat', uploads: 0, queries: 0 },
  { day: 'Sun', uploads: 0, queries: 0 },
];

export const DEMO_ACTIVITY_LOG = [];

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Workspace Ready',
    detail: 'All pre-stored documents were cleared. Upload your first PDF in My Documents.',
    time: 'Just now',
    unread: true,
  },
];
