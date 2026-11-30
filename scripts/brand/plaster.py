# Raw lime-plaster relief, lit by low raking light. Seamless (FFT noise is periodic).
import numpy as np, sys
from PIL import Image
out = sys.argv[1]
N = 1024

def fnoise(rng, beta, lo=1.0, aniso=None):
    fx = np.fft.fftfreq(N)[:, None]; fy = np.fft.fftfreq(N)[None, :]
    if aniso:
        ang, k = aniso
        c, s = np.cos(ang), np.sin(ang)
        u = fx * c + fy * s; v = -fx * s + fy * c
        f = np.sqrt((u * k) ** 2 + v ** 2)
    else:
        f = np.sqrt(fx ** 2 + fy ** 2)
    f[0, 0] = 1
    amp = 1 / f ** (beta / 2); amp[np.sqrt(fx**2 + fy**2) < lo / N] = 0
    z = np.real(np.fft.ifft2(amp * np.exp(2j * np.pi * rng.random((N, N)))))
    return (z - z.mean()) / z.std()

def plaster(seed, base, relief=1.0, albedo=0.03, light=(-0.55, -0.6, 0.58), contrast=0.22):
    rng = np.random.default_rng(seed)
    h = 1.0 * fnoise(rng, 3.8, 1)                       # soft undulation of a hand-finished wall
    h += 0.07 * fnoise(rng, 2.4, 10, (0.5, 2.2))        # float strokes, one direction
    h += 0.06 * fnoise(rng, 2.4, 10, (2.1, 2.0))        # and across
    h += 0.05 * fnoise(rng, 1.4, 60)                   # sand
    p = fnoise(rng, 1.2, 70)
    h -= 0.45 * np.clip(p - 2.2, 0, None)               # pores
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    k = 9.0 * relief
    nx, ny, nz = -gx * k, -gy * k, np.ones_like(h)
    n = np.sqrt(nx**2 + ny**2 + nz**2)
    L = np.array(light); L = L / np.linalg.norm(L)
    sh = (nx * L[0] + ny * L[1] + nz * L[2]) / n
    sh = (sh - sh.mean()) / (sh.std() + 1e-6)
    tint = fnoise(rng, 3.2, 2)
    v = 1 + contrast * np.tanh(sh * 0.6) + albedo * tint
    img = np.array(base, np.float32)[None, None, :] * v[..., None]
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))

hexrgb = lambda h: tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
plaster(11, hexrgb("#e9e1d3"), relief=1.0, contrast=0.07, albedo=0.012).save(f"{out}/plaster-bone.jpg", quality=84, optimize=True, progressive=True)
plaster(12, hexrgb("#0b2540"), relief=1.0, contrast=0.22, albedo=0.03).save(f"{out}/plaster-navy.jpg", quality=84, optimize=True, progressive=True)
print("ok")
