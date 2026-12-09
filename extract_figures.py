"""Download original paper figures or crop inspected PDF pages. No generated graphics."""
from pathlib import Path
import argparse, io, json, shutil, urllib.request
import fitz
from PIL import Image

ROOT=Path(__file__).resolve().parent

def fetch(url):
    req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 (academic homepage figure retrieval)'})
    with urllib.request.urlopen(req,timeout=35) as response:
        return response.read()

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pdf-dir',type=Path,default=ROOT/'paper-pdfs',help='Optional local PDFs named by publication ID, matching arXiv version.')
    parser.add_argument('--force',action='store_true')
    args=parser.parse_args()
    dest=ROOT/'assets/papers'; dest.mkdir(parents=True,exist_ok=True)
    status=[]
    for r in json.loads((ROOT/'crop-recipes.json').read_text()):
        id=r['id']; output=dest/(id+'.png')
        try:
            if not output.exists() or args.force:
                if r['kind']=='pdf':
                    local=args.pdf_dir/(id+'.pdf')
                    data=local.read_bytes() if local.exists() else fetch(r['url'])
                    with fitz.open(stream=data,filetype='pdf') as doc:
                        page=doc[r['page']]; b=page.rect; x0,y0,x1,y1=r['box']
                        clip=fitz.Rect(b.x0+x0*b.width,b.y0+y0*b.height,b.x0+x1*b.width,b.y0+y1*b.height)
                        pix=page.get_pixmap(matrix=fitz.Matrix(3,3),clip=clip,alpha=False)
                        img=Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
                else:
                    img=Image.open(io.BytesIO(fetch(r['url']))).convert('RGB')
                img.thumbnail((1800,1800),Image.Resampling.LANCZOS)
                img.save(output,optimize=True)
            for alias in r['aliases']:
                aliaspath=dest/(alias+'.png')
                if not aliaspath.exists() or args.force: shutil.copyfile(output,aliaspath)
            print('OK',id,flush=True); status.append((id,'OK'))
        except Exception as e:
            print('FAILED',id,str(e),flush=True); status.append((id,str(e)))
    (ROOT/'extraction-status.json').write_text(json.dumps(status,indent=2))
    print(f'{sum(v=="OK" for _,v in status)}/{len(status)} sources saved. Review the PNGs before publishing.')
if __name__=='__main__': main()
