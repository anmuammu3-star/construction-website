export interface ExpertiseDomain {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly disciplines: readonly string[];
}

export const EXPERTISE_DOMAINS: readonly ExpertiseDomain[] = [
  {
    code: 'Substructure',
    title: 'Substructure and geotechnical work',
    summary:
      'Deep foundations, basement waterproofing membranes, and engineered earth retention.',
    disciplines: [
      'Soil bearing verification and pile cap coordination',
      'Perimeter drainage and crystalline concrete waterproofing',
    ],
  },
  {
    code: 'Superstructure',
    title: 'Architectural concrete and steel',
    summary:
      'Precision formwork, fair-faced concrete pours, and architecturally exposed steel frames.',
    disciplines: [
      'Millimeter-aligned anchor bolt and steel node templates',
      'Cantilevered balcony and roof overhang engineering',
    ],
  },
  {
    code: 'Envelope',
    title: 'High-performance building envelope',
    summary:
      'Continuous thermal insulation, mineral cladding, and recessed structural glazing.',
    disciplines: [
      'Thermal-bridge-free slab edge and parapet detailing',
      'Weatherproofing mockups prior to facade installation',
    ],
  },
  {
    code: 'Systems',
    title: 'MEP and infrastructure integration',
    summary:
      'Concealed HVAC routing, hydronic radiant slabs, and BIM-coordinated service risers.',
    disciplines: [
      'Pre-pour slab sleeve and conduit clash verification',
      'Acoustic plant isolation and seasonal thermal balancing',
    ],
  },
] as const;

export interface ComparisonRow {
  readonly dimension: string;
  readonly conventionalApproach: string;
  readonly sakricMethodology: string;
}

export const WHY_CHOOSE_COMPARISONS: readonly ComparisonRow[] = [
  {
    dimension: 'Engineering coordination',
    conventionalApproach: 'Design clashes discovered mid-build on site.',
    sakricMethodology: '3D BIM clash checks completed prior to foundation pour.',
  },
  {
    dimension: 'Quality verification',
    conventionalApproach: 'Visual punch-list walk-through only at handover.',
    sakricMethodology: 'Stage-gated structural sign-offs at footing, frame, and enclosure.',
  },
  {
    dimension: 'Program visibility',
    conventionalApproach: 'Opaque allowances and unscheduled variations.',
    sakricMethodology: 'Structured bill of quantities with milestone reporting.',
  },
  {
    dimension: 'Site accountability',
    conventionalApproach: 'Fragmented trades without unified engineering oversight.',
    sakricMethodology: 'Dedicated site engineering from excavation through handover.',
  },
] as const;

export interface QualitySafetyGate {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly checkpoints: readonly string[];
}

export const QUALITY_SAFETY_GATES: readonly QualitySafetyGate[] = [
  {
    code: 'Hold point A',
    title: 'Pre-pour structural inspection',
    description:
      'Rebar cages, cover spacers, embedded plates, and formwork ties are verified against drawings prior to placement.',
    checkpoints: [
      'Rebar diameter, lap splice length, and cover checks',
      'Embedded conduit and sleeve pressure verification',
      'Slump, batch ticket, and cylinder test sampling',
    ],
  },
  {
    code: 'Hold point B',
    title: 'Site safety governance',
    description:
      'Daily toolbox briefings, collective edge protection, and crane-lift exclusion zones maintained on active sites.',
    checkpoints: [
      'Mandatory PPE compliance and site induction',
      'Certified scaffolding, shoring, and trench checks',
      'Lift plan sign-off for structural steel elements',
    ],
  },
  {
    code: 'Hold point C',
    title: 'Envelope tightness testing',
    description:
      'Subsurface membranes, roof parapets, and window perimeters are inspected before interior linings close.',
    checkpoints: [
      'Subgrade membrane lap integrity check',
      'Window sill pan flashing and air-seal inspection',
      'Thermal continuity audit prior to drywall closure',
    ],
  },
] as const;

export interface TeamRoleSlot {
  readonly code: string;
  readonly roleTitle: string;
  readonly department: string;
  readonly status: string;
  readonly responsibilitySummary: string;
}

export const TEAM_ROLE_SLOTS: readonly TeamRoleSlot[] = [
  {
    code: 'Role slot A',
    roleTitle: 'Managing Principal',
    department: 'Executive Leadership',
    status: 'Demo role slot: client bio & portrait pending',
    responsibilitySummary:
      'Oversees practice governance, client partnerships, and overall engineering direction across active commissions.',
  },
  {
    code: 'Role slot B',
    roleTitle: 'Head of Structural Execution',
    department: 'Engineering',
    status: 'Demo role slot: client bio & portrait pending',
    responsibilitySummary:
      'Directs foundation engineering, concrete mix specifications, structural steel tolerances, and pre-pour sign-offs.',
  },
  {
    code: 'Role slot C',
    roleTitle: 'Director of Site Operations',
    department: 'Field Construction',
    status: 'Demo role slot: client bio & portrait pending',
    responsibilitySummary:
      'Manages site superintendents, trade sequencing, HSE safety compliance, and weekly schedule reporting.',
  },
  {
    code: 'Role slot D',
    roleTitle: 'BIM and Pre-Construction Lead',
    department: 'Technical Coordination',
    status: 'Demo role slot: client bio & portrait pending',
    responsibilitySummary:
      'Coordinates 3D architectural and structural models, clash detection, and open-book cost planning.',
  },
] as const;

export interface CareerRoleSlot {
  readonly code: string;
  readonly title: string;
  readonly type: string;
  readonly status: string;
  readonly summary: string;
  readonly requirements: readonly string[];
}

