# Standing-seam panel under soft raking light, in a given navy.
import numpy as np, sys
from PIL import Image
out = sys.argv[1]
rng = np.random.default_rng(3)
W, H, pitch = 1760, 880, 110
def noise(n, beta, lo):
    fx = np.fft.fftfreq(n)[:, None]; fy = np.fft.fftfreq(n)[None, :]
    f = np.sqrt(fx**2 + fy**2); f[0, 0] = 1
    a = 1 / f ** (beta / 2); a[f < lo / n] = 0
    z = np.real(np.fft.ifft2(a * np.exp(2j * np.pi * rng.random((n, n)))))
    return (z - z.mean()) / z.std()
mott = np.tile(noise(1024, 3.0, 2), (1, 2))[:H, :W] * 0.5 + np.tile(noise(1024, 1.0, 80), (1, 2))[:H, :W] * 0.12
x = np.arange(W, dtype=np.float32); p = (x % pitch) / pitch
prof = np.where(p > 0.955, 1.0, 0.0) - 0.18 * np.sin(np.pi * np.clip(p / 0.955, 0, 1))
prof = np.convolve(np.pad(prof, 3, mode="wrap"), np.ones(5) / 5, "same")[3:-3]
shade = np.clip(np.gradient(prof) * -9.0, -1, 1)
ramp = np.linspace(0.14, -0.1, W)
def make(base, light, dark, name, mott_amt):
    base = np.array(base, np.float32); light = np.array(light, np.float32); dark = np.array(dark, np.float32)
    v = shade[None, :] * 0.5 + ramp[None, :] + mott * mott_amt
    img = base + np.clip(v, 0, 1)[..., None] * (light - base) + np.clip(-v, 0, 1)[..., None] * (dark - base)
    Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(f"{out}/{name}", quality=84, optimize=True, progressive=True)
h = lambda s: tuple(int(s[i:i+2], 16) for i in (1, 3, 5))
make(h("#24374d"), h("#4a6482"), h("#101d2c"), "seam-faded.jpg", 0.12)
make(h("#03203d"), h("#2a4f78"), h("#000a17"), "seam-navy.jpg", 0.1)
print("ok")
