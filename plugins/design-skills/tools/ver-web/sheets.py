"""Builds contact sheets (4 columns x 3 rows) labelled with each frame's second.
Usage: sheets.py <frames_dir> <output_dir> <fps>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont

src, out, fps = sys.argv[1], sys.argv[2], float(sys.argv[3])
os.makedirs(out, exist_ok=True)
frames = sorted(f for f in os.listdir(src) if f.endswith('.png'))
COLS, ROWS, M = 4, 3, 6
font = None
for name in ('Helvetica.ttc', 'DejaVuSans.ttf', 'Arial.ttf', 'LiberationSans-Regular.ttf'):
    try:
        font = ImageFont.truetype(name, 18)
        break
    except OSError:
        pass
if font is None:
    font = ImageFont.load_default()
for h in range(0, len(frames), COLS * ROWS):
    group = frames[h:h + COLS * ROWS]
    w, height = Image.open(os.path.join(src, group[0])).size
    sheet = Image.new('RGB', (COLS * (w + M) + M, ROWS * (height + M) + M), (40, 40, 40))
    for i, f in enumerate(group):
        im = Image.open(os.path.join(src, f)).convert('RGB')
        d = ImageDraw.Draw(im)
        d.rectangle((0, 0, 78, 26), fill=(0, 0, 0))
        d.text((6, 3), f'{(h + i) / fps:.2f} s', fill=(255, 255, 255), font=font)
        sheet.paste(im, (M + (i % COLS) * (w + M), M + (i // COLS) * (height + M)))
    sheet.save(os.path.join(out, f'sheet-{h // (COLS * ROWS) + 1:02d}.png'), optimize=True)
print(len(frames), 'frames')