export const CAREER_ROLE_SLOTS: readonly CareerRoleSlot[] = [
  {
    code: 'Opening A',
    title: 'Site Civil Engineer',
    type: 'Full-Time · Field & Office (Demo)',
    status: 'Demo opening: subject to client activation',
    summary:
      'Coordinate daily structural layout, concrete pours, quality checklists, and trade sequencing on architectural builds.',
    requirements: [
      'Degree in Civil or Structural Engineering',
      'Fluency in architectural and structural CAD/BIM drawings',
      'Commitment to site safety and QA documentation',
    ],
  },
  {
    code: 'Opening B',
    title: 'BIM / 3D Construction Coordinator',
    type: 'Full-Time · Technical Studio (Demo)',
    status: 'Demo opening: subject to client activation',
    summary:
      'Maintain federated architectural, structural, and MEP models and prepare 4D construction staging visuals.',
    requirements: [
      'Proficiency in Revit, Navisworks, or equivalent BIM tools',
      'Understanding of concrete, steel framing, and MEP penetrations',
      'Clear shop drawing coordination skills',
    ],
  },
  {
    code: 'Opening C',
    title: 'Project Quantity Surveyor',
    type: 'Full-Time · Commercial (Demo)',
    status: 'Demo opening: subject to client activation',
    summary:
      'Prepare elemental cost plans, evaluate trade tenders, and manage transparent milestone valuations.',
    requirements: [
      'Background in Construction Economics or Quantity Surveying',
      'Detail-oriented bill-of-quantities tracking',
      'Clear communication with private clients and architects',
    ],
  },
] as const;

export interface TestimonialSlot {
  readonly code: string;
  readonly commissionType: string;
  readonly placeholderNote: string;
  readonly verificationTag: string;
}

export const TESTIMONIAL_SLOTS: readonly TestimonialSlot[] = [
  {
    code: 'Attribution slot A',
    commissionType: 'Private architectural residence',
    placeholderNote:
      'Verified client testimonial slot awaiting signed client quote and project attribution following client review.',
    verificationTag: 'Demo slot: no invented quotes',
  },
  {
    code: 'Attribution slot B',
    commissionType: 'Design-build structural extension',
    placeholderNote:
      'Collaborating architect endorsement slot reserved for verified partner practice statement upon approval.',
    verificationTag: 'Demo slot: no invented quotes',
  },
  {
    code: 'Attribution slot C',
    commissionType: 'Commercial and mixed-use delivery',
    placeholderNote:
      'Client leadership review slot reserved for verified post-handover feedback once documented.',
    verificationTag: 'Demo slot: no invented quotes',
  },
] as const;

export interface InsightArticle {
  readonly slug: string;
  readonly code: string;
  readonly category: string;
  readonly readTime: string;
  readonly title: string;
  readonly excerpt: string;
  readonly statusLabel: string;
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
}

export const INSIGHTS_DEMO_DATA: readonly InsightArticle[] = [
  {
    slug: 'tolerances-in-architectural-exposed-concrete',
    code: 'Field note A',
    category: 'Structural craft',
    readTime: '4 min brief',
    title: 'Dimensional tolerances in exposed architectural concrete',
    excerpt:
      'How formwork stiffness, tie-cone geometry, and consistent aggregate sourcing determine visual permanence.',
    statusLabel: 'Demo editorial brief',
    sections: [
      {
        heading: 'Formwork rigidity and joint alignment',
        body: 'Exposed architectural concrete leaves no plaster layer to conceal misalignment. Panel joints must align strictly with window mullions and reveal lines specified in structural elevations.',
      },
      {
        heading: 'Vibration, curing, and surface uniformity',
        body: 'Controlled lift heights, calibrated internal vibration, and protected curing schedules prevent honeycombing and tone variation across adjacent structural pours.',
      },
    ],
  },
  {
    slug: 'sequencing-excavation-and-foundation-drainage',
    code: 'Field note B',
    category: 'Substructure',
    readTime: '3 min brief',
    title: 'Sequencing excavation and subsurface foundation drainage',
    excerpt:
      'Why groundwater management and perimeter membrane continuity anchor residential substructure schedules.',
    statusLabel: 'Demo editorial brief',
    sections: [
      {
        heading: 'Hydrostatic pressure control',
        body: 'Before any concrete footing is poured, perimeter perforated drains, washed gravel beds, and geotextile separation layers must establish a reliable path away from basement walls.',
      },
      {
        heading: 'Membrane continuity across slab edges',
        body: 'Detailing waterstops at wall-to-slab cold joints eliminates capillary moisture ingress over decades of building occupancy.',
      },
    ],
  },
  {
    slug: 'integrating-bim-models-with-site-steel-erection',
    code: 'Field note C',
    category: 'Pre-construction',
    readTime: '4 min brief',
    title: 'Integrating 3D BIM models with on-site steel erection',
    excerpt:
      'Bridging digital structural coordination with millimeter-accurate anchor templates on compact lots.',
    statusLabel: 'Demo editorial brief',
    sections: [
      {
        heading: 'Anchor template precision',
        body: 'Shop-drawn steel baseplates rely on cast-in anchor bolts positioned prior to slab pour. Total-station survey verification prevents costly field modification during steel erection.',
      },
      {
        heading: 'Service penetrations coordinated early',
        body: 'Routing HVAC ducts and hydronic risers through pre-engineered beam webs protects ceiling heights without compromising structural stiffness.',
      },
    ],
  },
] as const;

export function getInsightBySlug(slug: string | undefined): InsightArticle | undefined {
  return INSIGHTS_DEMO_DATA.find((item) => item.slug === slug);
}
