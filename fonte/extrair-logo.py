from PIL import Image
import sys
im=Image.open(sys.argv[1]).convert('RGB');print(im.size)
from collections import Counter
c=Counter((r//12*12,g//12*12,b//12*12) for r,g,b in im.resize((358,637)).getdata());print([('#%02X%02X%02X'%k,v) for k,v in c.most_common(14)])
for n,b in dict(teal=(50,650,53,800),mostarda=(200,900,210,985),creme=(230,560,480,575)).items():print(n,'#%02X%02X%02X'%im.crop(b).resize((1,1),Image.BOX).getpixel((0,0)))
l=im.crop((236,40,492,284));l=l.resize((l.width*3,l.height*3),Image.LANCZOS)
# fundo -> transparente pela distancia ao creme
px=l.load();o=Image.new('RGBA',l.size);q=o.load()
for y in range(l.height):
  for x in range(l.width):
    r,g,b=px[x,y];d=max(0,(253-r),(238-g),(218-b))
    # saturacao: orange e teal ficam opacos
    a=min(1,max(0,(d-22)/90));
    if a>0:
      bg=(253,238,218);col=tuple(int(max(0,min(255,(v-bg[i]*(1-a))/a))) for i,v in enumerate((r,g,b)))
      q[x,y]=(*col,int(a*255))
o.save('logo.png')
t=Image.new('RGB',o.size,'#FDF1E1');t.paste(o,(0,0),o);t.save('logo_t.png')
