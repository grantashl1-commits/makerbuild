# Material palette swatches for project pages, rendered at 1200 px so they
# stay sharp on high-density screens.
#   python3 scripts/brand/materials.py public/media/materials public/media/brand/concrete.jpg public/media/brand/navy/walnut.jpg
import numpy as np, sys
from PIL import Image

out, concrete_src, walnut_src = sys.argv[1:4]
N = 1200


def noise(shape, beta, lo, seed, aniso=1.0):
    r = np.random.default_rng(seed)
    h, w = shape
    fy = np.fft.fftfreq(h)[:, None] * aniso; fx = np.fft.fftfreq(w)[None, :]
    f = np.sqrt(fx**2 + fy**2); f[0, 0] = 1
    a = 1 / f ** (beta / 2); a[f < lo / max(h, w)] = 0
    z = np.real(np.fft.ifft2(a * np.exp(2j * np.pi * r.random((h, w)))))
    return (z - z.mean()) / z.std()


def blur(a, sigma):
    fy = np.fft.fftfreq(a.shape[0])[:, None]; fx = np.fft.fftfreq(a.shape[1])[None, :]
    return np.real(np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * sigma) ** 2 * (fx**2 + fy**2))))


def ramp(t, stops):
    s = np.array(stops, np.float32)
    return np.stack([np.interp(t, s[:, 0], s[:, i]) for i in (1, 2, 3)], axis=-1) / 255


def save(rgb, name):
    Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(f"{out}/{name}", quality=86, optimize=True, progressive=True)


y, x = np.mgrid[0:N, 0:N].astype(np.float32)

# Cedar: vertical shiplap boards, natural oil finish.
BW, GR = 200, 8
rng = np.random.default_rng(31)
b = (x // BW).astype(int); xl = x % BW
nb = N // BW + 1
warp = noise((N, N), 3.4, 3, 12, aniso=0.25)
streak = noise((N, N), 2.4, 8, 13, aniso=10.0)
pores = noise((N, N), 1.6, 40, 14, aniso=14.0)
cx = rng.uniform(0.25, 0.75, nb) * BW; arched = rng.random(nb) < 0.6; tone = rng.normal(0, 0.07, nb)
field = np.where(arched[b], ((xl - cx[b]) / BW) ** 2 * 300 + np.sin(2 * np.pi * 2 * y / N + b) * 30, xl * 0.8) + warp * 8
ring = (field / 11.0) % 1.0
t = 0.42 + 0.24 * np.exp(-((ring - 0.82) / 0.1) ** 2) + 0.12 * streak + 0.04 * pores + tone[b]
rgb = ramp(np.clip(blur(t, 0.9), 0, 1), [[0, 0xc8, 0x8a, 0x5e], [0.4, 0xa8, 0x68, 0x42], [0.7, 0x86, 0x4c, 0x2e], [1, 0x5a, 0x31, 0x1d]])
g = xl - (BW - GR)
rgb = np.where((g >= 0)[..., None], rgb * np.where(g < GR / 2, 0.5, 0.25)[..., None], rgb)
rgb = rgb * (1 + 0.05 * np.exp(-((xl - BW * 0.3) / (BW * 0.5)) ** 2))[..., None]
save(rgb, "cedar.jpg")

# Linea Oblique: painted fibre-cement weatherboard. Each board's face
# tilts slightly, so light falls across it, with a shadow line at the joint.
BW = 240
xl = x % BW
face = xl / BW
light = 0.93 + 0.1 * face                                  # sloped face catches more light toward the joint
grain = noise((N, N), 1.4, 120, 21) * 0.012 + noise((N, N), 3.0, 6, 22) * 0.02
paint = np.array([0x3a, 0x3d, 0x40], np.float32) / 255     # charcoal, satin
rgb = paint[None, None, :] * (light + grain)[..., None]
j = xl - (BW - 10)
rgb = np.where((j >= 0)[..., None], rgb * np.where(j < 3, 1.25, 0.42)[..., None], rgb)
save(rgb, "linea-oblique.jpg")

# Brick: clay veneer in running bond with recessed mortar.
BRW, BRH, M = 228, 74, 11
row = (y // BRH).astype(int)
xs = x + (row % 2) * (BRW / 2)
bu = xs % BRW; bv = y % BRH
bid = (row * 97 + (xs // BRW).astype(int) * 13) % 997
rng = np.random.default_rng(41)
btone = rng.normal(0, 0.08, 997); bhue = rng.normal(0, 0.04, 997)
brick = (bu < BRW - M) & (bv < BRH - M)
speck = (noise((N, N), 0.6, 300, 42) > 2.2).astype(np.float32)
mott = noise((N, N), 2.6, 20, 43) * 0.07 + noise((N, N), 1.2, 150, 44) * 0.045
base = np.array([0x96, 0x62, 0x4b], np.float32) / 255   # muted clay
rgb = base[None, None, :] * (1 + btone[bid] + mott)[..., None]
rgb[..., 0] *= 1 + bhue[bid]
ed = np.minimum.reduce([bu, BRW - M - bu, bv, BRH - M - bv])
rgb = rgb * (0.86 + 0.14 * np.clip(ed / 6, 0, 1))[..., None] * (1 - 0.35 * speck)[..., None]
mortar = np.array([0xb9, 0xb0, 0xa3], np.float32) / 255 * (0.95 + 0.05 * noise((N, N), 1.0, 200, 45))[..., None]
shade = np.where((bv >= BRH - M) & (bv < BRH - M + 4), 0.62, 0.92)   # brick above shades the joint
rgb = np.where(brick[..., None], rgb, mortar * shade[..., None])
save(rgb, "brick.jpg")

# Board-formed concrete: a square crop of the real photograph.
c = Image.open(concrete_src).convert("RGB"); w, h = c.size; s = min(w, h)
c.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2)).resize((N, N), Image.LANCZOS).save(f"{out}/concrete.jpg", quality=86, optimize=True, progressive=True)

# Timber: the walnut panelling.
Image.open(walnut_src).convert("RGB").crop((0, 0, N, N)).save(f"{out}/timber.jpg", quality=86, optimize=True, progressive=True)
print("ok")
