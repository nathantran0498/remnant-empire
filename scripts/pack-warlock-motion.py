"""Pack authored Warlock poses into separate class/gender/view/action textures.
Only atlas preparation (crop, uniform scale, alpha noise removal); never generates body poses.
Usage: python scripts/pack-warlock-motion.py manifest.json
The manifest maps male/female to front, rear and reactions PNG paths. Originals are kept.
"""
import json
import statistics
import sys
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import label, binary_dilation
ROOT=Path(__file__).resolve().parents[1]
CELL=160
BASELINE=148
BODY=128
sources=json.loads(Path(sys.argv[1]).read_text())
packed_sheets={}
for gender in ('male','female'):
    specs={}
    reactions=Image.open(sources[gender]['reactions']).convert('RGBA')
    for view in ('front','rear'):
        image=Image.open(sources[gender][view]).convert('RGBA')
        cuts_cache={}
        def tile(im,row,col,rows):
            # Generated sheets can have unequal row spacing. Split only inside real alpha gutters.
            key=id(im)
            if key not in cuts_cache:
                occupied=(np.array(im.getchannel('A'))>=100).sum(axis=1)>=20
                edges=np.flatnonzero(np.diff(np.r_[False,occupied,False])).reshape(-1,2)
                runs=[(int(a),int(b)) for a,b in edges if b-a>6]
                if len(runs)!=rows:raise ValueError(f'Expected {rows} separate pose rows, found {len(runs)}')
                cuts_cache[key]=[0]+[(runs[i-1][1]+runs[i][0])//2 for i in range(1,rows)]+[im.height]
            cuts=cuts_cache[key]
            return im.crop((round(col*im.width/6),cuts[row],round((col+1)*im.width/6),cuts[row+1]))
        def prepare(cell):
            # Transparent exporters can leave subvisible RGB/alpha noise around a silhouette.
            if cell.getchannel('A').getextrema()[0]>16:raise ValueError('Sprite source has no transparent gutter')
            cell.putalpha(cell.getchannel('A').point(lambda a:0 if a<16 else a))
            # Generated weapon tips/boots occasionally cross a cell edge. Keep the actor's
            # connected silhouette, plus its antialiased boundary, not detached neighbouring pieces.
            alpha=np.array(cell.getchannel('A'))
            labels,count=label(alpha>=48)
            if count:
                sizes=np.bincount(labels.ravel());sizes[0]=0
                own=labels==int(sizes.argmax())
                near=binary_dilation(own,iterations=3)
                for component in np.flatnonzero(sizes>=8):
                    part=labels==component
                    if component and np.any(part & near):own|=part
                alpha[~binary_dilation(own,iterations=2)]=0
                cell.putalpha(Image.fromarray(alpha))
            box=cell.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox()
            if not box:raise ValueError('Empty pose')
            # The sword can extend below the boots; anchor to the central feet, not the weapon tip.
            feet=cell.getchannel('A').crop((round(cell.width*.2),round(cell.height*.65),round(cell.width*.78),cell.height)).point(lambda a:255 if a>=96 else 0).getbbox()
            foot=round(cell.height*.65)+(feet[3] if feet else cell.height*.35)
            return cell,box,round(foot)
        base=[prepare(tile(image,0,c,8)) for c in range(6)]
        scale=BODY/statistics.median(foot-box[1] for _,box,foot in base)
        reaction_row=0 if view=='front' else 4
        rs=prepare(tile(reactions,reaction_row,0,8));reaction_scale=BODY/(rs[2]-rs[1][1])
        atlas=Image.new('RGBA',(CELL*6,CELL*12));rects=[]
        for row in range(12):
            for col in range(6):
                original=tile(image,row,col,8) if row<8 else tile(reactions,reaction_row+row-8,col,8)
                piece,box,foot=prepare(original);factor=scale if row<8 else reaction_scale
                w,h=round(piece.width*factor),round(piece.height*factor)
                piece=piece.resize((w,h),Image.Resampling.LANCZOS)
                cell=Image.new('RGBA',(CELL,CELL))
                cell.alpha_composite(piece,(round(CELL/2-w/2),BASELINE-round(foot*factor)))
                cell.putalpha(cell.getchannel('A').point(lambda a:0 if a<12 else a))
                bbox=cell.getchannel('A').point(lambda a:255 if a>=32 else 0).getbbox()
                if not bbox:raise ValueError(f'{gender}/{view} missing {row}/{col}')
                x,y=col*CELL,row*CELL;atlas.alpha_composite(cell,(x,y));l,t,r,b=bbox
                rects.append([x+l,y+t,r-l,b-t,x,y,CELL,CELL])
        clips={}
        names=['idle','walk','bolt','curse','drain','ward','harvest','ritual','reap','convert','hit','stun']
        for row,name in enumerate(names):
            path=ROOT/'dist/assets'/f'actor-warlock-{gender}-{view}-{name}.webp'
            temporary=path.with_suffix('.webp.tmp')
            strip=atlas.crop((0,row*CELL,atlas.width,(row+1)*CELL))
            strip.save(temporary,'WEBP',quality=88,method=4,alpha_quality=100)
            temporary.replace(path)
            bounds=[[x,y-row*CELL,w,h,tx,0,tw,th] for x,y,w,h,tx,ty,tw,th in rects[row*6:(row+1)*6]]
            clips[name]={'sheet':f'warlock-{gender}-{view}-{name}','file':path.name,'width':strip.width,'height':strip.height,'cols':6,'rows':1,'baseline':BASELINE,'bodyHeight':BODY,'rects':bounds}
        packed_sheets.update({clip['sheet']:clip for clip in clips.values()})
        specs[view]={'sheet':f'warlock-{gender}-{view}','clips':clips}
        print(gender,view,'12 independent action textures, 72 poses')
    module=ROOT/'dist'/f'warlock-{gender}-motion.js'
    data={'classId':'Warlock','gender':gender,'pace':.96 if gender=='male' else 1.0,'idleMs':235 if gender=='male' else 225,'stunMs':235 if gender=='male' else 225,'views':specs}
    module.write_text("(function(root){\n'use strict';\n// Authored body poses, isolated from every other class and gender.\nroot.RemnantWarlock"+gender.title()+"Motion="+json.dumps(data,separators=(',',':'))+";\n})(globalThis);\n")

# Keep the diagnostic atlas manifest in sync on future repacks without touching other classes.
metadata_path=ROOT/'dist/actor-atlas.json'
metadata=json.loads(metadata_path.read_text())
metadata={key:value for key,value in metadata.items() if not key.startswith('warlock-')}
metadata.update(packed_sheets)
metadata_path.write_text(json.dumps(metadata,indent=2)+'\n')
