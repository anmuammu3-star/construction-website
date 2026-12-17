"""
SAKRIC CONSTRUCTION — Blender Architectural House Generator & GLB Exporter
Compatible with Blender 3.6 LTS and Blender 4.x.

Generates a modern contemporary two-storey residential house composed of
16 separately named modular objects parented to `SAKRIC_RESIDENCE_ROOT`,
with PBR Principled BSDF materials calibrated for neutral daylight rendering,
and exports to `public/assets/models/sakric-residence.glb`.

Usage (headless):
  blender --background --python blender/build_sakric_residence.py
"""

import os
import math
import bpy
import bmesh


OUTPUT_REL_PATH = os.path.join("public", "assets", "models", "sakric-residence.glb")


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def ensure_collection(name):
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def make_pbr_material(name, base_color, roughness=0.75, metallic=0.0, transmission=0.0, alpha=1.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if transmission > 0.0:
            if "Transmission Weight" in bsdf.inputs:
                bsdf.inputs["Transmission Weight"].default_value = transmission
            elif "Transmission" in bsdf.inputs:
                bsdf.inputs["Transmission"].default_value = transmission
        if alpha < 1.0 and "Alpha" in bsdf.inputs:
            bsdf.inputs["Alpha"].default_value = alpha
            mat.blend_method = "BLEND" if hasattr(mat, "blend_method") else "OPAQUE"
    return mat


def create_box_mesh(bm, center, size):
    """Adds an axis-aligned box into the given bmesh."""
    cx, cy, cz = center
    sx, sy, sz = size
    mat = (
        mathutils_translation(cx, cy, cz)
        @ mathutils_scale_xyz(sx, sy, sz)
    )
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def mathutils_translation(x, y, z):
    from mathutils import Matrix
    return Matrix.Translation((x, y, z))


def mathutils_scale_xyz(sx, sy, sz):
    from mathutils import Matrix
    return Matrix.Diagonal((sx, sy, sz, 1.0))


def finalize_bmesh_object(name, bm, collection, material, parent):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(material)
    collection.objects.link(obj)
    obj.parent = parent
    return obj


def build_materials():
    return {
        "grass": make_pbr_material("MAT_Terrain_Grass", (0.48, 0.55, 0.46), roughness=0.92),
        "soil": make_pbr_material("MAT_Excavation_Soil", (0.44, 0.39, 0.33), roughness=0.96),
        "concrete_footing": make_pbr_material("MAT_Concrete_Substructure", (0.56, 0.57, 0.55), roughness=0.88),
        "concrete_slab": make_pbr_material("MAT_Concrete_Architectural", (0.78, 0.78, 0.75), roughness=0.82),
        "rebar": make_pbr_material("MAT_Steel_Rebar", (0.24, 0.27, 0.31), roughness=0.45, metallic=0.85),
        "slate_steel": make_pbr_material("MAT_Slate_Structural_Steel", (0.20, 0.31, 0.41), roughness=0.38, metallic=0.65),
        "brick": make_pbr_material("MAT_Masonry_Brick", (0.64, 0.56, 0.50), roughness=0.86),
        "plaster": make_pbr_material("MAT_Exterior_Plaster", (0.93, 0.93, 0.90), roughness=0.72),
        "timber": make_pbr_material("MAT_Architectural_Timber", (0.48, 0.35, 0.24), roughness=0.66),
        "glazing": make_pbr_material("MAT_Architectural_Glazing", (0.76, 0.85, 0.92), roughness=0.06, metallic=0.05, transmission=0.65, alpha=0.45),
        "interior_floor": make_pbr_material("MAT_Interior_Stone", (0.85, 0.84, 0.80), roughness=0.58),
        "foliage": make_pbr_material("MAT_Landscape_Foliage", (0.31, 0.42, 0.33), roughness=0.84),
    }


def build_sakric_house():
    reset_scene()
    col = ensure_collection("SAKRIC_RESIDENCE")
    mats = build_materials()

    root = bpy.data.objects.new("SAKRIC_RESIDENCE_ROOT", None)
    col.objects.link(root)

    # Note: Blender uses Z-up; glTF exporter with export_yup=True converts Z-up -> Y-up cleanly.

    # 01_Terrain (16m x 14m lot)
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, 0.0, -0.25), (16.0, 14.0, 0.5))
    finalize_bmesh_object("01_Terrain", bm, col, mats["grass"], root)

    # 02_Excavation (trench footprint & blinding gravel bed)
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, 0.0, 0.02), (9.4, 7.2, 0.06))
    create_box_mesh(bm, (-4.9, 0.0, 0.08), (0.5, 7.4, 0.16))
    create_box_mesh(bm, (4.9, 0.0, 0.08), (0.5, 7.4, 0.16))
    finalize_bmesh_object("02_Excavation", bm, col, mats["soil"], root)

    # 03_Footings (8 isolated pad footings)
    bm = bmesh.new()
    grid_xy = [(-3.6, -2.4), (0.0, -2.4), (3.6, -2.4), (-3.6, 2.4), (0.0, 2.4), (3.6, 2.4)]
    for x, y in grid_xy:
        create_box_mesh(bm, (x, y, 0.14), (1.0, 1.0, 0.24))
    finalize_bmesh_object("03_Footings", bm, col, mats["concrete_footing"], root)

    # 04_Foundation_Beams (perimeter grade beams)
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, -2.4, 0.30), (7.6, 0.36, 0.30))
    create_box_mesh(bm, (0.0, 2.4, 0.30), (7.6, 0.36, 0.30))
    create_box_mesh(bm, (-3.6, 0.0, 0.30), (0.36, 4.8, 0.30))
    create_box_mesh(bm, (3.6, 0.0, 0.30), (0.36, 4.8, 0.30))
    finalize_bmesh_object("04_Foundation_Beams", bm, col, mats["concrete_footing"], root)

    # 05_Reinforcement (slab rebar mat + column starter dowels)
    bm = bmesh.new()
    for x in [-3.0, -2.0, -1.0, 0.0, 1.0, 2.0, 3.0]:
        create_box_mesh(bm, (x, 0.0, 0.42), (0.03, 4.6, 0.03))
    for y in [-2.0, -1.0, 0.0, 1.0, 2.0]:
        create_box_mesh(bm, (0.0, y, 0.44), (7.0, 0.03, 0.03))
    for x, y in grid_xy:
        for dx, dy in [(-0.08, -0.08), (0.08, -0.08), (-0.08, 0.08), (0.08, 0.08)]:
            create_box_mesh(bm, (x + dx, y + dy, 0.65), (0.025, 0.025, 0.7))
    finalize_bmesh_object("05_Reinforcement", bm, col, mats["rebar"], root)

    # 06_Ground_Floor_Columns
    bm = bmesh.new()
    for x, y in grid_xy:
        create_box_mesh(bm, (x, y, 1.85), (0.28, 0.28, 2.7))
    finalize_bmesh_object("06_Ground_Floor_Columns", bm, col, mats["slate_steel"], root)

    # 07_Ground_Floor_Beams
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, -2.4, 3.12), (7.48, 0.28, 0.32))
    create_box_mesh(bm, (0.0, 2.4, 3.12), (7.48, 0.28, 0.32))
    create_box_mesh(bm, (-3.6, 0.0, 3.12), (0.28, 4.8, 0.32))
    create_box_mesh(bm, (3.6, 0.0, 3.12), (0.28, 4.8, 0.32))
    finalize_bmesh_object("07_Ground_Floor_Beams", bm, col, mats["slate_steel"], root)

    # 08_Ground_Floor_Slab
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, 0.0, 0.45), (7.8, 5.4, 0.16))
    finalize_bmesh_object("08_Ground_Floor_Slab", bm, col, mats["concrete_slab"], root)

    # 09_Brick_Walls (ground + upper structural infill enclosures)
    bm = bmesh.new()
    create_box_mesh(bm, (-3.6, 0.0, 1.85), (0.24, 4.5, 2.6))
    create_box_mesh(bm, (-1.6, -2.4, 1.85), (3.8, 0.24, 2.6))
    create_box_mesh(bm, (-1.5, 2.4, 4.75), (4.0, 0.24, 2.7))
    create_box_mesh(bm, (0.4, -2.4, 4.75), (7.2, 0.24, 2.7))
    create_box_mesh(bm, (3.6, -0.4, 4.75), (0.24, 3.8, 2.7))
    finalize_bmesh_object("09_Brick_Walls", bm, col, mats["brick"], root)

    # 10_Upper_Floor_Columns
    bm = bmesh.new()
    for x, y in grid_xy:
        create_box_mesh(bm, (x, y, 4.80), (0.24, 0.24, 2.8))
    finalize_bmesh_object("10_Upper_Floor_Columns", bm, col, mats["slate_steel"], root)

    # 11_Upper_Floor_Slab (cantilevered terrace overhang)
    bm = bmesh.new()
    create_box_mesh(bm, (0.35, 0.25, 3.35), (8.6, 5.9, 0.22))
    finalize_bmesh_object("11_Upper_Floor_Slab", bm, col, mats["concrete_slab"], root)

    # 12_Roof_Structure (flat parapet roof + slate coping)
    bm = bmesh.new()
    create_box_mesh(bm, (0.35, 0.25, 6.28), (8.8, 6.1, 0.24))
    create_box_mesh(bm, (0.35, 0.25, 6.44), (8.86, 6.16, 0.08))
    finalize_bmesh_object("12_Roof_Structure", bm, col, mats["concrete_slab"], root)

    # 13_Windows_Doors
    bm = bmesh.new()
    create_box_mesh(bm, (1.6, 2.38, 1.80), (3.4, 0.06, 2.4))
    create_box_mesh(bm, (2.0, 2.40, 4.72), (2.8, 0.06, 2.3))
    create_box_mesh(bm, (-0.8, 2.38, 1.65), (1.05, 0.08, 2.25))
    finalize_bmesh_object("13_Windows_Doors", bm, col, mats["glazing"], root)

    # 14_Exterior_Finishing (architectural plaster cladding + timber louvers)
    bm = bmesh.new()
    create_box_mesh(bm, (-1.5, 2.53, 4.75), (4.04, 0.04, 2.74))
    create_box_mesh(bm, (-3.73, 0.0, 1.85), (0.04, 4.54, 2.64))
    for x in [-3.1, -2.85, -2.6, -2.35]:
        create_box_mesh(bm, (x, 2.42, 1.85), (0.07, 0.14, 2.56))
    finalize_bmesh_object("14_Exterior_Finishing", bm, col, mats["plaster"], root)

    # 15_Interior_Elements (interior stone floor & central stair core)
    bm = bmesh.new()
    create_box_mesh(bm, (0.0, 0.0, 0.55), (7.3, 4.7, 0.04))
    create_box_mesh(bm, (-1.6, -0.6, 1.85), (1.4, 1.8, 2.6))
    finalize_bmesh_object("15_Interior_Elements", bm, col, mats["interior_floor"], root)

    # 16_Landscape_Vegetation (courtyard stone steps + geometric trees)
    bm = bmesh.new()
    create_box_mesh(bm, (-0.8, 3.2, 0.25), (1.6, 0.9, 0.14))
    create_box_mesh(bm, (-0.8, 4.2, 0.14), (1.4, 0.9, 0.08))
    for tx, ty in [(-5.6, 3.4), (5.8, -2.8), (5.5, 3.6)]:
        create_box_mesh(bm, (tx, ty, 0.75), (0.18, 0.18, 1.5))
        bmesh.ops.create_icosphere(
            bm,
            subdivisions=2,
            radius=0.95,
            matrix=mathutils_translation(tx, ty, 2.0),
        )
    finalize_bmesh_object("16_Landscape_Vegetation", bm, col, mats["foliage"], root)

    # Export GLB
    output_abs = os.path.abspath(OUTPUT_REL_PATH)
    os.makedirs(os.path.dirname(output_abs), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=output_abs,
        export_format="GLB",
        use_selection=False,
        export_apply=True,
        export_yup=True,
    )
    print(f"Exported SAKRIC residence GLB to: {output_abs}")


if __name__ == "__main__":
    build_sakric_house()
