# 3D Models Directory (`public/assets/models/`)

Place verified `.glb` or `.gltf` architectural and residential construction models here.

## Naming & Optimization Guidelines
- Use lowercase kebab-case filenames (e.g. `residence-stage-01-foundation.glb`).
- Compress geometry with Draco or Meshopt where appropriate.
- Keep textures power-of-two (`<= 2048px`) in WebP/KTX2 when bundled inside `.glb`.
- Normalize model origin to `(0, 0, 0)` at ground slab level and use real-world metric units (`1 unit = 1 meter`).
