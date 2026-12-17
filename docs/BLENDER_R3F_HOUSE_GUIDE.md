# SAKRIC CONSTRUCTION — 16-Object Blender GLB & R3F Progressive Animation Guide

## 1. Current Asset Generation Status
> **Important:** Blender (`blender.exe`) is **not installed** on this workstation, so `public/assets/models/sakric-residence.glb` has **not** yet been compiled/exported.  
> Once Blender 3.6 LTS or 4.x is installed, execute the provided generator script:
>
> ```bash
> blender --background --python blender/build_sakric_residence.py
> ```
>
> This exports `public/assets/models/sakric-residence.glb` directly with all 16 modular objects, metric dimensions, Y-up coordinates, and PBR `Principled BSDF` materials.

---

## 2. Documented Object Hierarchy (`SAKRIC_RESIDENCE_ROOT`)

Every object is named explicitly so React Three Fiber (`GlbResidenceBridge.tsx`) can look up `scene.getObjectByName(name)` and animate visibility, vertical erection, or scale independently.

| # | Exact GLB Object Name | Documentary Stage | Stage Window (`0..1`) | Progressive Animation Behavior |
|---|---|---|---|---|
| 1 | `01_Terrain` | Stage 01 — Empty Land | `0.00 – 1.00` | Always visible baseline site parcel |
| 2 | `02_Excavation` | Stage 02 — Site Prep & Excavation | `0.12 – 0.26` | Scales X/Z outward from footprint center |
| 3 | `03_Footings` | Stage 03 — Foundation & Rebar | `0.24 – 0.34` | Emerges vertically (`scale.y` 0 → 1) |
| 4 | `04_Foundation_Beams` | Stage 03 — Foundation & Rebar | `0.28 – 0.38` | Emerges vertically (`scale.y` 0 → 1) |
| 5 | `05_Reinforcement` | Stage 03 — Foundation & Rebar | `0.25 – 0.44` | Visible during rebar phase; hidden once `08_Ground_Floor_Slab` pours over |
| 6 | `06_Ground_Floor_Columns` | Stage 04 — Columns, Beams & Slabs | `0.40 – 0.50` | Rises from ground slab (`scale.y` 0 → 1) |
| 7 | `07_Ground_Floor_Beams` | Stage 04 — Columns, Beams & Slabs | `0.46 – 0.53` | Reveals after columns lock in |
| 8 | `08_Ground_Floor_Slab` | Stage 03/04 — Plinth & Floor | `0.34 – 0.44` | Casts horizontally across foundation beams |
| 9 | `09_Brick_Walls` | Stage 05 — Brick Walls, Roof & Windows | `0.56 – 0.67` | Courses rise upward (`scale.y` 0 → 1) |
| 10 | `10_Upper_Floor_Columns` | Stage 04 — Columns, Beams & Slabs | `0.51 – 0.59` | Rises above cantilevered slab |
| 11 | `11_Upper_Floor_Slab` | Stage 04 — Columns, Beams & Slabs | `0.47 – 0.56` | Scales outward across ground beams |
| 12 | `12_Roof_Structure` | Stage 05 — Brick Walls, Roof & Windows | `0.62 – 0.72` | Scales outward across upper columns |
| 13 | `13_Windows_Doors` | Stage 05 — Brick Walls, Roof & Windows | `0.66 – 0.75` | Slides into window & entry openings |
| 14 | `14_Exterior_Finishing` | Stage 06 — MEP, Flooring & Finishing | `0.73 – 0.86` | Plaster cladding & louvers reveal over masonry |
| 15 | `15_Interior_Elements` | Stage 06 — MEP, Flooring & Finishing | `0.71 – 0.85` | Interior stone flooring & core reveal |
| 16 | `16_Landscape_Vegetation` | Stage 07 — Completed House & Landscaping | `0.86 – 0.98` | Courtyard stone steps & trees grow into place |

---

## 3. Optional Draco Optimization Post-Export
After exporting from Blender, run `gltf-transform` to further compress meshes and resize textures to `<= 2048px`:

```bash
npx @gltf-transform/cli optimize public/assets/models/sakric-residence.glb public/assets/models/sakric-residence.glb --compress draco --texture-compress webp --texture-size 2048
```
