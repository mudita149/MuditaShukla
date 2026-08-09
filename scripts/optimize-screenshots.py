from PIL import Image
import os

d = "public/projects"
for f in os.listdir(d):
    if not f.endswith(".png"):
        continue
    path = os.path.join(d, f)
    img = Image.open(path).convert("RGB")
    out = path.replace(".png", ".jpg")
    img.save(out, "JPEG", quality=82, optimize=True)
    os.remove(path)
    print(out, os.path.getsize(out), "bytes")
