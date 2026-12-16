"""Local editorial utility. Requires Pillow. PDF import also uses PyMuPDF.
Example: python import_art.py "D:/Chosen prints" --category Botanical
Only run on a curated folder of public artwork. No uploads or network access.
"""
from pathlib import Path
import argparse,json,re,hashlib,os,io
from PIL import Image,ImageOps
ROOT=Path(__file__).resolve().parent
def open_art(f):
    if f.suffix.lower()=='.pdf':
        import fitz
        with fitz.open(f) as doc:
            page=doc[0]
            pix=page.get_pixmap(matrix=fitz.Matrix(1600/max(page.rect),1600/max(page.rect)),alpha=False)
            return Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
    with Image.open(f) as raw:
        raw.draft('RGB',(1800,1800))
        raw.thumbnail((1800,1800),Image.Resampling.LANCZOS)
        rgba=ImageOps.exif_transpose(raw).convert('RGBA')
        bg=Image.new('RGB',rgba.size,'white')
        bg.paste(rgba,mask=rgba.getchannel('A'))
        return bg
def palette(im):
    im=im.copy()
    im.thumbnail((240,240))
    indexed=im.quantize(12,method=Image.Quantize.MEDIANCUT)
    pal=indexed.getpalette()
    colors=[]
    for _,idx in sorted(indexed.getcolors(),reverse=True):
        rgb=pal[idx*3:idx*3+3]
        if len(rgb)==3: colors.append(rgb)
    chosen=colors[:1]
    while len(chosen)<5:
        chosen.append(max(colors,key=lambda c:min(sum((a-b)**2 for a,b in zip(c,v)) for v in chosen)))
    return ['#'+bytes(c).hex().upper() for c in chosen]
def run():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder',type=Path)
    p.add_argument('--category',default='Botanical')
    args=p.parse_args()
    directory=args.folder.resolve()
    if not directory.is_dir() or directory==ROOT or ROOT in directory.parents or directory in ROOT.parents:
        p.error('Use a separate folder containing only approved artwork.')
    source=ROOT/'collection.js'
    old=source.read_text(encoding='utf-8')
    if not old.rstrip().endswith('];'):p.error('Check collection.js syntax.')
    new=[]
    for f in sorted(directory.rglob('*')):
        if not f.is_file() or f.name.startswith('.') or f.suffix.lower() not in {'.jpg','.jpeg','.webp','.png','.tif','.tiff','.pdf'}:continue
        try:
            im=open_art(f)
            buffer=io.BytesIO()
            im.save(buffer,format='WEBP',quality=85)
            data=buffer.getvalue()
            id='art-'+hashlib.sha256(data).hexdigest()[:16]
            if id in old or any(r['id']==id for r in new):continue
            title=re.sub(r'[_-]+',' ',f.stem).strip() or 'Untitled'
            record=dict(id=id,title=title,category=args.category,colors=palette(im),note='')
            if min(im.size)<560: record['study']=True
            (ROOT/'assets'/(id+'.webp')).write_bytes(data)
            new.append(record)
        except Exception as exc:
            print('Skipped',f.name,exc)
    if new:
        tmp=source.with_suffix('.new')
        tmp.write_text(old.rstrip()[:-2].rstrip()+',\n'+',\n'.join('  '+json.dumps(r) for r in new)+'\n];\n',encoding='utf-8')
        os.replace(tmp,source)
    print('Added',len(new),'designs. Review titles and colours in collection.js before publishing.')
if __name__=='__main__':run()
