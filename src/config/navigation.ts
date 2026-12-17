export interface NavChildItem {
  readonly label: string;
  readonly to: string;
  readonly description: string;
}

export interface NavItem {
  readonly label: string;
  readonly to: string;
  readonly code: string;
  readonly children?: readonly NavChildItem[];
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'Practice',
    to: '/about',
    code: '01',
    children: [
      {
        label: 'About Us',
        to: '/about',
        description: 'Heritage since 2013 (demo), philosophy & verification status.',
      },
      {
        label: 'Team',
        to: '/team',
        description: 'Engineering & site leadership structure.',
      },
      {
        label: 'Quality & Safety',
        to: '/quality-safety',
        description: 'Stage-gated inspections and site HSE governance.',
      },
      {
        label: 'Careers',
        to: '/careers',
        description: 'Engineering, BIM, and site operations roles.',
      },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    code: '02',
    children: [
      {
        label: 'All Services',
        to: '/services',
        description: 'Full overview of building & engineering capabilities.',
      },
      {
        label: 'Architectural New Builds',
        to: '/services/architectural-new-builds',
        description: 'Turnkey custom residential and private pavilion delivery.',
      },
      {
        label: 'Structural & Concrete Works',
        to: '/services/structural-engineering-concrete',
        description: 'Substructures, cantilevers, and architectural concrete.',
      },
      {
        label: 'Adaptive Reuse & Extensions',
        to: '/services/adaptive-reuse-renovation',
        description: 'Underpinning, structural shoring, and contemporary additions.',
      },
      {
        label: 'Pre-Construction & BIM',
        to: '/services/design-build-preconstruction',
        description: '3D clash coordination and open-book feasibility.',
      },
    ],
  },
  {
    label: 'Projects',
    to: '/projects',
    code: '03',
  },
  {
    label: 'Methodology',
    to: '/process',
    code: '04',
    children: [
      {
        label: 'Construction Process',
        to: '/process',
        description: 'Interactive 3D scroll storytelling from footing to envelope.',
      },
      {
        label: 'Expertise',
        to: '/expertise',
        description: 'Geotechnical, structural, envelope, and MEP integration.',
      },
    ],
  },
  {
    label: 'Insights',
    to: '/insights',
    code: '05',
  },
] as const;

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly { readonly label: string; readonly to: string }[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Practice',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Leadership Team', to: '/team' },
      { label: 'Quality & Safety', to: '/quality-safety' },
      { label: 'Careers', to: '/careers' },
      { label: 'Insights & Articles', to: '/insights' },
    ],
  },
  {
    title: 'Capabilities',
    links: [
      { label: 'Services Overview', to: '/services' },
      { label: 'Featured Projects', to: '/projects' },
      { label: 'Technical Expertise', to: '/expertise' },
      { label: 'Construction Process', to: '/process' },
      { label: 'Contact & Briefs', to: '/contact' },
    ],
  },
  {
    title: 'Governance & Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
      { label: 'Client Verification Status', to: '/about#verification' },
      { label: 'CMS Admin Console', to: '/admin/login' },
    ],
  },
] as const;
