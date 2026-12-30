import os
import math
import bpy

OUT_DIR = r"c:\Users\susha\Desktop\game_godot\models"
os.makedirs(OUT_DIR, exist_ok=True)

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def make_mat(name, rgba, metallic=0.2, roughness=0.25, emission=None, em_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = emission
        bsdf.inputs["Emission Strength"].default_value = em_strength
    return mat

def add_box(name, loc, scale, mat, bevel=0.04, segs=2):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segs
        mod.limit_method = 'ANGLE'
        bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.ops.object.shade_smooth()
    obj.data.materials.append(mat)
    return obj

def add_cyl(name, loc, radius, depth, mat, rot=(math.pi/2, 0, 0), verts=20):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    bpy.ops.object.shade_smooth()
    obj.data.materials.append(mat)
    return obj

def add_wheel(prefix, x, y, z, r, w, tire_mat, rim_mat):
    add_cyl(f"{prefix}_tire", (x, y, z), r, w, tire_mat, rot=(math.pi/2, 0, 0), verts=20)
    add_cyl(f"{prefix}_rim", (x, y, z), r * 0.62, w + 0.02, rim_mat, rot=(math.pi/2, 0, 0), verts=14)

def export_glb(filename):
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        export_yup=True,
        export_apply=True,
    )
    print(f"EXPORTED {filename} ({os.path.getsize(path)//1024} KB)")

# Shared materials creator
def base_mats(body_rgba, accent_rgba=(0.95, 0.95, 0.95, 1.0)):
    return {
        "body": make_mat("BodyPaint", body_rgba, metallic=0.35, roughness=0.20),
        "accent": make_mat("Accent", accent_rgba, metallic=0.20, roughness=0.26),
        "glass": make_mat("Glass", (0.06, 0.14, 0.24, 1.0), metallic=0.88, roughness=0.06),
        "dark": make_mat("DarkTrim", (0.07, 0.09, 0.13, 1.0), metallic=0.22, roughness=0.68),
        "tire": make_mat("RubberTire", (0.06, 0.06, 0.07, 1.0), metallic=0.03, roughness=0.92),
        "chrome": make_mat("Chrome", (0.88, 0.91, 0.95, 1.0), metallic=0.92, roughness=0.14),
        "hl": make_mat("Headlight", (1.0, 0.95, 0.70, 1.0), metallic=0.1, roughness=0.15, emission=(1.0, 0.92, 0.55, 1.0), em_strength=2.5),
        "tl": make_mat("Taillight", (0.95, 0.22, 0.22, 1.0), metallic=0.1, roughness=0.2, emission=(1.0, 0.15, 0.15, 1.0), em_strength=2.0),
        "red_strobe": make_mat("StrobeRed", (1.0, 0.15, 0.15, 1.0), roughness=0.15, emission=(1.0, 0.12, 0.12, 1.0), em_strength=3.0),
        "blue_strobe": make_mat("StrobeBlue", (0.20, 0.50, 1.0, 1.0), roughness=0.15, emission=(0.15, 0.45, 1.0, 1.0), em_strength=3.0),
    }

