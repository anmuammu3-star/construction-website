import type { BlueprintVariant } from '@/components/ui/ArchitecturalDrawing';

export interface ServiceItem {
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly shortSummary: string;
  readonly overview: string;
  readonly imageSrc: string;
  readonly blueprintVariant: BlueprintVariant;
  readonly deliverables: readonly string[];
  readonly structuralFocus: readonly string[];
  readonly targetClients: string;
}

export const SERVICES_DEMO_DATA: readonly ServiceItem[] = [
  {
    slug: 'architectural-new-builds',
    code: 'New builds',
    title: 'Architectural new builds',
    shortSummary:
      'Turnkey construction of custom residences and private pavilions built to tight tolerances.',
    overview:
      'Demo service specification: Sakric Construction coordinates earthworks, cast foundations, primary superstructure, and facade enclosure under one engineering team.',
    imageSrc: '/assets/images/hero/flagship-pavilion.jpg',
    blueprintVariant: 'elevation',
    deliverables: [
      'Site logistics and excavation sequencing',
      'Architectural concrete, structural steel, and timber erection',
      'Precision fenestration and thermal waterproofing details',
      'Commissioning and as-built handover documentation',
    ],
    structuralFocus: [
      'Reinforced concrete slabs & deep footings',
      'Long-span residential steel frames',
    ],
    targetClients: 'Private residential clients and architectural practices.',
  },
  {
    slug: 'structural-engineering-concrete',
    code: 'Structural',
    title: 'Structural and concrete works',
    shortSummary:
      'Substructure engineering, earth retention, post-tensioned slabs, and fair-faced concrete.',
    overview:
      'Demo service specification: Dedicated structural execution for sloped terrain, cantilevered volumes, basement levels, and exposed concrete surfaces.',
    imageSrc: '/assets/images/prj-02/cantilevered-hillside.jpg',
    blueprintVariant: 'section',
    deliverables: [
      'Geotechnical foundation work and retaining walls',
      'Formwork engineering for architectural concrete',
      'Structural steel fabrication and bolted node checks',
      'Curing verification and structural concrete testing',
    ],
    structuralFocus: [
      'Earth-retaining basement structures',
      'Cantilevered floor plate engineering',
    ],
    targetClients: 'Complex residential builds on sloped or tight sites.',
  },
  {
    slug: 'adaptive-reuse-renovation',
    code: 'Adaptive reuse',
    title: 'Adaptive reuse and extensions',
    shortSummary:
      'Structural underpinning, selective demolition, and contemporary residential additions.',
    overview:
      'Demo service specification: Structural intervention inside existing masonry or framed buildings, introducing wider spans while stabilizing primary fabric.',
    imageSrc: '/assets/images/prj-04/adaptive-masonry.jpg',
    blueprintVariant: 'detail-joint',
    deliverables: [
      'Existing structure laser scanning and load-path checks',
      'Temporary shoring, needle beams, and underpinning',
      'Thermal retrofit and new steel-frame insertions',
      'Clean junction detailing between old and new materials',
    ],
    structuralFocus: [
      'Load-bearing wall removal & transfer girders',
      'Foundation underpinning & moisture control',
    ],
    targetClients: 'Owners restoring residences or converting structural shells.',
  },
  {
    slug: 'design-build-preconstruction',
    code: 'Pre-construction',
    title: 'Pre-construction and BIM coordination',
    shortSummary:
      'Early feasibility, open-book budgeting, clash detection, and 3D construction sequencing.',
    overview:
      'Demo service specification: Integrating structural engineers, quantity surveyors, and site superintendents prior to mobilization to eliminate field clashes.',
    imageSrc: '/assets/images/services/structural-craft.jpg',
    blueprintVariant: 'axonometric',
    deliverables: [
      'BIM clash coordination across structural and MEP models',
      'Phased 3D construction staging and critical-path schedules',
      'Open-book trade tendering and procurement tracking',
      'Value engineering protecting architectural intent',
    ],
    structuralFocus: [
      '3D/4D BIM construction sequencing',
      'Milestone-gated quality & cost governance',
    ],
    targetClients: 'Architects and owners seeking predictable program control.',
  },
] as const;

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES_DEMO_DATA.find((item) => item.slug === slug);
}
