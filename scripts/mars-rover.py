"""Pictures for the way down to Perseverance (src/space/rover/), into public/space/mars/.

Orbital: USGS Astrogeology's public domain mosaics on AWS (Viking colour; the Mars 2020 landing mosaics from CTX and
HiRISE), cut around the landing place and tinted. Surroundings: NASA's Mastcam-Z first 360-degree panorama
(PIA24264, NASA/JPL-Caltech/ASU/MSSS), 3840 px wide from Wikimedia Commons, with the rover itself painted out.

The models are NASA's too (github.com/nasa/NASA-3D-Resources, free and without copyright), slimmed into
public/space/{perseverance,ingenuity}.glb. Keep the parts apart, the app names them:
  npx @gltf-transform/cli@4.5 optimize IN.glb OUT.glb --compress meshopt --texture-compress webp \\
    --texture-size 1024 --simplify false --join false --flatten false --instance false --palette false
(512 for the helicopter.)

  pip install rasterio pillow numpy
  python3 scripts/mars-rover.py path/to/panorama.jpg      (reads some 600 MB: several minutes)
"""
import math, os, sys, tempfile
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.windows import from_bounds
from PIL import Image, ImageDraw, ImageFilter

OUT = 'public/space/mars/'
MOSAICS = '/vsicurl/https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/'
VIKING = 'Mars_Viking_MDIM21_ClrMosaic_global_232m.tif'
CTX = 'mars2020_trn/CTX/ScienceInvestigationMaps_JPL/M20_JezeroCrater_CTXortho_mosaic_5m.tif'
HIRISE = 'mars2020_trn/HiRISE/JEZ_hirise_soc_006_orthoMosaic_25cm_Eqc_latTs0_lon0_first.tif'
# Where it landed
LAT, LON = 18.4447, 77.4508
# Each picture: its mosaic and how many km of ground across (ACROSS in src/space/rover/descend.ts)
PICTURES = [(VIKING, 1500), (VIKING, 240), (CTX, 60), (CTX, 15), (HIRISE, 5), (HIRISE, 0.7)]


def crop(path, km, px=1024):
    with rasterio.open(MOSAICS + path) as d:
        crs = d.crs.to_dict()
        metres = math.pi / 180 * (crs.get('R') or crs.get('a'))
        x = (LON - crs.get('lon_0', 0)) * metres * math.cos(math.radians(crs.get('lat_ts', 0)))
        y = LAT * metres
        hx, hy = km * 500 / math.cos(math.radians(LAT)), km * 500
        window = from_bounds(x - hx, y - hy, x + hx, y + hy, d.transform)
        a = d.read(window=window, out_shape=(d.count, px, px), boundless=True, fill_value=0, resampling=Resampling.average)
    return a[:3].transpose(1, 2, 0).astype(float) if len(a) >= 3 else a[0].astype(float)


def tinted(a):
    """Mars colour for black and white pictures, the colour one brought to the same"""
    light = a @ [0.3, 0.55, 0.15] if a.ndim == 3 else a
    light = ((light - light.mean()) * min(1.5, 46 / light.std()) + 122).clip(0, 255)
    stops = [0, 70, 128, 190, 255]
    ramp = np.array([[26, 14, 10], [92, 55, 39], [148, 98, 68], [194, 145, 103], [240, 207, 166]])
    return Image.fromarray(np.stack([np.interp(light, stops, ramp[:, c]) for c in range(3)], 2).astype('uint8'))


def surroundings(panorama):
    """An equirectangular picture of all round, sky to feet"""
    p = np.asarray(Image.open(panorama).convert('RGB'))
    H,W=p.shape[:2]; HOR=300; DEG=360/W
    # the rover itself, to be covered with the ground beside it
    hole=[(850,610),(880,325),(985,185),(1050,178),(1150,200),(1220,245),(1290,265),(1310,320),(1420,355),(1490,330),(1530,262),(1700,262),(1710,370),(1790,395),(1850,460),(2000,470),(2000,627),(0,627),(0,475),(230,460),(450,490),(640,500),(660,455),(800,440),(820,380),(870,350)]
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([(x*1.92,y*1.92) for x,y in hole],fill=255)
    m=np.asarray(m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10)))/255
    def fold(v,lo,hi):
        n=hi-lo; v=(v-lo)%(2*n); return lo+np.where(v<n,v,2*n-1-v)
    out=4096; full=int(round(180/DEG)); top=int(round(HOR-90/DEG))
    ys=np.arange(full)+top
    xs=np.arange(W)
    dx=fold(xs,0,1440)
    sky=p[2:14].mean(0)
    rows=[]
    donor=p[fold(np.where(ys>HOR+20,ys,HOR+20),HOR+20,840)[:,None],dx[None,:]].astype(float)
    res=np.zeros((full,W,3))
    for i,y in enumerate(ys):
        if y<2: res[i]=sky
        elif y<H:
            a=m[y][:,None]; res[i]=p[y]*(1-a)+donor[i]*a
        else: res[i]=donor[i]
    # the zenith: one deeper tone
    for i,y in enumerate(ys):
        if y<14:
            t=min(1,(14-y)/400); res[i]=res[i]*(1-t)+sky.mean(0)*0.8*t
    Image.fromarray(res.clip(0,255).astype('uint8')).resize((4096,2048),Image.LANCZOS).save(OUT + 'around.webp',quality=80,method=6)


os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
os.makedirs(OUT, exist_ok=True)
surroundings(sys.argv[1])
for i, (mosaic, km) in enumerate(PICTURES):
    tinted(crop(mosaic, km)).save(f'{OUT}{i}.webp', quality=78, method=6)
    print(f'{i}: {km} km')