# NOTE: Blender Z-up -> glTF exports Y-up (Blender X = Godot X length, Blender Y = Godot -Z width, Blender Z = Godot Y height)
def build_sedan():
    clear_scene()
    m = base_mats((0.98, 0.45, 0.08, 1.0))
    add_box("chassis", (0, 0, 0.34), (2.06, 0.74, 0.36), m["body"], bevel=0.07, segs=3)
    add_box("cabin", (-0.06, 0, 0.66), (1.16, 0.64, 0.36), m["body"], bevel=0.08, segs=3)
    add_box("glass_side", (-0.06, 0, 0.66), (0.98, 0.69, 0.22), m["glass"], bevel=0.025, segs=2)
    add_box("glass_fb", (-0.06, 0, 0.66), (1.20, 0.56, 0.22), m["glass"], bevel=0.025, segs=2)
    add_box("bumper_f", (1.03, 0, 0.24), (0.09, 0.72, 0.12), m["chrome"], bevel=0.025)
    add_box("bumper_r", (-1.03, 0, 0.24), (0.09, 0.72, 0.12), m["chrome"], bevel=0.025)
    add_box("grille", (1.045, 0, 0.32), (0.06, 0.38, 0.11), m["dark"], bevel=0.015)
    add_box("hl_l", (1.04, -0.24, 0.38), (0.07, 0.17, 0.09), m["hl"], bevel=0.02)
    add_box("hl_r", (1.04, 0.24, 0.38), (0.07, 0.17, 0.09), m["hl"], bevel=0.02)
    add_box("tl_bar", (-1.04, 0, 0.40), (0.06, 0.60, 0.065), m["tl"], bevel=0.015)
    add_box("mir_l", (0.36, -0.44, 0.54), (0.10, 0.14, 0.075), m["dark"], bevel=0.02)
    add_box("mir_r", (0.36, 0.44, 0.54), (0.10, 0.14, 0.075), m["dark"], bevel=0.02)
    add_box("spoiler", (-0.90, 0, 0.58), (0.16, 0.68, 0.05), m["dark"], bevel=0.015)
    for x in (-0.64, 0.64):
        for y in (-0.36, 0.36):
            add_wheel(f"w_{x}_{y}", x, y, 0.19, 0.19, 0.16, m["tire"], m["chrome"])
    export_glb("car_sedan.glb")

def build_suv():
    clear_scene()
    m = base_mats((0.08, 0.50, 0.24, 1.0))
    add_box("chassis", (0, 0, 0.38), (2.10, 0.78, 0.42), m["body"], bevel=0.07, segs=3)
    add_box("cabin", (-0.12, 0, 0.78), (1.42, 0.72, 0.44), m["body"], bevel=0.07, segs=3)
    add_box("glass_side", (-0.12, 0, 0.78), (1.24, 0.77, 0.26), m["glass"], bevel=0.025)
    add_box("glass_fb", (-0.12, 0, 0.78), (1.46, 0.62, 0.26), m["glass"], bevel=0.025)
    add_box("rack", (-0.14, 0, 1.03), (0.96, 0.56, 0.06), m["chrome"], bevel=0.02)
    add_cyl("spare", (-1.09, 0, 0.52), 0.19, 0.13, m["tire"], rot=(0, math.pi/2, 0), verts=18)
    add_box("bumper_f", (1.05, 0, 0.25), (0.10, 0.76, 0.14), m["dark"], bevel=0.025)
    add_box("hl_l", (1.06, -0.26, 0.42), (0.07, 0.17, 0.11), m["hl"], bevel=0.02)
    add_box("hl_r", (1.06, 0.26, 0.42), (0.07, 0.17, 0.11), m["hl"], bevel=0.02)
    add_box("tl_bar", (-1.06, 0, 0.44), (0.06, 0.64, 0.08), m["tl"], bevel=0.015)
    add_box("mir_l", (0.42, -0.45, 0.62), (0.10, 0.14, 0.08), m["dark"], bevel=0.02)
    add_box("mir_r", (0.42, 0.45, 0.62), (0.10, 0.14, 0.08), m["dark"], bevel=0.02)
    for x in (-0.66, 0.66):
        for y in (-0.38, 0.38):
            add_wheel(f"w_{x}_{y}", x, y, 0.22, 0.22, 0.17, m["tire"], m["chrome"])
    export_glb("car_suv.glb")

