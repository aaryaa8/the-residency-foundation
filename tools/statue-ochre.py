import sys, os, numpy as np
from PIL import Image
R='/root/.claude/projects/-home-user-the-residency-foundation/6d0b4ac1-6937-5c54-aa6c-3d42168573f4/tool-results/'
SRC={'sf2':'mcp-Google_Drive-blob-1796097434038-flppu4.png','arcadia':'mcp-Google_Drive-blob-1796097435083-b9pwjf.png','vienna':'mcp-Google_Drive-blob-1796097435358-imy4pm.png','biopunk':'mcp-Google_Drive-blob-1796097435923-qn7vyo.png','odyssey':'mcp-Google_Drive-blob-1796097436572-dj0y71.png','builder':'mcp-Google_Drive-blob-1796097437017-7akbak.png','peer-lamp':'mcp-Google_Drive-blob-1796097437410-79oof8.png','peer-lantern':'mcp-Google_Drive-blob-1796097437985-lif82k.png'}
OCHRE=(182,127,41)   # --gold in src/base/tokens.css
# tone ramp, by lightness: deep brown, dark ochre, the site's ochre, light ochre, pale highlight
STOPS=[(0.0,(34,20,4)),(0.27,(98,64,14)),(0.524,OCHRE),(0.76,(226,186,110)),(1.0,(247,236,208))]
def ramp(t):
    xs=[s[0] for s in STOPS]
    return np.stack([np.interp(t,xs,[s[1][c] for s in STOPS]) for c in range(3)],axis=-1)
def ochre(name):
    im=Image.open(R+SRC[name]).convert('RGBA'); a=np.asarray(im).astype(np.float64)
    rgb,al=a[...,:3]/255,a[...,3]/255
    y=0.299*rgb[...,0]+0.587*rgb[...,1]+0.114*rgb[...,2]
    med=np.median(y[al>0.9]); g=np.log(0.524)/np.log(med)      # the statue's middle tone lands on the ochre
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
        done[n][0].resize((1600,1600),Image.LANCZOS).save(f'{dst}/statues/{n}-gold.webp',quality=86,method=6)
    on_square(*done['peer-lantern'],1600,1400,48).save(f'{dst}/statues/peer-lantern-gold.webp',quality=86,method=6)
    for k,n in {'climate':'odyssey','health':'biopunk','education-opportunity':'sf2'}.items():
        t=done[n][0].resize((1000,1000),Image.LANCZOS); t.save(f'{dst}/tracks/{k}.webp',quality=86,method=6); t.save(f'{dst}/tracks/{k}.png',optimize=True)
    t=on_square(*done['builder'],1000,960,0); t.save(f'{dst}/tracks/ai-safety.webp',quality=86,method=6); t.save(f'{dst}/tracks/ai-safety.png',optimize=True)
    t=on_square(*done['peer-lamp'],1000,900,36); t.save(f'{dst}/tracks/everyday-access.webp',quality=86,method=6); t.save(f'{dst}/tracks/everyday-access.png',optimize=True)
if __name__=='__main__': build(sys.argv[1])
