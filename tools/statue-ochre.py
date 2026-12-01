import sys, os, numpy as np
from PIL import Image
R='/root/.claude/projects/-home-user-the-residency-foundation/6d0b4ac1-6937-5c54-aa6c-3d42168573f4/tool-results/'
SRC={'sf2':'mcp-Google_Drive-blob-1796097434038-flppu4.png','arcadia':'mcp-Google_Drive-blob-1796097435083-b9pwjf.png','vienna':'mcp-Google_Drive-blob-1796097435358-imy4pm.png','biopunk':'mcp-Google_Drive-blob-1796097435923-qn7vyo.png','odyssey':'mcp-Google_Drive-blob-1796097436572-dj0y71.png','builder':'mcp-Google_Drive-blob-1796097437017-7akbak.png','peer-lamp':'mcp-Google_Drive-blob-1796097437410-79oof8.png','peer-lantern':'mcp-Google_Drive-blob-1796097437985-lif82k.png'}
OCHRE=(182,127,41)   # --gold in src/base/tokens.css
# tone ramp, by lightness: deep brown, dark ochre, the site's ochre, light ochre, pale highlight
STOPS=[(0.0,(30,18,4)),(0.27,(96,62,14)),(0.524,OCHRE),(0.78,(214,168,86)),(1.0,(236,212,158))]
MID=0.495            # the statue's middle tone sits a little under the ochre, so the highlights do not lift the whole above it
def ramp(t):
    xs=[s[0] for s in STOPS]
    return np.stack([np.interp(t,xs,[s[1][c] for s in STOPS]) for c in range(3)],axis=-1)
def ochre(name):
    im=Image.open(R+SRC[name]).convert('RGBA'); a=np.asarray(im).astype(np.float64)
    rgb,al=a[...,:3]/255,a[...,3]/255
    y=0.299*rgb[...,0]+0.587*rgb[...,1]+0.114*rgb[...,2]
    med=np.median(y[al>0.9]); g=np.log(MID)/np.log(med)
    out=ramp(np.clip(y,1e-4,1)**g)
    comp=out*al[...,None]+255*(1-al[...,None])
    return Image.fromarray(np.clip(comp+0.5,0,255).astype(np.uint8)), al, med
def bbox(al):
    ys,xs=np.where(al>0.03); return xs.min(),ys.min(),xs.max()+1,ys.max()+1
def on_square(im, al, size, content_h, bottom):
    x0,y0,x1,y1=bbox(al); c=im.crop((x0,y0,x1,y1)); s=content_h/c.height
    if c.width*s>size*0.94: s=size*0.94/c.width
    c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS)
    out=Image.new('RGB',(size,size),(255,255,255)); out.paste(c,((size-c.width)//2,size-bottom-c.height)); return out
def build(dst):
    os.makedirs(f'{dst}/statues',exist_ok=True); os.makedirs(f'{dst}/tracks',exist_ok=True)
    done={}
    for n in SRC:
        im,al,med=ochre(n); done[n]=(im,al); print(n, im.size, 'median lightness', round(float(med),3), 'ground', im.getpixel((3,3)))
    for n in ['sf2','arcadia','vienna','biopunk','odyssey']:
        done[n][0].resize((1600,1600),Image.LANCZOS).save(f'{dst}/statues/{n}-ochre.webp',quality=86,method=6)
    on_square(*done['peer-lantern'],1600,1400,48).save(f'{dst}/statues/peer-lantern-ochre.webp',quality=86,method=6)
    for k,n in {'climate':'odyssey','health':'biopunk','education-opportunity':'sf2'}.items():
        t=done[n][0].resize((1000,1000),Image.LANCZOS); t.save(f'{dst}/tracks/{k}-ochre.webp',quality=86,method=6)
    t=on_square(*done['builder'],1000,960,0); t.save(f'{dst}/tracks/ai-safety-ochre.webp',quality=86,method=6)
    t=on_square(*done['peer-lamp'],1000,900,36); t.save(f'{dst}/tracks/everyday-access-ochre.webp',quality=86,method=6)
if __name__=='__main__': build(sys.argv[1])
