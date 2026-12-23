"""Builds the dark hero scene and homepage tiles from the real product photos.
Needs opencv-python-headless and numpy. The machines are the supplied photos, cut out and darkened;
only the room behind them is drawn. Run from the repository root: python3 scripts/build-scenes.py"""
import cv2, numpy as np
W, H = 1920, 1000
C = 'design-directions/cutouts/'
rng = np.random.default_rng(3)
def blur(a, s): return cv2.GaussianBlur(a, (0, 0), s)
def save(n, a, q=84): cv2.imwrite(f'src/assets/{n}.webp', np.clip(a, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
hor = 520.; vx = 760.
wall = 20 + 16*np.exp(-((xx-1250)/620)**2 - ((yy-430)/300)**2)
pool = np.exp(-((xx-1330)/760)**2 - ((yy-900)/230)**2)
floor = 15 + 62*pool
k = 1/(1+np.exp(-(yy-hor-40)/16))
base = wall*(1-k) + floor*k
im = np.dstack([base*1.04, base*.99, base*.97]).astype(np.float32)
# ceiling strip lights running back to one vanishing point
L = np.zeros((H, W), np.float32)
for off in (-1500, -520, 520, 1650):
    for z0 in np.arange(1.0, 9, 1.0):
        z1 = z0 + .42
        p = lambda x, z: (vx + x/z, hor - 60 - 560/z)
        q = np.array([p(off-46, z0), p(off+46, z0), p(off+46, z1), p(off-46, z1)], np.float32)
        cv2.fillPoly(L, [q.astype(np.int32)], float(min(1, .42+.1*z0)), cv2.LINE_AA)
R = np.zeros_like(L); fl = cv2.flip(L, 0); m = np.float32([[1, 0, 0], [0, .75, 2*hor-H+300]]); R = cv2.warpAffine(fl, m, (W, H)) * (yy > hor+30)
R = cv2.GaussianBlur(R, (0, 0), sigmaX=16, sigmaY=48)
glow = blur(L, 7)*120 + blur(L, 34)*150 + L*215 + R*70
im += glow[..., None]*np.array([1.0, .97, .93], np.float32)
# faint red light from the left, like the logo
red = np.exp(-((xx-560)/330)**2 - ((yy-690)/230)**2)
im += red[..., None]*np.array([7, 4, 46], np.float32)

def place(im, file, x, bottom, height, bright, soft=0, shadow=None, tint=(1.03, .99, .97)):
    o = cv2.imread(C+file, -1).astype(np.float32); f = height/o.shape[0]
    size = (round(o.shape[1]*f), height); inter = cv2.INTER_AREA if f < 1 else cv2.INTER_CUBIC
    o = cv2.resize(o, size, interpolation=inter); y = bottom-height
    if soft: o = blur(o, soft)
    x0, x1 = max(x, 0), min(x+size[0], W); y1 = min(bottom, H); o = o[:y1-y, x0-x:x1-x]; p = im[y:y1, x0:x1]
    if shadow:
        s = cv2.resize(cv2.imread(C+shadow).astype(np.float32), size, interpolation=inter)[:y1-y, x0-x:x1-x]
        p *= (blur(s, 5)/255)**1.6
    a = o[..., 3:]/255; c = o[..., :3]/255
    c = np.clip(c, 0, 1)**1.35*bright*255
    g = np.linspace(.86, 1.1, c.shape[1], dtype=np.float32)[None, :, None]*np.linspace(1.12, .72, c.shape[0], dtype=np.float32)[:, None, None]
    p[:] = c*g*np.array(tint, np.float32)*a + p*(1-a)
for x, b, h, w in ((905, 735, 400, .42),):   # machines further back
    sh = np.zeros((H, W), np.float32); cv2.ellipse(sh, (x+140, b-8), (190, 24), 0, 0, 360, .8, -1); im *= 1-blur(sh, 14)[..., None]
place(im, 'ecrm-ctp.webp', 880, 740, 420, .55, 1.1)
place(im, 'cron-hero.webp', 940, 975, 660, .97, shadow='cron-shadow.webp')
im += rng.normal(0, 1.8, (H, W, 1)).astype(np.float32)
v = np.clip(1.12 - .55*((xx-W*.6)/W)**2*2 - .3*((yy-H*.5)/H)**2*2, 0, 1); im *= v[..., None]
save('hero', im, 95); save('hero-phone', cv2.resize(im[190:990, 900:1900], (1000, 800)), 92)

def tile(name, src, size, grade, dark=.0, x=.5, y=.5, zoom=1.0, wash=(1, 1, 1)):
    a = cv2.imread(src).astype(np.float32); f = max(size[0]/a.shape[1], size[1]/a.shape[0])*zoom
    a = cv2.resize(a, None, fx=f, fy=f, interpolation=cv2.INTER_AREA if f < 1 else cv2.INTER_CUBIC)
    ox = int((a.shape[1]-size[0])*x); oy = int((a.shape[0]-size[1])*y); a = a[oy:oy+size[1], ox:ox+size[0]]/255
    lum = a.mean(axis=2, keepdims=True); a = (a*(1-dark)+lum*np.array(grade, np.float32)*dark)
    save(name, np.clip(a, 0, 1)**1.25*235*np.array(wash), 82)
S = 'originals/catalogue/'
tile('tile-parts', S+'spares/RaptorPlus_Chemfree_gears_4.jpg.webp', (1000, 660), (.42, .42, 1.25), .42, zoom=1.18, y=.4, wash=(.55, .53, .98))
tile('tile-consumables', S+'Products/CONSUMABLES/Offset Blanket.jpg.webp', (900, 420), (1.15, .7, .55), .30, y=.35)
tile('tile-services', S+'Products/Processor/hd.jpg.webp', (900, 420), (.95, .9, .88), .45, y=.6)
def studio(name, size, items, pos=.68):
    w, h = size; y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    b = 20 + 58*np.exp(-((x-w*pos)/(w*.36))**2 - ((y-h*.72)/(h*.42))**2); a = np.dstack([b*1.05, b, b*.98]).astype(np.float32)
    global W, H; ow, oh = W, H; W, H = w, h
    for it in items: place(a, **it)
    W, H = ow, oh; save(name, a, 82)
studio('tile-machines', (900, 420), [dict(file='screen-ctp.webp', x=430, bottom=352, height=262, bright=.86)])
P = dict(bright=.92)
studio('tile-identify', (900, 420), [dict(file='pump-5520084085.webp', x=560, bottom=250, height=185, **P), dict(file='processor-spare-05.webp', x=430, bottom=215, height=140, **P), dict(file='ctp-plate-processor-brush.webp', x=420, bottom=400, height=135, **P), dict(file='snap-clips.webp', x=745, bottom=405, height=150, **P)])
