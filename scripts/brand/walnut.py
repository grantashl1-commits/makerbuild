# Walnut vertical-groove panelling, after the walnut-lined snug in Maker
# Build's own home. Seamless; rendered at 2x so it is shown at half size
# (background-size: 768px).
#   python3 scripts/brand/walnut.py public/media/brand/navy
import numpy as np, sys
from PIL import Image

out = sys.argv[1]
BW = 128                      # board width at 2x (64 css px), groove included
BOARDS = 12
W = H = BW * BOARDS           # 1536 square, repeats exactly
GROOVE = 6
rng = np.random.default_rng(21)


def noise(shape, beta, lo, seed, aniso=1.0):
    """Periodic 1/f noise; aniso > 1 stretches features along y (the grain)."""
    r = np.random.default_rng(seed)
    hgt, wid = shape
    fy = np.fft.fftfreq(hgt)[:, None] * aniso; fx = np.fft.fftfreq(wid)[None, :]
    f = np.sqrt(fx**2 + fy**2); f[0, 0] = 1
    a = 1 / f ** (beta / 2); a[f < lo / max(hgt, wid)] = 0
    z = np.real(np.fft.ifft2(a * np.exp(2j * np.pi * r.random((hgt, wid)))))
    return (z - z.mean()) / z.std()


y, x = np.mgrid[0:H, 0:W].astype(np.float32)
b = (x // BW).astype(int)
xl = x % BW
warp = noise((H, W), 3.4, 3, 2, aniso=0.25)          # slow wander of the grain
pores = noise((H, W), 1.6, 40, 3, aniso=14.0)        # fine, long pores
streak = noise((H, W), 2.4, 8, 4, aniso=10.0)        # colour streaks along the grain

# Per board: cut (straight or arched), offset, tone.
arched = rng.random(BOARDS) < 0.55
cx = rng.uniform(0.2, 0.8, BOARDS) * BW
off = rng.uniform(0, 40, BOARDS)
tone = rng.normal(0, 0.06, BOARDS)
SP = 9.0                                              # ring spacing (px)
K = 4                                                 # arches per repeat, keeps the tile seamless

field = np.where(
    arched[b],
    ((xl - cx[b]) / BW) ** 2 * 260 + np.sin(2 * np.pi * K * y / H + b) * 22 + y * 0,
    xl * 0.9,
) + off[b] + warp * 7
ring = (field / SP) % 1.0
late = np.exp(-((ring - 0.82) / 0.09) ** 2)            # soft darker latewood line
t = 0.46 + 0.22 * late + 0.13 * streak + 0.04 * pores + tone[b]


def blur(a, sigma):
    """Periodic gaussian blur, so the tile stays seamless."""
    fy = np.fft.fftfreq(a.shape[0])[:, None]; fx = np.fft.fftfreq(a.shape[1])[None, :]
    return np.real(np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * sigma) ** 2 * (fx**2 + fy**2))))


t = np.clip(blur(t, 0.9), 0, 1)

# Walnut ramp, light to dark.
stops = np.array([[0.0, 0x8c, 0x63, 0x44], [0.35, 0x68, 0x46, 0x30], [0.65, 0x4c, 0x32, 0x22], [1.0, 0x2c, 0x1d, 0x14]], np.float32)
rgb = np.stack([np.interp(t, stops[:, 0], stops[:, i]) for i in (1, 2, 3)], axis=-1) / 255

# Satin sheen and the V-grooves between boards, lit from the left.
sheen = 0.06 * np.exp(-((xl - BW * 0.35) / (BW * 0.5)) ** 2)
rgb = rgb * (1 + sheen[..., None])
g = xl - (BW - GROOVE)
in_groove = g >= 0
wall = np.where(g < GROOVE / 2, 0.55, 0.28)            # left wall catches light, right wall in shade
rgb = np.where(in_groove[..., None], rgb * wall[..., None], rgb)
edge_hi = (g >= -1) & (g < 0)                          # crisp arris on the board edge
rgb = np.where(edge_hi[..., None], np.clip(rgb * 1.18, 0, 1), rgb)

Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(f"{out}/walnut.jpg", quality=86, optimize=True, progressive=True)
print("ok", W, H)
