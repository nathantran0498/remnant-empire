"""Pack generated 6x6 sprite poses for the canvas renderer; originals stay untouched.
Usage: python scripts/pack-forest-motion.py /path/to/{wolf,bandit,archer,shaman,alpha}.json
The JSON maps each creature ID to its generated source PNG path.
An optional second argument selects the region (irrawa by default, taxorr, bolspock or frontier).
"""
import json
import re
import statistics
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
CELL = 160
BASELINE = 148
sources = json.loads(Path(sys.argv[1]).read_text())
region = sys.argv[2] if len(sys.argv) > 2 else 'irrawa'
packs = {'irrawa': ('forest-motion.js', 'FOREST'), 'taxorr': ('taxorr-motion.js', 'TAXORR'), 'bolspock': ('bolspock-motion.js', 'BOLSPOCK'), 'frontier': ('frontier-motion.js', 'FRONTIER')}
if region not in packs:
    raise ValueError('Unknown motion pack: ' + region)
module_name, marker = packs[region]
manifest = {}
for creature, source in sources.items():
    image = Image.open(source).convert('RGBA')
    if image.getchannel('A').getextrema()[0] > 0:
        raise ValueError(f'{creature}: source must have a genuinely transparent background')
    atlas = Image.new('RGBA', (CELL * 6, CELL * 6))
    rects, idle_heights = [], []
    for row in range(6):
        for col in range(6):
            bounds = (round(col * image.width / 6), round(row * image.height / 6),
                      round((col + 1) * image.width / 6), round((row + 1) * image.height / 6))
            cell = image.crop(bounds).resize((CELL, CELL), Image.Resampling.LANCZOS)
            # Quantize invisible exporter noise while retaining antialiased fur edges.
            cell.putalpha(cell.getchannel('A').point(lambda alpha: 0 if alpha < 8 else alpha))
            box = cell.getchannel('A').point(lambda alpha: 255 if alpha >= 16 else 0).getbbox()
            if not box or (box[2] - box[0]) * (box[3] - box[1]) < 1200:
                raise ValueError(f'{creature}: empty/missing pose at {row}, {col}')
            x, y = col * CELL, row * CELL
            atlas.paste(cell, (x, y))
            left, top, right, bottom = box
            # Ground anchors are independent of each pose's weapon/hand/head bounds.
            # Only the wolf's authored flight poses deliberately leave the ground.
            airborne = (creature == 'wolf' and row == 4 and col in (2, 3))
            offset = -12 if airborne else 0
            rects.append([x + left, y + top, right - left, bottom - top,
                          x, y + bottom - BASELINE - offset, CELL, CELL])
            if row == 0:
                idle_heights.append(bottom - top)
    target = ROOT / 'dist' / 'assets' / f'actor-{region}-{creature}.webp'
    atlas.save(target, 'WEBP', quality=90, method=6, alpha_quality=100)
    manifest[creature] = dict(width=atlas.width, height=atlas.height, cols=6, rows=6,
                              baseline=BASELINE, bodyHeight=round(statistics.median(idle_heights)), rects=rects)
    print(f'{creature}: 36 poses, {target.stat().st_size:,} bytes')
module = ROOT / 'dist' / module_name
source = module.read_text()
source = re.sub(r'/\* ' + marker + r'_SHEETS_START \*/.*?/\* ' + marker + r'_SHEETS_END \*/',
                '/* ' + marker + '_SHEETS_START */' + json.dumps(manifest, separators=(',', ':')) + '/* ' + marker + '_SHEETS_END */', source, flags=re.S)
module.write_text(source)

metadata_file = ROOT / 'dist' / 'actor-atlas.json'
metadata = {key: value for key, value in json.loads(metadata_file.read_text()).items() if not key.startswith(region + '-')}
metadata.update({region + '-' + key: value for key, value in manifest.items()})
text = json.dumps(metadata, indent=2)
# Preserve the established compact rows for older single-purpose sheets.
for key in ['elise', 'venom', 'arachnids', 'tomb']:
    text = re.sub(r'  "' + key + r'": \{.*?\n  \},',
                  '  "' + key + '": ' + json.dumps(metadata[key], separators=(',', ':')) + ',', text, flags=re.S)
metadata_file.write_text(text + '\n')
