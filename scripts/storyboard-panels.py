from PIL import Image,ImageDraw,ImageFont,ImageFilter
import math,random,os
W,H=960,540
PAPER=(251,249,245);LINEN=(244,240,232);INK=(28,26,24);GRAPH=(94,89,83);HAIR=(227,221,211);SAGE=(63,82,68);SAGE2=(124,146,130);DARK=(24,24,22);DARK2=(35,34,30);CREAM=(234,230,223)
SERIF='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf';SERIFB='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf';SANS='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';SANSB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';MONO='/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
def F(p,s): return ImageFont.truetype(p,s)
def rr(d,b,r,**k): d.rounded_rectangle(b,radius=r,**k)
def shadow(im,b,r=18,off=14,blur=18):
 s=Image.new('RGBA',(W,H),(0,0,0,0));sd=ImageDraw.Draw(s);sd.rounded_rectangle([b[0],b[1]+off,b[2],b[3]+off],radius=r,fill=(28,26,24,70));im.alpha_composite(s.filter(ImageFilter.GaussianBlur(blur)))
def base(seed=1):
 im=Image.new('RGBA',(W,H),PAPER+(255,));d=ImageDraw.Draw(im,'RGBA')
 for y in range(H):
  t=y/H;d.line([(0,y),(W,y)],fill=(int(251-14*t),int(249-16*t),int(245-20*t),255))
 rnd=random.Random(seed)
 for _ in range(2600):
  x,y=rnd.random()*W,rnd.random()*H;d.point((x,y),fill=(180,170,150,rnd.randint(18,55)))
 for x in range(60,W,60): d.line([(x,0),(x,H)],fill=HAIR+(70,),width=1)
 for y in range(60,H,60): d.line([(0,y),(W,y)],fill=HAIR+(55,),width=1)
 # desk horizon
 d.polygon([(0,430),(W,398),(W,H),(0,H)],fill=(238,232,220,255))
 d.line([(0,430),(W,398)],fill=HAIR+(255,),width=2)
 return im
def label(d,x,y,txt,fill=SAGE,fg=CREAM,size=17):
 f=F(MONO,size);w=d.textlength(txt,font=f)+24;rr(d,[x,y,x+w,y+34],6,fill=fill+(255,));d.text((x+12,y+7),txt,font=f,fill=fg+(255,));return w
def caption(d,txt):
 f=F(SERIF,25);w=min(820,d.textlength(txt,font=f)+44);x=(W-w)/2;rr(d,[x,478,x+w,524],8,fill=DARK+(238,));d.text((W/2,501),txt,font=f,fill=CREAM+(255,),anchor='mm')
def header(d,pid):
 d.text((34,26),'IS · ILHAMSAFARI',font=F(MONO,15),fill=GRAPH+(255,));label(d,806,18,pid,fill=DARK,size=16)
def monogram(d,cx,cy,s=150,fg=INK,bg=None):
 if bg: rr(d,[cx-s/2,cy-s/2,cx+s/2,cy+s/2],4,fill=bg+(255,),outline=fg+(255,),width=3)
 else: d.rectangle([cx-s/2,cy-s/2,cx+s/2,cy+s/2],outline=fg+(255,),width=3)
 d.text((cx,cy),'IS',font=F(SERIF,int(s*.44)),fill=fg+(255,),anchor='mm')
