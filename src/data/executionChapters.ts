import type { ExecutionChapter } from '@/components/motion/PhotoChapters';

/**
 * Sequential architectural field execution chapters powering the sticky `PhotoChapters` moment.
 * Clearly labelled architectural sequence photography paired with real field tolerances.
 */
export const EXECUTION_CHAPTERS: readonly ExecutionChapter[] = [
  {
    code: '01',
    discipline: 'Geotechnical & Substructure',
    title: 'Precision excavation and tied footing cages',
    summary:
      'Bearing strata verification, lean concrete blinding beds, and steel rebar cages checked against structural drawings prior to closure.',
    specNote: 'Tolerance check: +-5 mm starter bar vertical alignment',
    imageSrc: '/assets/images/chapters/ch-01-substructure.jpg',
    imageAlt:
      'Excavated residential building bed with perimeter formwork shutters and tied steel rebar foundation cages in crisp morning daylight',
  },
  {
    code: '02',
    discipline: 'Primary Superstructure',
    title: 'Fair-faced columns and post-tensioned slabs',
    summary:
      'Controlled concrete pours, rigid formwork bracing, and architectural tie-rod alignment forming monolithic cantilevered living volumes.',
    specNote: 'Hold point: total-station plumb and soffit deflection log',
    imageSrc: '/assets/images/chapters/ch-02-concrete-frame.jpg',
    imageAlt:
      'Freshly stripped pale fair-faced concrete structural columns supporting an overhanging concrete slab in bright morning light',
  },
  {
    code: '03',
    discipline: 'Architectural Envelope',
    title: 'Structural glazing seated into acoustic timber',
    summary:
      'Thermally broken aluminum mullions, recessed ceiling tracks, and perimeter weatherproofing flashing installed after frame cure.',
    specNote: 'Joint control: factory-tested drip channels and thermal break lines',
    imageSrc: '/assets/images/chapters/ch-03-enclosure.jpg',
    imageAlt:
      'Black anodized aluminum curtain wall mullions meeting slatted timber ceiling soffit and concrete fascia',
  },
  {
    code: '04',
    discipline: 'Completion & Handover',
    title: 'Quiet concrete courtyards built for decades',
    summary:
      'Balanced hydronic services, architectural joinery tolerances, and full as-built structural documentation prepared for client handover.',
    specNote: 'Commission dossier: full structural & MEP as-built pack',
    imageSrc: '/assets/images/prj-01/courtyard-concrete.jpg',
    imageAlt:
      'Completed two-storey concrete courtyard residence with travertine terrace in clean daylight',
  },
] as const;
