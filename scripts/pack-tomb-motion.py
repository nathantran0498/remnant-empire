"""Pack transparent action, reaction and archaeologist sheets into six-frame rows.

Pass a JSON mapping each actor ID plus hit and stun to a source image path.
The two reaction sheets have one row per enemy, in the order below.
"""
from pathlib import Path
import json
import re
import statistics
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1] / 'dist'
TYPES = ['tombDigger', 'tombMage', 'tombBrawler', 'tombThief', 'tattankhamun', 'tombMummy']
CELL, FLOOR = 160, 148
sources = json.loads(Path(sys.argv[1]).read_text())


def rows(key, count=36):
    """Locate silhouettes instead of assuming exact grid cuts at the artwork edges."""
    spec = sources[key]
    image = Image.open(spec if isinstance(spec, str) else spec['path']).convert('RGBA')
    labels, _ = ndimage.label(np.asarray(image.getchannel('A')) > 60)
    sizes = np.bincount(labels.ravel())
    bounds = [(x.start, y.start, x.stop, y.stop, i)
              for i, (y, x) in enumerate(ndimage.find_objects(labels), 1)
              if sizes[i] > 700]
    if isinstance(spec, dict) and 'boxes' in spec:
        for box in spec['boxes']:
            yield [image.crop(region) for region in box]
        return
    if len(bounds) != count:
        raise ValueError(f'{key}: expected {count} separate sprites, found {len(bounds)}')
    bounds.sort(key=lambda b: b[3])
    cells = []
    for offset in range(0, count, 6 if count == 36 else 3):
        for left, top, right, bottom, idx in sorted(bounds[offset:offset+(6 if count == 36 else 3)]):
            box = max(0,left-3), max(0,top-3), min(image.width,right+3), min(image.height,bottom+3)
            part = image.crop(box)
            alpha = np.array(part.getchannel('A'))
            ids = labels[box[1]:box[3], box[0]:box[2]]
            alpha[(ids != idx) & (ids > 0) & (sizes[ids] > 700)] = 0
            alpha[alpha < 12] = 0
            part.putalpha(Image.fromarray(alpha))
            cells.append(part.crop(part.getbbox()))
    for start in range(0, count, 6):
        yield cells[start:start+6]


reactions = [list(rows(state)) for state in ['hit', 'stun']]
sheets = {}
for index, key in enumerate(TYPES + ['isaac-tomb']):
    poses = list(rows(key, 6 if key == 'isaac-tomb' else 36))
    if key in TYPES:
        poses.extend(sheet[index] for sheet in reactions)
    atlas = Image.new('RGBA', (CELL*6, CELL*len(poses)))
    rects = []
    heights = []
    for row, pieces in enumerate(poses):
        # Preserve relative height changes during a swing and the crouch on impact.
        median = statistics.median(p.height for p in pieces)
        if row == 0:
            idle = median
        scale = min(118/(median if row >= 6 else idle), (CELL-8)/max(p.width for p in pieces),
                    (FLOOR-3)/max(p.height for p in pieces))
        for col, part in enumerate(pieces):
            w, h = round(part.width*scale), round(part.height*scale)
            sprite = part.resize((w,h), Image.Resampling.LANCZOS)
            # Foot centre stays fixed as the arm, cape or shovel extends.
            mask = np.asarray(sprite.getchannel('A')) > 95
            feet = np.where(mask[-max(4,h//10):])[1]
            anchor = (int(feet.min())+int(feet.max()))//2 if feet.size else w//2
            x, y = col*CELL, row*CELL
            atlas.paste(sprite,(x+3,y+FLOOR-h))
            rects.append([x+3,y+FLOOR-h,w,h,x+3+anchor-CELL//2,y,CELL,CELL])
            if not row:
                heights.append(h)
    atlas.save(ROOT / 'assets' / f'actor-crypt-{key}.webp','WEBP',quality=89,method=5)
    sheets[key] = dict(width=atlas.width,height=atlas.height,cols=6,rows=len(poses),
                       baseline=FLOOR,bodyHeight=round(statistics.median(heights)),rects=rects)

module = ROOT / 'tomb-motion.js'
module.write_text(re.sub(r'/\* TOMB_SHEETS_START \*/.*?/\* TOMB_SHEETS_END \*/',
    '/* TOMB_SHEETS_START */'+json.dumps(sheets,separators=(',',':'))+'/* TOMB_SHEETS_END */',
    module.read_text(),flags=re.S))
manifest = ROOT / 'actor-atlas.json'
previous = manifest.read_text()
for key in sheets:
    previous = re.sub(r',\n  "crypt-' + re.escape(key) + r'": \{[^\n]*\}', '', previous)
base = previous.rstrip()[:-1].rstrip()
manifest.write_text(base+''.join(',\n  "crypt-'+k+'": '+json.dumps(v,separators=(',',':')) for k,v in sheets.items())+'\n}\n')