def machine(d,b):
 shadow_img=None;rr(d,b,16,fill=DARK+(255,),outline=(60,58,52,255),width=2)
 x0,y0,x1,y1=b
 for i in range(7): d.line([(x0+28,y0+30+i*18),(x0+150,y0+30+i*18)],fill=(70,68,60,255),width=7)
 for i in range(max(3,min(12,int((x1-x0-220)//34)))):
  x=x0+190+i*34;d.ellipse([x,y0+28,x+14,y0+42],fill=(SAGE2 if i%3 else (190,170,110))+(255,))
 d.text((x0+28,y1-48),'TELEMETRY · GATES',font=F(MONO,19),fill=SAGE2+(255,))
 # circuit traces
 for i in range(5):
  y=y0+62+i*22;d.line([(x0+190,y),(x1-24,y),(x1-24,y+12)],fill=SAGE+(180,),width=3);d.ellipse([x1-32,y+6,x1-20,y+18],fill=SAGE2+(255,))
def gates(d,x,y,w=660,h=118,active=3,labels=True):
 gw=w/5
 for i in range(5):
  bx=x+i*gw+6;col=SAGE if i<active else LINEN;fg=CREAM if i<active else GRAPH
  rr(d,[bx,y,bx+gw-12,y+h],10,fill=col+(255,),outline=HAIR+(255,),width=2)
  d.rectangle([bx+14,y+16,bx+gw-26,y+h-34],outline=fg+(160,),width=2)
  if labels: d.text((bx+gw/2-6,y+h-20),f'0{i+1}',font=F(MONO,20),fill=fg+(255,),anchor='mm')
  if i<active: d.text((bx+gw/2-6,y+42),'✓',font=F(SANSB,34),fill=CREAM+(255,),anchor='mm')
def sheet(d,b,lines=7,title=None):
 rr(d,b,6,fill=(255,253,248,255),outline=HAIR+(255,),width=2)
 x0,y0,x1,y1=b
 if title:d.text((x0+24,y0+18),title,font=F(MONO,17),fill=SAGE+(255,))
 for i in range(lines):
  y=y0+58+i*((y1-y0-80)/max(lines,1));d.line([(x0+24,y),(x1-24-(i%3)*46,y)],fill=(190,182,168,255),width=5)
def waveform(d,x,y,w=430,h=150,n=42,col=SAGE):
 rnd=random.Random(7)
 for i in range(n):
  bh=18+abs(math.sin(i*.55))*h*.75+rnd.random()*18;bx=x+i*(w/n)
  d.rounded_rectangle([bx,y-bh/2,bx+6,y+bh/2],radius=3,fill=col+(255,))
def operator(d,cx,cy,s=1.0):
 # profile figure: head, torso, arm to right, desk
 d.ellipse([cx-42*s,cy-150*s,cx+42*s,cy-66*s],fill=(222,196,170,255),outline=INK+(255,),width=max(2,int(3*s)))
 d.arc([cx-46*s,cy-158*s,cx+40*s,cy-70*s],180,330,fill=INK+(255,),width=max(3,int(10*s)))
 d.polygon([(cx-58*s,cy+120*s),(cx-38*s,cy-58*s),(cx+48*s,cy-48*s),(cx+78*s,cy+120*s)],fill=SAGE+(255,))
 d.line([(cx+34*s,cy-20*s),(cx+190*s,cy+34*s)],fill=(222,196,170,255),width=max(4,int(20*s)))
 d.ellipse([cx+178*s,cy+20*s,cx+212*s,cy+54*s],fill=(222,196,170,255),outline=INK+(255,),width=2)
 d.line([(cx-110*s,cy+122*s),(cx+260*s,cy+122*s)],fill=INK+(255,),width=max(3,int(6*s)))
def stamp(d,cx,cy,txt,col=SAGE,angle=-8):
 t=Image.new('RGBA',(420,150),(0,0,0,0));td=ImageDraw.Draw(t);td.rounded_rectangle([8,28,412,122],radius=10,outline=col+(255,),width=7);td.text((210,75),txt,font=F(SANSB,40),fill=col+(255,),anchor='mm')
 return t.rotate(angle,expand=True,resample=Image.BICUBIC)
def panel(pid,cap):
 seeds={'01A':1,'01B':2,'02A':3,'02B':4,'02C':5,'03A':6,'03B':7,'03C':8,'04A':9,'05A':10,'05B':11}
 im=base(seeds[pid]);d=ImageDraw.Draw(im,'RGBA');header(d,pid)
 if pid=='01A':
  shadow(im,[150,86,810,430],8);d=ImageDraw.Draw(im,'RGBA');sheet(d,[150,86,810,430],0);monogram(d,330,250,210)
  d.line([(500,180),(760,180)],fill=SAGE+(255,),width=5);d.line([(500,230),(720,230)],fill=HAIR+(255,),width=8);d.line([(500,278),(745,278)],fill=HAIR+(255,),width=8)
  d.text((500,330),'ARCHIVAL',font=F(SERIF,42),fill=INK+(255,));d.text((502,382),'WARM PAPER',font=F(MONO,20),fill=GRAPH+(255,))
 elif pid=='01B':
  d.polygon([(90,120),(760,70),(870,210),(210,270)],fill=LINEN+(255,),outline=HAIR+(255,));monogram(d,250,165,110)
  shadow(im,[120,250,850,452],16);d=ImageDraw.Draw(im,'RGBA');machine(d,[120,250,850,452])
  d.text((620,128),'paper lifts',font=F(SERIF,34),fill=GRAPH+(255,))
 elif pid=='02A':
  shadow(im,[90,92,880,452],14);d=ImageDraw.Draw(im,'RGBA');rr(d,[90,92,880,452],14,fill=LINEN+(255,),outline=HAIR+(255,),width=3)
  d.polygon([(90,92),(330,92),(390,150),(90,150)],fill=(232,224,208,255))
  d.text((130,112),'videos/brand-system-test/',font=F(MONO,21),fill=INK+(255,))
  gates(d,140,205,700,150,active=3)
  waveform(d,170,405,220,54,24);sheet(d,[470,372,640,438],2);rr(d,[690,372,820,438],8,fill=DARK+(255,));d.text((755,405),'RENDER',font=F(MONO,18),fill=CREAM+(255,),anchor='mm')
 elif pid=='02B':
  shadow(im,[490,100,900,430],12);d=ImageDraw.Draw(im,'RGBA');rr(d,[490,100,900,430],12,fill=LINEN+(255,),outline=HAIR+(255,),width=2);gates(d,515,175,365,135,active=1,labels=True)
  operator(d,250,300,1.05);d=ImageDraw.Draw(im,'RGBA')
  d.line([(455,338),(700,250)],fill=SAGE+(255,),width=10);d.polygon([(700,250),(662,238),(676,276)],fill=SAGE+(255,))
  sheet(d,[90,392,360,462],2,'BRIEF')
 elif pid=='02C':
  shadow(im,[110,120,860,440],14);d=ImageDraw.Draw(im,'RGBA');rr(d,[110,120,860,440],14,fill=DARK2+(255,))
  d.line([(150,390),(830,390)],fill=SAGE2+(255,),width=8)
  rr(d,[330,205,560,365],14,fill=DARK+(255,),outline=SAGE2+(255,),width=3);d.text((445,258),'AI ENGINE',font=F(MONO,28),fill=CREAM+(255,),anchor='mm');waveform(d,360,322,170,52,20,SAGE2)
  gates(d,150,92,680,92,active=2)
  d.polygon([(445,190),(415,365),(475,365)],fill=SAGE2+(45,))
  operator(d,150,360,.62);d=ImageDraw.Draw(im,'RGBA')
 elif pid=='03A':
  shadow(im,[470,92,880,448],8);d=ImageDraw.Draw(im,'RGBA');sheet(d,[470,92,880,448],0,'00:13  TRANSCRIPT')
  for i,txt in enumerate(['Voice becomes','transcript','00:14  cues','00:15  scene']):
   d.text((510,165+i*62),txt,font=F(SERIF,34),fill=INK+(255,));d.line([(510,205+i*62),(830-(i%2)*70,205+i*62)],fill=HAIR+(255,),width=5)
  waveform(d,70,270,390,220,38)
  d.line([(450,270),(500,270)],fill=SAGE+(255,),width=8);d.polygon([(505,270),(475,252),(475,288)],fill=SAGE+(255,))
 elif pid=='03B':
  shadow(im,[70,110,470,450],8);d=ImageDraw.Draw(im,'RGBA');sheet(d,[70,110,470,450],6,'TRANSCRIPT')
  for i,(x,y) in enumerate([(500,105),(640,190),(520,300)]):
   shadow(im,[x,y,x+300,y+165],10);d=ImageDraw.Draw(im,'RGBA');rr(d,[x,y,x+300,y+165],10,fill=(255,253,248,255),outline=SAGE+(255,),width=3)
   d.text((x+22,y+18),f'CUE 0{i+1}',font=F(MONO,19),fill=SAGE+(255,))
   if i==0: waveform(d,x+28,y+92,240,70,24)
   elif i==1: gates(d,x+24,y+58,252,72,active=2,labels=False)
   else: monogram(d,x+82,y+96,76);d.line([(x+140,y+80),(x+268,y+80)],fill=SAGE+(255,),width=6);d.line([(x+140,y+112),(x+240,y+112)],fill=HAIR+(255,),width=7)
  d.line([(450,200),(560,170),(700,270),(650,380)],fill=SAGE+(180,),width=3)
 elif pid=='03C':
  shadow(im,[110,70,860,462],14);d=ImageDraw.Draw(im,'RGBA');rr(d,[110,70,860,462],14,fill=DARK+(255,));rr(d,[140,100,830,432],10,fill=PAPER+(255,))
  d.polygon([(140,360),(830,330),(830,432),(140,432)],fill=(238,232,220,255))
  machine(d,[505,305,795,410]);operator(d,300,330,.72);d=ImageDraw.Draw(im,'RGBA');waveform(d,180,170,260,110,28);gates(d,520,140,280,84,active=3,labels=False)
  label(d,150,82,'04 SCENE · LIVE',fill=SAGE,size=15)
 elif pid=='04A':
  shadow(im,[80,92,560,430],12);d=ImageDraw.Draw(im,'RGBA');rr(d,[80,92,560,430],12,fill=LINEN+(255,),outline=HAIR+(255,),width=2);gates(d,115,150,410,110,active=4)
  for i in range(4): rr(d,[115+i*108,300,205+i*108,380],6,fill=PAPER+(255,),outline=HAIR+(255,),width=2)
  shadow(im,[620,120,880,440],14);d=ImageDraw.Draw(im,'RGBA');rr(d,[620,120,880,440],14,fill=DARK+(255,));d.ellipse([685,175,815,305],outline=SAGE2+(255,),width=10);d.ellipse([725,215,775,265],fill=SAGE2+(255,));d.text((750,365),'RENDER PRESS',font=F(MONO,20),fill=CREAM+(255,),anchor='mm')
  im.alpha_composite(stamp(d,0,0,'PASS ✓'),(170,255));d=ImageDraw.Draw(im,'RGBA')
 elif pid=='05A':
  shadow(im,[90,110,620,430],12);d=ImageDraw.Draw(im,'RGBA');sheet(d,[90,110,620,430],0);monogram(d,240,250,150);gates(d,360,190,230,92,active=3,labels=False)
  card=Image.new('RGBA',(430,300),(0,0,0,0));cd=ImageDraw.Draw(card);rr(cd,[8,8,422,292],24,fill=(7,17,31,255));cd.text((34,34),'Generic Template',font=F(SANSB,36),fill=(255,255,255,255))
  for i,c in enumerate([(91,140,255),(55,214,164),(255,90,90)]): cd.line([(34,110+i*48),(390-i*55,110+i*48)],fill=c+(255,),width=13)
  im.alpha_composite(card.rotate(-7,expand=True,resample=Image.BICUBIC),(500,120));d=ImageDraw.Draw(im,'RGBA')
  im.alpha_composite(stamp(d,0,0,'REJECT',col=(150,52,44),angle=9),(520,300));d=ImageDraw.Draw(im,'RGBA')
 elif pid=='05B':
  shadow(im,[150,64,810,462],10);d=ImageDraw.Draw(im,'RGBA');sheet(d,[150,64,810,462],0);monogram(d,480,185,170)
  d.text((480,315),'I L H A M S A F A R I',font=F(SERIF,44),fill=INK+(255,),anchor='mm')
  d.line([(300,352),(660,352)],fill=SAGE+(255,),width=4)
  for i,txt in enumerate(['TASTE','MEMORY','GATES']):
   x=270+i*150;rr(d,[x,380,x+130,432],6,fill=LINEN+(255,),outline=HAIR+(255,),width=2);d.text((x+65,406),txt,font=F(MONO,17),fill=SAGE+(255,),anchor='mm')
 caption(d,cap)
 return im.convert('RGB')

import sys,json
root=sys.argv[1] if len(sys.argv)>1 else 'videos/2026-12-24-brand-system-test'
data=json.load(open(f'{root}/03_cues/cues.json'));panels=data['panels']
os.makedirs(f'{root}/03_cues/panels',exist_ok=True);os.makedirs(f'{root}/03_cues/styleframes',exist_ok=True)
for p in panels: panel(p['panelId'],p['caption']).save(f"{root}/03_cues/panels/{p['panelId']}.png",optimize=True)
W2,H2=640,404;sheet=Image.new('RGB',(W2*3,H2*4),(24,24,22));d=ImageDraw.Draw(sheet);f=F(MONO,19)
for i,p in enumerate(panels):
 im=Image.open(f"{root}/03_cues/panels/{p['panelId']}.png").resize((W2,360));x,y=(i%3)*W2,(i//3)*H2;sheet.paste(im,(x,y));d.text((x+16,y+372),f"{p['panelId']}  {p['start']:.2f}-{p['end']:.2f}s",font=f,fill=CREAM)
sheet.save(f'{root}/03_cues/storyboard-sheet.png',optimize=True)
for name,pid in [('opening','01A'),('proof','03A'),('final','05B')]:
 Image.open(f'{root}/03_cues/panels/{pid}.png').resize((1280,720),Image.LANCZOS).save(f'{root}/03_cues/styleframes/{name}.png',optimize=True)
frames=[Image.open(f"{root}/03_cues/panels/{p['panelId']}.png").resize((640,360)) for p in panels]
frames[0].save(f'{root}/03_cues/animatic.gif',save_all=True,append_images=frames[1:],duration=[min(int((p['end']-p['start'])*1000),1600) for p in panels],loop=0,optimize=True)
print('storyboard generated',root)
