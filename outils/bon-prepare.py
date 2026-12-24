# Prépare ce qu'il faut pour le bon de commande : polices, logo, cachet. Résultat : site/public/bon/* et site/data/bon-pdf.json
import io,json,zlib,math,os,sys
import numpy as np, cairocffi as cairo
from PIL import Image, ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
from fontTools.pens.basePen import BasePen
S='/home/claude/work/site'; N='/home/claude/work/bon/node_modules/'; OUT=S+'/public/bon'; os.makedirs(OUT,exist_ok=True)
U=[]
for c in range(32,256):
    try: U.append((c,ord(bytes([c]).decode('cp1252'))))
    except Exception: pass
def police(f,axes=None,seul=None):
    t=TTFont(N+f); 
    if axes: t=instancer.instantiateVariableFont(t,axes)
    o=subset.Options(); o.hinting=False; o.layout_features=[]; o.name_IDs=[1,2,6]; o.notdef_outline=True; o.glyph_names=False; o.drop_tables+=['GSUB','GPOS','GDEF','STAT','DSIG','kern','gasp']
    s=subset.Subsetter(o); s.populate(unicodes=[ord(x) for x in seul] if seul else [u for _,u in U]); s.subset(t); t.flavor=None; b=io.BytesIO(); t.save(b); return b.getvalue()
F={'titre':police('@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2',{'wght':800}),
   'corps':police('@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2',{'wght':430}),
   'fort':police('@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2',{'wght':650}),
   'num':police('@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2',None,'0123456789N°LCA- ')}
# Le début du PDF ne change jamais : l'en-tête, les polices, le logo et le cachet. On l'écrit ici une fois pour toutes,
# le site n'a plus qu'à ajouter les pages derrière. Longueur multiple de 3 : le même morceau existe aussi en base 64, prêt à joindre à un e-mail.
NOMS={'titre':'LCATIT+RedHatDisplay-ExtraBold','corps':'LCACOR+RedHatText-Regular','fort':'LCAFOR+RedHatText-SemiBold','num':'LCANUM+CourierPrime-Bold'}
pack=b'%PDF-1.5\n%\xe2\xe3\xcf\xd3\n'; J={'polices':{},'images':{},'pos':[]}
def objet(corps,flux=None):
    global pack; J['pos'].append(len(pack)); k=len(J['pos']); pack+=f'{k} 0 obj\n'.encode()+(corps.encode() if flux is None else f'<< {corps} /Length {len(flux)} >>\nstream\n'.encode()+flux+b'\nendstream')+b'\nendobj\n'; return k
for n,b in F.items():
    t=TTFont(io.BytesIO(b)); u=t['head'].unitsPerEm; cm=t.getBestCmap(); h=t['hmtx']; k=1000/u; z=zlib.compress(b,9)
    W=[0]*224
    for c,x in U: W[c-32]=round(h[cm[x]][0]*k) if x in cm else 0
    os2=t['OS/2']; bb=[round(x*k) for x in (t['head'].xMin,t['head'].yMin,t['head'].xMax,t['head'].yMax)]; q=len(J['pos'])
    objet(f"<< /Type /Font /Subtype /TrueType /BaseFont /{NOMS[n]} /FirstChar 32 /LastChar 255 /Widths [{' '.join(map(str,W))}] /FontDescriptor {q+2} 0 R /Encoding /WinAnsiEncoding >>")
    objet(f"<< /Type /FontDescriptor /FontName /{NOMS[n]} /Flags 32 /FontBBox [{' '.join(map(str,bb))}] /ItalicAngle 0 /Ascent {round(t['hhea'].ascent*k)} /Descent {round(t['hhea'].descent*k)} /CapHeight {round(getattr(os2,'sCapHeight',700)*k)} /StemV 90 /FontFile2 {q+3} 0 R >>")
    objet(f'/Filter /FlateDecode /Length1 {len(b)}',z); J['polices'][n]={'k':q+1,'w':W}; print(n,len(b),len(z),sum(1 for x in W if x))
