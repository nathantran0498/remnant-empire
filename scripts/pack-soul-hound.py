"""Pack the generated 6x6 soul-hound poses with a stable paw/ground anchor.
Usage: python scripts/pack-soul-hound.py SOURCE.png
The generated original remains outside the game package.
"""
import json
import re
import statistics
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
CELL, BASELINE = 176, 164
image = Image.open(sys.argv[1]).convert('RGBA')
if image.getchannel('A').getextrema()[0] > 0:
    raise ValueError('The source needs real transparency')
# Extract the 36 separate painted bodies before tiling. Generation gutters are
# intentionally not assumed to be exact: neighbouring heads/limbs must never
# leak into a pose, and a long claw must not get cut at a nominal grid edge.
import numpy as np
from scipy.ndimage import label, find_objects, distance_transform_edt
rgba = np.array(image)
labels, _ = label(rgba[:, :, 3] >= 100)
sizes = np.bincount(labels.ravel()); sizes[0] = 0
main = sorted((i for i in range(1, len(sizes)) if sizes[i] > 5000),
              key=lambda i: i)
if len(main) != 36:
    raise ValueError(f'Expected 36 separate painted poses, found {len(main)}')
boxes = find_objects(labels)
# Sort six bodies in each authored row; each pose keeps its column registration.
ordered = []
for row in range(6):
    ordered.extend(sorted(main[row*6:row*6+6], key=lambda i: boxes[i-1][1].start))
core = np.where(np.isin(labels, main), labels, 0)
distance, indices = distance_transform_edt(core == 0, return_indices=True)
nearest = core[tuple(indices)]
pieces = []
for i, own in enumerate(ordered):
    ys, xs = boxes[own-1]
    l, t = max(0, xs.start-10), max(0, ys.start-10)
    r, b = min(image.width, xs.stop+10), min(image.height, ys.stop+10)
    pixels = rgba[t:b,l:r].copy()
    pixels[:, :, 3][(nearest[t:b,l:r] != own) | (distance[t:b,l:r] > 10)] = 0
    pieces.append((Image.fromarray(pixels), (l,t,r,b), ys.stop))
scale = min((CELL-14) / max(p.width for p, _, _ in pieces),
            (BASELINE-4) / max(p.height for p, _, _ in pieces))
atlas = Image.new('RGBA', (CELL*6, CELL*6))
rects, heights = [], []
for i, (piece, bounds, foot) in enumerate(pieces):
    l,t,r,b = bounds
    resized = piece.resize((round(piece.width*scale),round(piece.height*scale)),Image.Resampling.LANCZOS)
    center = (i%6+.5)*image.width/6
    left, top = round(CELL/2+(l-center)*scale), BASELINE-round((foot-t)*scale)
    cell = Image.new('RGBA',(CELL,CELL));cell.alpha_composite(resized,(left,top))
    cell.putalpha(cell.getchannel('A').point(lambda a: 0 if a < 16 else a))
    box = cell.getchannel('A').point(lambda a: 255 if a >= 64 else 0).getbbox()
    x,y = i%6*CELL,i//6*CELL
    atlas.alpha_composite(cell,(x,y))
    pl,pt,pr,pb = box
    # Renderer uses the actual grounded alpha edge, not the texture-cell border.
    rects.append([x+pl,y+pt,pr-pl,pb-pt,x,y+pb-BASELINE,CELL,CELL])
    if i<6:
        heights.append(pb-pt)
out = ROOT / 'dist/assets/actor-summon-soulHound.webp'
atlas.save(out, 'WEBP', quality=90, method=6, alpha_quality=100)
sheet = dict(width=atlas.width,height=atlas.height,cols=6,rows=6,baseline=BASELINE,
             bodyHeight=round(statistics.median(heights)),rects=rects)
module = ROOT / 'dist/forest-motion.js'
s = module.read_text()
manifest = '/* HOUND_SHEET_START */'+json.dumps(sheet,separators=(',',':'))+'/* HOUND_SHEET_END */'
if '/* HOUND_SHEET_START */' in s:
    s = re.sub(r'/\* HOUND_SHEET_START \*/.*?/\* HOUND_SHEET_END \*/',manifest,s,flags=re.S)
else:
    s = s.replace('const PACKS=[', 'const HOUND_SHEET='+manifest+';\nconst PACKS=[{region:\'summon\',SHEETS:{soulHound:HOUND_SHEET},CLIPS:{soulHound:{names:[\'idle\',\'walk\',\'claw\',\'sweep\',\'pounce\',\'stagger\'],pace:1.05,idleMs:180,skills:{attack:2,\'samaira-commanded-pounce\':4,\'samaira-hound-landing\':4,\'samaira-cross-pounce\':4},actions:{claw:2,slash:3,cleave:3,pounce:4,guard:5}}}},')
module.write_text(s)
metadata_file = ROOT / 'dist/actor-atlas.json'
text = metadata_file.read_text().rstrip()
text = re.sub(r',\n  \"summon-soulHound\":.*?\n}', '\n}', text, flags=re.S)
metadata_file.write_text(text[:-1].rstrip()+',\n  \"summon-soulHound\": '+json.dumps(sheet,separators=(',',':'))+'\n}\n')
print(f'{out.name}: 36 poses, {out.stat().st_size:,} bytes, baseline {BASELINE}, bodyHeight {sheet["bodyHeight"]}')