def build_auto():
    clear_scene()
    m = base_mats((0.09, 0.64, 0.29, 1.0), (0.98, 0.80, 0.08, 1.0))
    add_box("lower", (-0.06, 0, 0.34), (1.76, 0.68, 0.36), m["body"], bevel=0.06, segs=3)
    add_box("canopy", (-0.18, 0, 0.74), (1.36, 0.66, 0.48), m["accent"], bevel=0.10, segs=3)
    add_box("windshield", (0.52, 0, 0.68), (0.12, 0.56, 0.28), m["glass"], bevel=0.02)
    add_cyl("headlamp", (0.85, 0, 0.36), 0.085, 0.09, m["hl"], rot=(0, math.pi/2, 0), verts=14)
    add_box("bumper_r", (-0.96, 0, 0.26), (0.08, 0.66, 0.08), m["chrome"], bevel=0.02)
    add_wheel("wf", 0.58, 0, 0.16, 0.16, 0.13, m["tire"], m["chrome"])
    add_wheel("wr_l", -0.58, -0.32, 0.16, 0.16, 0.14, m["tire"], m["chrome"])
    add_wheel("wr_r", -0.58, 0.32, 0.16, 0.16, 0.14, m["tire"], m["chrome"])
    export_glb("vehicle_auto.glb")

def build_bus():
    clear_scene()
    m = base_mats((0.86, 0.15, 0.15, 1.0), (0.99, 0.88, 0.28, 1.0))
    add_box("body", (0, 0, 0.72), (3.34, 0.78, 1.04), m["body"], bevel=0.08, segs=3)
    add_box("stripe", (0, 0, 0.52), (3.38, 0.80, 0.12), m["accent"], bevel=0.02)
    add_box("glass_side", (0, 0, 0.90), (3.00, 0.83, 0.34), m["glass"], bevel=0.025)
    add_box("glass_fb", (0, 0, 0.90), (3.38, 0.66, 0.34), m["glass"], bevel=0.025)
    add_box("ac_unit", (0, 0, 1.30), (1.06, 0.50, 0.14), m["chrome"], bevel=0.03)
    add_box("hl_l", (1.68, -0.26, 0.38), (0.08, 0.18, 0.10), m["hl"], bevel=0.02)
    add_box("hl_r", (1.68, 0.26, 0.38), (0.08, 0.18, 0.10), m["hl"], bevel=0.02)
    add_box("tl_bar", (-1.68, 0, 0.42), (0.07, 0.64, 0.10), m["tl"], bevel=0.02)
    add_box("mir_l", (1.60, -0.46, 0.86), (0.10, 0.14, 0.18), m["dark"], bevel=0.02)
    add_box("mir_r", (1.60, 0.46, 0.86), (0.10, 0.14, 0.18), m["dark"], bevel=0.02)
    for x in (-1.04, 1.04):
        for y in (-0.38, 0.38):
            add_wheel(f"w_{x}_{y}", x, y, 0.23, 0.23, 0.18, m["tire"], m["chrome"])
    export_glb("vehicle_bus.glb")

def build_truck():
    clear_scene()
    m = base_mats((0.76, 0.26, 0.05, 1.0), (0.06, 0.65, 0.91, 1.0))
    add_box("cab", (1.05, 0, 0.66), (1.06, 0.76, 0.88), m["body"], bevel=0.07, segs=3)
    add_box("crown", (1.28, 0, 1.18), (0.38, 0.70, 0.24), make_mat("Crown", (0.98, 0.80, 0.08, 1.0), roughness=0.28), bevel=0.04)
    add_box("cab_glass_f", (1.56, 0, 0.80), (0.10, 0.64, 0.30), m["glass"], bevel=0.02)
    add_box("cab_glass_s", (1.16, 0, 0.80), (0.58, 0.80, 0.28), m["glass"], bevel=0.02)
    add_box("cargo", (-0.54, 0, 0.76), (2.06, 0.82, 1.02), m["body"], bevel=0.05, segs=2)
    add_box("tarp", (-0.54, 0, 1.32), (1.98, 0.78, 0.20), m["accent"], bevel=0.08, segs=3)
    add_box("band", (-0.54, 0, 0.56), (2.08, 0.84, 0.12), make_mat("TruckGold", (0.99, 0.88, 0.28, 1.0), roughness=0.3), bevel=0.015)
    add_box("hl_l", (1.59, -0.25, 0.38), (0.07, 0.16, 0.10), m["hl"], bevel=0.02)
    add_box("hl_r", (1.59, 0.25, 0.38), (0.07, 0.16, 0.10), m["hl"], bevel=0.02)
    add_box("tl_bar", (-1.59, 0, 0.40), (0.06, 0.66, 0.09), m["tl"], bevel=0.015)
    for x in (-1.02, 1.02):
        for y in (-0.38, 0.38):
            add_wheel(f"w_{x}_{y}", x, y, 0.23, 0.23, 0.18, m["tire"], m["chrome"])
    export_glb("vehicle_truck.glb")

