import cv2,numpy as np
R='/home/claude/ugs/originals/catalogue/Products/'
def sil(im,t):
    v=(im/255.)**5*255; m=(v.min(axis=2)<t).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=max(c,key=cv2.contourArea); return cv2.approxPolyDP(c,1.0,True)
def soft(h,w,c,cut=None,inset=1):
    k=4; m=np.zeros((h*k,w*k),np.uint8); cv2.fillPoly(m,[(c.astype(np.float32)*k+k/2).astype(np.int32)],255)
    if cut is not None:
        n=np.zeros_like(m); cv2.fillPoly(n,[(np.array(cut)*k).astype(np.int32)],255); m&=n
    m=cv2.erode(m,cv2.getStructuringElement(2,(2*inset*k+1,)*2)); return cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)
im=cv2.imread(R+'Processor/GLUNZ &JENSEN OFFSET PROCESSOR.jpg.webp');h,w=im.shape[:2]
a=soft(h,w,sil(im,232),[(160,0),(1010,0),(1010,312),(953,312),(950,523),(617,588),(377,528),(363,381),(160,381)]);ys,xs=np.where(a>9);o=np.dstack([im,a])[ys.min():ys.max()+1,xs.min():xs.max()+1]
cv2.imwrite('img/glunz-hero.webp',o,[1*cv2.IMWRITE_WEBP_QUALITY,92]);G=o
im=cv2.imread(R+'CTP/New CRON/CRON CTP- H Series.jpg.webp');h,w=im.shape[:2]
cut=[(0,0),(1600,0),(1600,640),(1513,706),(1166,950),(980,849),(965,843),(917,836),(917,880),(652,1026),(236,684),(200,640),(0,600)]
a=soft(h,w,sil(im,200),cut);Y,X=slice(28,1062),slice(30,1545)
cv2.imwrite('img/cron-hero.webp',np.dstack([im,a])[Y,X],[cv2.IMWRITE_WEBP_QUALITY,90]);cv2.imwrite('img/cron-shadow.webp',im[Y,X],[cv2.IMWRITE_WEBP_QUALITY,80])
def on(o,bg):
    b=np.zeros(o.shape[:2]+(3,));b[:]=bg;al=o[:,:,3:]/255;return (o[:,:,:3]*al+b*(1-al)).astype(np.uint8)
g=on(G,(31,20,200));c=np.dstack([im,a])[Y,X];s=im[Y,X]/255.*np.array((0,185,247));al=c[:,:,3:]/255;c=(c[:,:,:3]*al+s*(1-al)).astype(np.uint8)
W=np.zeros((1034+g.shape[0],1515,3),np.uint8);W[:1034]=c;W[1034:,:g.shape[1]]=g;cv2.imwrite('hero.png',W)
