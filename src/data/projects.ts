import type { BlueprintVariant } from '@/components/ui/ArchitecturalDrawing';

export interface DemoProjectCommission {
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly typology: string;
  readonly locationLabel: string;
  readonly statusLabel: string;
  readonly imageSrc: string;
  readonly blueprintVariant: BlueprintVariant;
  readonly summary: string;
  readonly structuralScope: string;
  readonly specifications: readonly { readonly label: string; readonly value: string }[];
  readonly phases: readonly { readonly stage: string; readonly note: string }[];
}

/**
 * Clearly labelled demo project blueprints used until verified client builds are uploaded to Supabase.
 * Deliberately excludes fabricated square-footage claims, fake dates, or invented client names.
 */
export const DEMO_PROJECT_COMMISSIONS: readonly DemoProjectCommission[] = [
  {
    slug: 'courtyard-concrete-residence-demo',
    code: 'PRJ-01',
    title: 'Courtyard Concrete Residence',
    typology: 'Private Residence (Demo Blueprint)',
    locationLabel: 'Location Pending Client Verification',
    statusLabel: 'DEMO BLUEPRINT · AWAITING CLIENT PHOTOS',
    imageSrc: '/assets/images/prj-01/courtyard-concrete.jpg',
    blueprintVariant: 'elevation',
    summary:
      'Architectural commission slot illustrating a two-level courtyard residence with ground-floor structural glazing and a cantilevered upper bedroom volume.',
    structuralScope:
      'Reinforced strip footings, cast-in-place shear core, and slim-profile perimeter steel columns.',
    specifications: [
      { label: 'Record Status', value: 'Demo Blueprint (Unverified)' },
      { label: 'Primary Structure', value: 'Reinforced Concrete + Steel Frame' },
      { label: 'Envelope System', value: 'Recessed Glazing & Mineral Plaster' },
      { label: 'Media Asset Slot', value: '/public/assets/images/prj-01/' },
    ],
    phases: [
      { stage: '01 Substructure', note: 'Perimeter footing excavation and damp-proofed ground slab.' },
      { stage: '02 Frame', note: 'Steel column grid alignment and shear wall pour.' },
      { stage: '03 Enclosure', note: 'Thermally broken curtain glazing and parapet coping.' },
    ],
  },
  {
    slug: 'cantilevered-hillside-pavilion-demo',
    code: 'PRJ-02',
    title: 'Cantilevered Hillside Pavilion',
    typology: 'Sloped-Site Residence (Demo Blueprint)',
    locationLabel: 'Location Pending Client Verification',
    statusLabel: 'DEMO BLUEPRINT · AWAITING CLIENT PHOTOS',
    imageSrc: '/assets/images/prj-02/cantilevered-hillside.jpg',
    blueprintVariant: 'section',
    summary:
      'Architectural commission slot demonstrating stepped retaining foundations and an elevated terrace deck anchored into sloped terrain.',
    structuralScope:
      'Deep pier foundations, stepped concrete retaining walls, and post-tensioned cantilever slab.',
    specifications: [
      { label: 'Record Status', value: 'Demo Blueprint (Unverified)' },
      { label: 'Primary Structure', value: 'Anchored Retaining Walls + Cantilever Slab' },
      { label: 'Site Condition', value: 'Stepped Grade / Sloped Profile' },
      { label: 'Media Asset Slot', value: '/public/assets/images/prj-02/' },
    ],
    phases: [
      { stage: '01 Retention', note: 'Piled retaining system and subsurface drainage channels.' },
      { stage: '02 Cantilever', note: 'Formwork shoring and post-tensioned deck pour.' },
      { stage: '03 Glazing', note: 'Full-height structural glass balustrade and roof soffit.' },
    ],
  },
  {
    slug: 'timber-steel-hybrid-studio-demo',
    code: 'PRJ-03',
    title: 'Timber–Steel Hybrid Studio',
    typology: 'Architectural Workspace (Demo Blueprint)',
    locationLabel: 'Location Pending Client Verification',
    statusLabel: 'DEMO BLUEPRINT · AWAITING CLIENT PHOTOS',
    imageSrc: '/assets/images/prj-03/timber-steel-studio.jpg',
    blueprintVariant: 'structural-grid',
    summary:
      'Architectural commission slot showcasing modular structural bays combining exposed steel trusses with prefabricated timber deck panels.',
    structuralScope:
      'Modular pad footings, bolted steel portal frames, and acoustic timber ceiling cassettes.',
    specifications: [
      { label: 'Record Status', value: 'Demo Blueprint (Unverified)' },
      { label: 'Primary Structure', value: 'Bolted Steel Grid + Timber Decking' },
      { label: 'Assembly Method', value: 'Prefabricated Bay Sequencing' },
      { label: 'Media Asset Slot', value: '/public/assets/images/prj-03/' },
    ],
    phases: [
      { stage: '01 Datum Pad', note: 'Precision anchor-bolt templates set into concrete pads.' },
      { stage: '02 Portal Erection', note: 'Craned primary steel bents and lateral rod bracing.' },
      { stage: '03 Timber Infill', note: 'Acoustic deck cassettes and standing-seam roof assembly.' },
    ],
  },
  {
    slug: 'adaptive-masonry-shell-demo',
    code: 'PRJ-04',
    title: 'Adaptive Masonry Shell',
    typology: 'Structural Renovation (Demo Blueprint)',
    locationLabel: 'Location Pending Client Verification',
    statusLabel: 'DEMO BLUEPRINT · AWAITING CLIENT PHOTOS',
    imageSrc: '/assets/images/prj-04/adaptive-masonry.jpg',
    blueprintVariant: 'site-plan',
    summary:
      'Architectural commission slot depicting the structural stabilization and modern interior insertion within an existing load-bearing masonry building.',
    structuralScope:
      'Needle-beam shoring, underpinned perimeter footings, and independent interior steel frame.',
    specifications: [
      { label: 'Record Status', value: 'Demo Blueprint (Unverified)' },
      { label: 'Primary Structure', value: 'Stabilized Masonry + New Steel Core' },
      { label: 'Intervention Type', value: 'Adaptive Reuse & Thermal Retrofit' },
      { label: 'Media Asset Slot', value: '/public/assets/images/prj-04/' },
    ],
    phases: [
      { stage: '01 Stabilization', note: 'Temporary facade retention and sequential underpinning.' },
      { stage: '02 Core Insertion', note: 'New internal slab and vertical circulation shaft.' },
      { stage: '03 Detailing', note: 'Breathable lime-mineral finishes and steel window frames.' },
    ],
  },
] as const;

export function getDemoProjectBySlug(slug: string | undefined): DemoProjectCommission | undefined {
  return DEMO_PROJECT_COMMISSIONS.find((item) => item.slug === slug);
}
