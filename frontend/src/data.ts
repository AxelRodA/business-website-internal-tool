import { BarChart3, ClipboardCheck, Headphones, ShieldCheck, Workflow } from 'lucide-react';
import type { LeadStatus } from './types';

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    icon: Headphones,
    title: 'Managed IT support',
    description:
      'Reliable help desk, device onboarding, vendor coordination, and documentation for growing office and field teams.',
  },
  {
    icon: Workflow,
    title: 'Workflow automation',
    description:
      'Replace scattered spreadsheets and inbox follow-ups with structured request intake, routing, and status visibility.',
  },
  {
    icon: ShieldCheck,
    title: 'Security readiness',
    description:
      'Practical account, access, backup, and endpoint practices that reduce risk without burying the team in process.',
  },
  {
    icon: BarChart3,
    title: 'Operations dashboards',
    description:
      'Focused dashboards for leads, service tickets, quote requests, and internal metrics that leaders can act on.',
  },
];

export const proofPoints = [
  '48-hour workflow audit',
  'Lean tools your staff can actually use',
  'Clear handoff docs and operating playbooks',
  'Monthly improvement roadmap',
];

export const processSteps = [
  {
    title: 'Map the current workflow',
    body: 'We review the intake points, handoffs, bottlenecks, and current tools behind the business process.',
  },
  {
    title: 'Build the right-sized system',
    body: 'We ship a polished website, internal dashboard, or automation layer without unnecessary enterprise overhead.',
  },
  {
    title: 'Train, measure, improve',
    body: 'Your team gets clear documentation, ownership rules, and a short list of practical next improvements.',
  },
];

export const statusLabels: Record<LeadStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  closed: 'Closed',
};

export const statusTone: Record<LeadStatus, string> = {
  new: 'bg-copper/15 text-copper ring-copper/25',
  contacted: 'bg-blue-100 text-blue-800 ring-blue-200',
  qualified: 'bg-pine/15 text-pine ring-pine/25',
  closed: 'bg-slate-200 text-slate-700 ring-slate-300',
};

export const adminStats = [
  { label: 'Avg. response', value: '4.2h' },
  { label: 'Qualified rate', value: '38%' },
  { label: 'Open pipeline', value: '$42k' },
];

export const contactServices = [
  'Managed IT support',
  'Workflow automation',
  'Security readiness',
  'Operations dashboard',
  'Not sure yet',
];

export const InternalToolIcon = ClipboardCheck;
