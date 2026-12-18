# Turns the homepage photo into ASCII art: python3 scripts/make-ascii.py
from PIL import Image, ImageOps

COLS = 220
RAMP = "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. "  # dark to light
img = ImageOps.autocontrast(Image.open("public/images/me.jpg").convert("L"))
rows = round(COLS * img.height / img.width * 0.6)  # monospace characters are ~0.6 as wide as tall
img = img.resize((COLS, rows))

def write(path, ramp):
    lines = ["".join(ramp[img.getpixel((x, y)) * len(ramp) // 256] for x in range(COLS)) for y in range(rows)]
    open(path, "w").write("\n".join(line.rstrip() for line in lines) + "\n")

write("src/data/portrait.txt", RAMP)  # dark text on light
write("src/data/portrait-dark.txt", RAMP[::-1])  # light text on dark
