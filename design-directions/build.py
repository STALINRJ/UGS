import base64,glob,os,json
R='/home/claude/ugs/'
u=lambda p,t='image/webp':f'data:{t};base64,'+base64.b64encode(open(p,'rb').read()).decode()
I={os.path.basename(f)[:-5]:u(f) for f in glob.glob('img/*.webp')}
C=R+'public/catalogue/';I.update(blanket=u(C+'offset-blanket-1200.webp'),gears=u(C+'processor-drive-components-1-1049.webp'),hd=u(C+'plate-processor-1017.webp'))
import glob as g_
m=json.load(open(R+'src/data/images.json'))
for k in ['cron-ctp-h-series','screen-ctp','ecrm-ctp','agfa-advantage-n','glunz-jensen-offset-processor','cron-ctp','fujifilm-ctp','iwaki-kbr-3xau3m-bellows-pump','processor-spare-07','processor-spare-08','processor-spare-09']:I['o-'+k]=u(C+f"{k}-{m[k]['widths'][-1]}.webp")
s=open('page.html').read().replace('IMAGES',json.dumps(I),1).replace('LOGOS',json.dumps({'w':u(R+'src/assets/logo-on-white.webp'),'k':u(R+'src/assets/logo-on-black.webp')}),1).replace('FONT',u(R+'public/fonts/archivo-variable.woff2','font/woff2'),1)
open('ugs-three-directions.html','w').write(s);print(len(s)//1000,'KB')