def build_ambulance():
    clear_scene()
    m = base_mats((0.97, 0.98, 0.99, 1.0), (0.92, 0.18, 0.18, 1.0))
    add_box("body", (0, 0, 0.60), (2.14, 0.76, 0.82), m["body"], bevel=0.07, segs=3)
    add_box("band", (0, 0, 0.44), (2.18, 0.78, 0.13), m["accent"], bevel=0.015)
    add_box("glass_side", (0.62, 0, 0.78), (0.64, 0.81, 0.24), m["glass"], bevel=0.02)
    add_box("glass_front", (1.05, 0, 0.78), (0.10, 0.66, 0.25), m["glass"], bevel=0.02)
    add_box("cross_h", (-0.38, 0, 0.72), (0.34, 0.80, 0.10), m["accent"], bevel=0.015)
    add_box("cross_v", (-0.38, 0, 0.72), (0.10, 0.80, 0.34), m["accent"], bevel=0.015)
    add_box("lb_red", (0.48, -0.15, 1.07), (0.20, 0.24, 0.13), m["red_strobe"], bevel=0.03)
    add_box("lb_blue", (0.48, 0.15, 1.07), (0.20, 0.24, 0.13), m["blue_strobe"], bevel=0.03)
    add_box("hl_l", (1.08, -0.25, 0.36), (0.07, 0.16, 0.10), m["hl"], bevel=0.02)
    add_box("hl_r", (1.08, 0.25, 0.36), (0.07, 0.16, 0.10), m["hl"], bevel=0.02)
    for x in (-0.66, 0.66):
        for y in (-0.37, 0.37):
            add_wheel(f"w_{x}_{y}", x, y, 0.20, 0.20, 0.16, m["tire"], m["chrome"])
    export_glb("vehicle_ambulance.glb")

def build_tractor():
    clear_scene()
    m = base_mats((0.09, 0.64, 0.29, 1.0), (0.98, 0.80, 0.08, 1.0))
    add_box("hood", (0.42, 0, 0.56), (1.02, 0.48, 0.44), m["body"], bevel=0.06, segs=3)
    add_box("cab", (-0.42, 0, 0.78), (0.64, 0.58, 0.54), m["body"], bevel=0.05)
    add_box("roof", (-0.42, 0, 1.24), (0.76, 0.64, 0.07), m["accent"], bevel=0.02)
    add_cyl("exhaust", (0.58, 0.16, 0.96), 0.045, 0.62, m["dark"], rot=(0, 0, 0), verts=10)
    add_wheel("wr_l", -0.44, -0.34, 0.34, 0.34, 0.20, m["tire"], m["accent"])
    add_wheel("wr_r", -0.44, 0.34, 0.34, 0.34, 0.20, m["tire"], m["accent"])
    add_wheel("wf_l", 0.68, -0.26, 0.18, 0.18, 0.13, m["tire"], m["accent"])
    add_wheel("wf_r", 0.68, 0.26, 0.18, 0.18, 0.13, m["tire"], m["accent"])
    export_glb("vehicle_tractor.glb")

if __name__ == "__main__":
    build_sedan()
    build_suv()
    build_auto()
    build_bus()
    build_truck()
    build_ambulance()
    build_tractor()
    print("ALL 7 BLENDER GLB MODELS GENERATED!")