# logo sur blanc
g=Image.open(S+'/public/logo.png').convert('RGBA'); g=g.crop(g.getbbox()); r=g.size[1]/g.size[0]; g=g.resize((720,round(720*r)),Image.LANCZOS); f=Image.new('RGB',g.size,(255,255,255)); f.paste(g,(0,0),g); b=io.BytesIO(); f.save(b,'JPEG',quality=88,subsampling=0); J['images']['logo']=objet(f'/Type /XObject /Subtype /Image /Width {g.size[0]} /Height {g.size[1]} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',b.getvalue()); print('logo',g.size,len(b.getvalue()))
# cachet : deux cercles, le nom de la maison autour, l'encre irrégulière d'un vrai tampon
class P(BasePen):
    def __init__(s,gs,c): super().__init__(gs); s.c=c
    def _moveTo(s,p): s.c.move_to(*p)
    def _lineTo(s,p): s.c.line_to(*p)
    def _curveToOne(s,a,b,c): s.c.curve_to(*a,*b,*c)
    def _closePath(s): s.c.close_path()
R=1200; sf=cairo.ImageSurface(cairo.FORMAT_A8,R,R); c=cairo.Context(sf); c.translate(R/2,R/2); c.set_source_rgba(1,1,1,1)
for ray,ep in ((560,17),(536,6),(372,8)): c.set_line_width(ep); c.arc(0,0,ray,0,2*math.pi); c.stroke()
T=TTFont(io.BytesIO(F['titre'])); gs=T.getGlyphSet(); cm=T.getBestCmap(); u=T['head'].unitsPerEm
def arc(txt,ray,taille,centre,inter,dehors=True):
    k=taille/u; L=[gs[cm[ord(x)]].width*k+inter for x in txt]; tot=sum(L)-inter; a=centre-(1 if dehors else -1)*tot/2/ray
    for x,l in zip(txt,L):
        w=l-inter; m=a+(1 if dehors else -1)*w/2/ray; c.save(); c.rotate(m); c.translate(0,-ray if dehors else ray); c.scale(k,-k); c.translate(-w/2/k,0); c.new_path(); gs[cm[ord(x)]].draw(P(gs,c)); c.fill(); c.restore(); a+=(1 if dehors else -1)*l/ray
arc('LITERIE CONFORT ATLANTIQUE',414,92,0,13)
arc('NANTES',481,92,0,22,False)
for s in (-1,1):  # deux petites étoiles entre les mots
    an=math.radians(126)*s; c.save(); c.rotate(an); c.translate(0,-452); c.new_path()
    for i in range(10): q=math.pi*i/5; e=26 if i%2==0 else 11; (c.move_to if i==0 else c.line_to)(math.sin(q)*e,-math.cos(q)*e)
    c.close_path(); c.fill(); c.restore()
