export interface DocumentaryCameraKeyframe {
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

export interface DocumentaryStage {
  readonly index: number;
  readonly code: string;
  readonly title: string;
  readonly shortLabel: string;
  readonly discipline: string;
  readonly narrative: string;
  readonly fieldDetails: readonly string[];
  readonly glbPath: string;
  readonly videoPath: string;
  readonly sequenceBasePath: string;
  readonly sequenceFrameCount: number;
  readonly camera: DocumentaryCameraKeyframe;
}

export interface ArchitecturalHotspot {
  readonly id: string;
  readonly label: string;
  readonly position: readonly [number, number, number];
  readonly specification: string;
  readonly focusCamera: DocumentaryCameraKeyframe;
}

export const STAGE_07_HOTSPOTS: readonly ArchitecturalHotspot[] = [
  {
    id: 'foundation',
    label: 'Reinforced Substructure',
    position: [-3.2, -0.1, 2.1],
    specification: 'Engineered strip footings with perimeter drainage and damp-proof plinth.',
    focusCamera: { position: [-6.4, 2.1, 6.2], target: [-2.2, 0.2, 1.5], fov: 30 },
  },
  {
    id: 'cantilever',
    label: 'Cantilevered Floor Plate',
    position: [2.6, 1.8, 2.2],
    specification: 'Post-tensioned concrete slab spanning perimeter steel columns.',
    focusCamera: { position: [7.2, 2.6, 6.8], target: [1.8, 1.7, 1.5], fov: 29 },
  },
  {
    id: 'glazing',
    label: 'Low-E Structural Glazing',
    position: [1.5, 0.9, 2.0],
    specification: 'Thermally broken recessed mullions with solar-control double glazing.',
    focusCamera: { position: [5.2, 1.8, 6.4], target: [1.4, 1.1, 1.8], fov: 28 },
  },
  {
    id: 'roof',
    label: 'Insulated Parapet Roof',
    position: [-1.2, 3.7, 1.6],
    specification: 'Continuous roof insulation capped with Arctic-slate coping trim.',
    focusCamera: { position: [-5.6, 5.2, 7.6], target: [-0.4, 3.2, 0.8], fov: 30 },
  },
] as const;

/**
 * Complete 7-stage narrative and spatial camera choreography for "FROM GROUND TO GREATNESS".
 */
export const DOCUMENTARY_STAGES: readonly DocumentaryStage[] = [
  {
    index: 0,
    code: '01',
    title: 'Empty land',
    shortLabel: 'Empty land',
    discipline: 'Geotechnical survey',
    narrative:
      'Every structure begins with reading the undisturbed site, setting boundary benchmarks and logging natural soil bearing profiles.',
    fieldDetails: [
      'Total-station boundary survey',
      'Borehole soil bearing & finished floor datum (+0.00m)',
    ],
    glbPath: '/assets/models/stage-01-empty-land.glb',
    videoPath: '/assets/videos/stage-01-empty-land.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-01',
    sequenceFrameCount: 24,
    camera: {
      position: [10.6, 6.4, 10.8],
      target: [0, 0.35, 0],
      fov: 38,
    },
  },
  {
    index: 1,
    code: '02',
    title: 'Site preparation and excavation',
    shortLabel: 'Excavation',
    discipline: 'Earthworks & trench layout',
    narrative:
      'Topsoil is cleared, batter boards map footing axes, and foundation trenches are cut onto compacted crushed stone.',
    fieldDetails: [
      'Perimeter batter boards & axis lines',
      'Bearing-depth trench cut & gravel blinding pad',
    ],
    glbPath: '/assets/models/stage-02-excavation.glb',
    videoPath: '/assets/videos/stage-02-excavation.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-02',
    sequenceFrameCount: 24,
    camera: {
      position: [8.8, 5.1, 9.2],
      target: [0, 0.25, 0],
      fov: 37,
    },
  },
  {
    index: 2,
    code: '03',
    title: 'Foundation and reinforcement',
    shortLabel: 'Foundation',
    discipline: 'Substructure & rebar',
    narrative:
      'High-tensile steel reinforcement mats and column starter dowels lock into strip footings before concrete is poured and cured.',
    fieldDetails: [
      'Deformed rebar cages & starter dowels',
      'Monolithic concrete plinth & damp-proof membrane',
    ],
    glbPath: '/assets/models/stage-03-foundation-rebar.glb',
    videoPath: '/assets/videos/stage-03-foundation-rebar.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-03',
    sequenceFrameCount: 24,
    camera: {
      position: [7.6, 3.9, 8.0],
      target: [0, 0.45, 0],
      fov: 35.5,
    },
  },
  {
    index: 3,
    code: '04',
    title: 'Columns, beams and concrete slabs',
    shortLabel: 'Structure',
    discipline: 'Primary superstructure',
    narrative:
      'Vertical structural columns, perimeter ring beams, and the cantilevered upper concrete slab rise around a central shear core.',
    fieldDetails: [
      'Ground & upper structural column grid',
      'Cast-in-place shear core & cantilevered floor plate',
    ],
    glbPath: '/assets/models/stage-04-structure-frame.glb',
    videoPath: '/assets/videos/stage-04-structure-frame.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-04',
    sequenceFrameCount: 24,
    camera: {
      position: [-8.2, 4.5, 8.8],
      target: [0, 1.75, 0],
      fov: 34.5,
    },
  },
  {
    index: 4,
    code: '05',
    title: 'Brick walls, roof and windows',
    shortLabel: 'Enclosure',
    discipline: 'Masonry, roof & glazing',
    narrative:
      'Masonry infill walls, the insulated parapet roof deck, and thermally broken window mullions enclose the residence.',
    fieldDetails: [
      'Structural masonry infill & lintel bearings',
      'Parapet roof deck & recessed low-E glazing',
    ],
    glbPath: '/assets/models/stage-05-walls-roof-windows.glb',
    videoPath: '/assets/videos/stage-05-walls-roof-windows.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-05',
    sequenceFrameCount: 24,
    camera: {
      position: [-6.8, 3.6, 9.8],
      target: [0, 1.85, 0],
      fov: 33,
    },
  },
  {
    index: 5,
    code: '06',
    title: 'Electrical, plumbing, flooring and finishing',
    shortLabel: 'Finishing',
    discipline: 'MEP & interior fit-out',
    narrative:
      'Concealed electrical conduits, pressurized plumbing manifolds, lime-plaster renders, and stone flooring complete the interior core.',
    fieldDetails: [
      'Pressure-tested risers & concealed electrical conduits',
      'Mineral plaster finish & precision stone flooring',
    ],
    glbPath: '/assets/models/stage-06-mep-finishing.glb',
    videoPath: '/assets/videos/stage-06-mep-finishing.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-06',
    sequenceFrameCount: 24,
    camera: {
      position: [6.4, 3.1, 8.9],
      target: [0, 1.65, 0],
      fov: 32,
    },
  },
  {
    index: 6,
    code: '07',
    title: 'Completed house, exterior and landscaping',
    shortLabel: 'Completed',
    discipline: 'Architectural handover',
    narrative:
      'Glass terrace balustrades, timber entry steps, stone courtyard walkways, and architectural planting unite structure with landscape.',
    fieldDetails: [
      'Frameless terrace balustrade & timber entry',
      'Permeable stone court, reflection pool & native planting',
    ],
    glbPath: '/assets/models/stage-07-completed-house.glb',
    videoPath: '/assets/videos/stage-07-completed-house.mp4',
    sequenceBasePath: '/assets/images/sequences/stage-07',
    sequenceFrameCount: 24,
    camera: {
      position: [9.4, 3.7, 9.8],
      target: [0, 1.55, 0],
      fov: 31,
    },
  },
] as const;

export const TOTAL_DOCUMENTARY_STAGES = DOCUMENTARY_STAGES.length;

export function resolveStageState(globalProgress: number): {
  clampedProgress: number;
  activeIndex: number;
  localProgress: number;
} {
  const clamped = Math.min(1, Math.max(0, globalProgress));
  const scaled = clamped * TOTAL_DOCUMENTARY_STAGES;
  const activeIndex = Math.min(TOTAL_DOCUMENTARY_STAGES - 1, Math.floor(scaled));
  const stageSpan = 1 / TOTAL_DOCUMENTARY_STAGES;
  const stageStart = activeIndex * stageSpan;
  const localProgress = Math.min(1, Math.max(0, (clamped - stageStart) / stageSpan));

  return {
    clampedProgress: clamped,
    activeIndex,
    localProgress,
  };
}
