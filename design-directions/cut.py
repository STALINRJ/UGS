import cv2,numpy as np,json
R='/home/claude/ugs/originals/catalogue/'
mp={e['id']:e['src'] for e in json.load(open('/home/claude/ugs/scripts/image-map.json'))}
tol={'ecrm-ctp':13,'cron-ctp-h-series':3,'glunz-jensen-offset-processor':2,'agfa-advantage-n-dl':3}
ids=[i for i in mp if i not in('offset-blanket','plate-processor','rip-station','heater','spinner','processor-drive-components-1','processor-drive-components-2','can-ld-components-2')]
tiles=[]
for i in ids:
    im=cv2.imread(R+mp[i]);h,w=im.shape[:2];c=6 if 'brush' in i else (30 if 'can-ld' in i else 2)
    im=im[c:h-c,c:w-c];h,w=im.shape[:2]
    t=tol.get(i,6);b=im.copy();m=np.zeros((h+2,w+2),np.uint8)
    pts=[(x,y) for x in range(0,w,7) for y in(0,h-1)]+[(x,y) for y in range(0,h,7) for x in(0,w-1)]
    bg=np.median(np.array([im[y,x] for x,y in pts]),axis=0)
    for x,y in pts:
        if not m[y+1,x+1] and np.abs(im[y,x].astype(int)-bg).max()<=t+4: cv2.floodFill(b,m,(x,y),0,(t,)*3,(t,)*3,4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
    if i=='cron-ctp-h-series':
        g=im.min(axis=2); b2=im.copy(); b2[g<120]=0; m[:]=0
        for x,y in pts:
            if g[y,x]>235 and not m[y+1,x+1]: cv2.floodFill(b2,m,(x,y),0,(3,)*3,(3,)*3,4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
    a=255-m[1:-1,1:-1]
    if i in('snap-clips','processor-spare-05','processor-spare-13','processor-spare-06','processor-spare-04','processor-spare-02','processor-spare-10','iwaki-kbr-3xau3m-bellows-pump'):
        w_=(im.min(axis=2)>=253).astype(np.uint8); n,l,s,_=cv2.connectedComponentsWithStats(w_,connectivity=4)
        for k in range(1,n):
            if s[k,4]>(4000 if 'iwaki' in i else 60): a[l==k]=0
    n,l,s,_=cv2.connectedComponentsWithStats(a)      # drop specks
    big=s[1:,4].max();
    for k in range(1,n):
        if s[k,4]<big*.02:a[l==k]=0
    a=cv2.erode(a,np.ones((3,3),np.uint8),iterations=2 if i in('cron-ctp-h-series','iwaki-kbr-3xau3m-bellows-pump') else 1);a=cv2.GaussianBlur(a,(3,3),0)
    ys,xs=np.where(a>20);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    o=np.dstack([im,a])[y0:y1,x0:x1];cv2.imwrite(f'img/{i}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88]);print(i,o.shape[1],o.shape[0]);tiles.append((i,o))
S=np.zeros((1500,2100,3),np.uint8);S[:]=(38,32,30);S[:,1050:]=(0,184,245)
for k,(i,o) in enumerate(tiles):
    f=min(230/o.shape[1],230/o.shape[0]);r=cv2.resize(o,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);y,x=k//8*250+10,k%8*260+10
    p=S[y:y+r.shape[0],x:x+r.shape[1]];al=r[:,:,3:]/255;p[:]=(r[:,:,:3]*al+p*(1-al)).astype(np.uint8)
cv2.imwrite('cuts.png',S)
