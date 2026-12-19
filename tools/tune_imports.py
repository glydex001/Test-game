#!/usr/bin/env python3
"""Sets how Godot stores the pictures used on 3D things, so the phone keeps them compressed in
graphics memory and blends them smoothly at a distance (mipmaps).

Run after the first `godot --import` (which creates the .import files for the pictures inside
the car models), then run `godot --import` once more."""
import glob, os, re, sys

game = sys.argv[1] if len(sys.argv) > 1 else "game"
LOSSLESS = {"glow.png", "crescent.png", "chequer.png", "noise.png", "girih.png", "logo_plate.png"}


def patch(path, values):
    s = open(path).read()
    o = s
    for k, v in values.items():
        if re.search(r"^%s=.*$" % re.escape(k), s, flags=re.M):
            s = re.sub(r"^%s=.*$" % re.escape(k), "%s=%s" % (k, v), s, flags=re.M)
        else:
            s = s.rstrip("\n") + "\n%s=%s\n" % (k, v)
    if s != o:
        open(path, "w").write(s)
        return 1
    return 0


n = 0
# world pictures
for f in glob.glob(os.path.join(game, "assets/tex/*.import")):
    name = os.path.basename(f)[:-7]
    v = {"mipmaps/generate": "true", "detect_3d/compress_to": "0", "compress/normal_map": "2"}
    if name not in LOSSLESS:
        v.update({"compress/mode": "2", "compress/high_quality": "true"})
    n += patch(f, v)

# pictures that came out of the car models
cars = {}
for f in glob.glob(os.path.join(game, "assets/cars/*.import")):
    name = os.path.basename(f)[:-7]
    if name.endswith(".glb"):
        n += patch(f, {"meshes/create_shadow_meshes": "false", "meshes/generate_lods": "true"})
        continue
    cars.setdefault(name.rsplit("_", 1)[0], []).append(f)
for car, files in cars.items():
    limit = "1024" if len(files) <= 3 else "512"
    for f in files:
        n += patch(f, {"compress/mode": "2", "compress/high_quality": "false", "mipmaps/generate": "true",
                       "detect_3d/compress_to": "0", "compress/normal_map": "2", "process/size_limit": limit})
print("import settings changed:", n)
