# Blender & GLB Asset Specification — "FROM GROUND TO GREATNESS"

This document specifies the 7 modular `.glb` assets required to replace the procedural architectural demo stages inside `src/components/three/stages/`.

## Global Scene & Export Rules
- **Coordinate System:** Y-Up (`+Y` vertical elevation, `+Z` front facade, `+X` right elevation).
- **World Origin:** `(0, 0, 0)` at the center of the plot's finished ground datum (`y = 0`).
- **Units:** Metric (`1.0 Blender unit = 1.0 meter`).
- **House Footprint Bounding Box:** Approximately `8.0m (X) × 6.0m (Z) × 5.6m (Y)` on a `14m × 12m` site plot.
- **Compression:** Export binary `.glb` with Draco geometry compression and WebP/KTX2 textures (`<= 2048px`).
- **Shared Camera Compatibility:** All 7 `.glb` files MUST share identical world origin `(0, 0, 0)` and orientation so progressive visibility transitions and camera focal-length keyframes align seamlessly.

## Required Modular Files (`public/assets/models/`)

| Stage | Filename | Required Mesh Contents |
|---|---|---|
| 01 | `stage-01-empty-land.glb` | Natural terrain plot mesh, corner boundary pegs, elevation contour lines. |
| 02 | `stage-02-excavation.glb` | Cut soil perimeter, excavated foundation trenches, gravel blinding layer, batter boards. |
| 03 | `stage-03-foundation-rebar.glb` | Reinforced concrete footings, steel rebar cage & starter dowels, damp-proof membrane, plinth slab. |
| 04 | `stage-04-structure-frame.glb` | Ground columns, ring beams, central shear/stair core, cantilevered upper concrete slab, upper columns. |
| 05 | `stage-05-walls-roof-windows.glb` | Masonry/brick infill walls, flat/parapet roof slab, thermally broken window mullions & glass panes. |
| 06 | `stage-06-mep-finishing.glb` | Interior electrical/plumbing risers (cutaway-friendly), interior flooring finishes, plaster coats, soffit trim. |
| 07 | `stage-07-completed-house.glb` | Final architectural facade finishes, timber entry, glass terrace balustrade, stone walkways, trees & landscaping. |

## Recommended Camera Keyframe Coordinates
- Stage 01 (Wide Survey): Position `[10.5, 6.2, 10.8]`, Target `[0, 0.5, 0]`, FOV `38°`
- Stage 03 (Substructure): Position `[7.8, 3.8, 8.2]`, Target `[0, 0.4, 0]`, FOV `36°`
- Stage 05 (Superstructure): Position `[-8.4, 4.4, 8.8]`, Target `[0, 1.8, 0]`, FOV `34°`
- Stage 07 (Architectural Hero): Position `[9.2, 3.6, 9.6]`, Target `[0, 1.6, 0]`, FOV `31°`