sf.flush(); a=np.frombuffer(sf.get_data(),np.uint8).reshape(R,sf.get_stride())[:,:R].astype(np.float32)/255
rg=np.random.default_rng(7)
def bruit(e): z=Image.fromarray((rg.random((R//e+3,R//e+3))*255).astype(np.uint8)).resize((R,R),Image.BICUBIC); return np.asarray(z,np.float32)/255
gros=bruit(150)*.6+bruit(60)*.4; fin=bruit(5)*.55+bruit(9)*.45; yy,xx=np.mgrid[0:R,0:R]/R
pression=.70+.42*(gros-.5)+.30*(1-np.hypot(xx-.42,yy-.40)); encre=np.clip(pression,.45,1)*np.clip(1.16-1.05*np.clip(fin-.60,0,1)*3.2*(1.15-pression),.05,1)
flou=np.asarray(Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2)),np.float32)/255; bord=np.clip((flou+(bruit(6)-.5)*.34-.33)*3.2,0,1)
m=Image.fromarray((np.clip(bord*encre,0,1)*255).astype(np.uint8)).resize((480,480),Image.LANCZOS)
b=io.BytesIO(); m.save(b,'JPEG',quality=80); q=len(J['pos']); J['images']['cachet']=objet(f'/Type /XObject /Subtype /Image /Width 1 /Height 1 /ColorSpace /DeviceRGB /BitsPerComponent 8 /SMask {q+2} 0 R',bytes((28,63,138))); objet('/Type /XObject /Subtype /Image /Width 480 /Height 480 /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /DCTDecode',b.getvalue()); print('cachet',len(b.getvalue()))
im=Image.new('RGBA',m.size,(28,63,138,0)); im.putalpha(m); im.save(OUT+'/cachet.webp',quality=82,alpha_quality=80,method=6); print('cachet.webp',os.path.getsize(OUT+'/cachet.webp'))
# le grain de l'encre, pour les mots écrits au milieu du cachet
gr=Image.fromarray((np.clip(encre[300:800,300:800]*1.05,0,1)*255).astype(np.uint8)).resize((250,250),Image.LANCZOS); e=Image.new('RGBA',gr.size,(0,0,0,0)); e.putalpha(gr); e.save(OUT+'/encre.webp',quality=60,alpha_quality=60,method=6); print('encre.webp',os.path.getsize(OUT+'/encre.webp'))
while len(pack)%3: pack+=b'\n'
import base64; J['l']=len(pack); open(OUT+'/bon.bin','wb').write(pack); open(OUT+'/bon.txt','wb').write(base64.b64encode(pack)); json.dump(J,open(S+'/data/bon-pdf.json','w'),separators=(',',':')); print('paquet',len(pack),'json',os.path.getsize(S+'/data/bon-pdf.json'))
# le numéro rouge, à l'écran
t=TTFont(N+'@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2'); o=subset.Options(); o.flavor='woff2'; o.hinting=False; o.layout_features=[]; s=subset.Subsetter(o); s.populate(text='0123456789N°LCA- '); s.subset(t); t.flavor='woff2'; t.save(OUT+'/numero.woff2'); print('numero.woff2',os.path.getsize(OUT+'/numero.woff2'))
v=Image.new('RGB',(480,480),(255,255,255)); v.paste(im,(0,0),im); v.save('/tmp/cachet.png')
# le grain du papier, à répéter (très léger)
R=420; z=rg.normal(0,1,(R,R)).astype(np.float32)
def tuile(a,s): b=np.tile(a,(3,3)); i=Image.fromarray(np.clip(b*30+128,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s)); return np.asarray(i,np.float32)[R:2*R,R:2*R]-128
g=tuile(z,.8)*.5+tuile(rg.normal(0,1,(R,R)).astype(np.float32),2.2)*1.1+tuile(rg.normal(0,1,(R,R)).astype(np.float32),7)*2.2
fib=Image.new('L',(R*3,R*3),0); from PIL import ImageDraw; dr=ImageDraw.Draw(fib)
for _ in range(420):
    x,y=rg.random(2)*R; an=rg.random()*6.28; l=6+rg.random()*16; c1=rg.random()*1.2-.6; P2=[(x+math.cos(an+c1*t)*l*t,y+math.sin(an+c1*t)*l*t) for t in (0,.33,.66,1)]
    for ox in (0,R,2*R):
        for oy in (0,R,2*R): dr.line([(a+ox,b+oy) for a,b in P2],fill=120,width=1)
f2=np.asarray(fib.filter(ImageFilter.GaussianBlur(.7)),np.float32)[R:2*R,R:2*R]
v=np.clip(250.5+g*.42-f2*.075,226,255); t=np.stack([v+.4,v+.2,v-1.2],-1).clip(0,255).astype(np.uint8); Image.fromarray(t).save(OUT+'/papier.webp',quality=90,method=6); print('papier.webp',os.path.getsize(OUT+'/papier.webp'))
