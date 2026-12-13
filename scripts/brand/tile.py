# Glazed navy finger tile in vertical stack bond, after the navy tiled
# bathroom in Maker Build's own home. Seamless; rendered at 2x so it is shown
# at half size (background-size: 768px).
#   python3 scripts/brand/tile.py public/media/brand/navy
import numpy as np, sys
from PIL import Image

out = sys.argv[1]
TW, TH, G = 96, 384, 4          # tile + grout, px at 2x (48 x 192 css px on screen)
COLS, ROWS = 16, 4
W, H = TW * COLS, TH * ROWS     # 1536 square, repeats exactly
R = 9                            # radius of the rounded glaze edge


def noise(n, beta, lo, seed):
    rng = np.random.default_rng(seed)
    fx = np.fft.fftfreq(n)[:, None]; fy = np.fft.fftfreq(n)[None, :]
    f = np.sqrt(fx**2 + fy**2); f[0, 0] = 1
    a = 1 / f ** (beta / 2); a[f < lo / n] = 0
    z = np.real(np.fft.ifft2(a * np.exp(2j * np.pi * rng.random((n, n)))))
    return (z - z.mean()) / z.std()


y, x = np.mgrid[0:H, 0:W].astype(np.float32)
u = x % TW; v = y % TH                      # position inside a tile cell
col = (x // TW).astype(int); row = (y // TH).astype(int)
w, h = TW - G, TH - G                        # glazed face (grout sits right/bottom)
inside = (u < w) & (v < h)

# Height: flat face that rolls off at the edges, plus a faint glaze wave.
d = np.minimum.reduce([u + 0.5, w - u - 0.5, v + 0.5, h - v - 0.5])
edge = np.clip(d / R, 0, 1)
height = np.where(inside, np.sin(edge * np.pi / 2) ** 0.8, 0.0)
wave = noise(W, 3.2, 6, 11)
height = height + np.where(inside, wave * 0.035, 0)

gy, gx = np.gradient(height * 9.0)
n = np.dstack([-gx, -gy, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
L = np.array([-0.45, -0.55, 0.70]); L /= np.linalg.norm(L)
Hv = L + np.array([0, 0, 1.0]); Hv /= np.linalg.norm(Hv)
diffuse = np.clip(n @ L, 0, 1)
flat = float(np.array([0, 0, 1.0]) @ L)
spec = np.clip(n @ Hv, 0, 1) ** 60

# Every tile is a slightly different firing.
rng = np.random.default_rng(7)
tone = rng.normal(0, 0.055, (ROWS, COLS)).astype(np.float32)
sheen = rng.uniform(0.0, 1.0, (ROWS, COLS)).astype(np.float32)
t = tone[row, col]
# A soft, broad reflection running down part of each tile, as on gloss tile.
band_x = sheen[row, col] * w
band = np.exp(-((u - band_x) / (w * 0.35)) ** 2) * (0.25 + 0.75 * (v / h))
micro = noise(W, 2.6, 40, 5) * 0.014 + noise(W, 3.0, 8, 9) * 0.022  # smooth glaze, no grain


def make(tile, tile_edge, grout, name, gloss):
    tile = np.array(tile, np.float32) / 255; tile_edge = np.array(tile_edge, np.float32) / 255
    grout = np.array(grout, np.float32) / 255
    # Glaze is thinner (lighter) on the rounded edges.
    base = tile[None, None, :] * (1 - (1 - edge)[..., None] * 0.6) + tile_edge[None, None, :] * ((1 - edge)[..., None] * 0.6)
    lit = base * (1 + t[..., None] + micro[..., None]) * (0.8 + 0.2 * (diffuse / flat))[..., None]
    lit = lit + (spec * 0.55 * gloss)[..., None] + (band * 0.045 * gloss)[..., None]
    gr = grout[None, None, :] * (0.92 + 0.08 * (noise(W, 1.0, 120, 3) * 0.5 + 0.5))[..., None]
    # Tiles shade the grout just below and to the right of them.
    shadow = np.where(~inside & ((u < w + 2) & (v < h) | (v < h + 2) & (u < w)), 0.78, 1.0)
    img = np.where(inside[..., None], lit, gr * shadow[..., None])
    Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(f"{out}/{name}", quality=86, optimize=True, progressive=True)


hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
make(hx("#2b3f57"), hx("#3d5672"), hx("#5f6b7a"), "tile-faded.jpg", 1.0)
make(hx("#0b2846"), hx("#1d4066"), hx("#364a61"), "tile-navy.jpg", 1.1)
print("ok", W, H)
