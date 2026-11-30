# Maker Build line logo (navy + bone preview).
# Mark: the two interlocking gables of the original mark, same pitch, drawn as
#   single lines. The right gable's left leg passes under the left gable.
# Wordmark: wide-tracked caps. The A is redrawn as a gable at the mark's pitch
#   with a crossbar (a collar tie), so it is not a Λ.
import math, sys
from shapely.geometry import Polygon, box, LineString
from shapely.ops import unary_union
from shapely import affinity
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import BasePen

ROOT, FONTS = sys.argv[1], sys.argv[2]
APEX_H, HALF = 216.0, 111.7           # original mark: rise 216 over half-span 111.7
PITCH = math.atan2(APEX_H, HALF)       # ~62.65 degrees

def gable(cx, base_y, h, half, t):
    """Single-line gable (two legs), stroke t, legs cut flat at base_y."""
    ax, ay = cx, base_y - h
    a = math.atan2(h, half); ext = t / 2 / math.sin(math.pi / 2 - a)
    pts = []
    leg1 = LineString([(cx - half - 40, base_y + 40 * math.tan(a)), (ax, ay)])
    leg2 = LineString([(ax, ay), (cx + half + 40, base_y + 40 * math.tan(a))])
    shape = unary_union([leg1.buffer(t / 2, cap_style=2, join_style=2, mitre_limit=10),
                         leg2.buffer(t / 2, cap_style=2, join_style=2, mitre_limit=10),
                         LineString([(cx - half - 40, base_y + 40 * math.tan(a)), (ax, ay), (cx + half + 40, base_y + 40 * math.tan(a))]).buffer(t / 2, cap_style=2, join_style=2, mitre_limit=10)])
    return shape.intersection(box(-1e4, -1e4, 1e4, base_y)), (leg1, leg2)

def mark(t=11.0, gap=7.0, stop=False):
    base = 314.0
    L, (l1, l2) = gable(193.7, base, APEX_H, HALF, t)
    R, (r1, r2) = gable(305.5, base, APEX_H, HALF, t)
    if stop:
        # reference-style: right gable's left leg ends where it meets the left gable
        cut = l2.buffer(t / 2 + 0.01, cap_style=2).union(box(-1e4, 206, 249.6, 1e4))
        R = R.difference(box(0, 205.5, 249.6, 400)).difference(l2.buffer(t / 2, cap_style=2))
    else:
        R = R.difference(l2.buffer(t / 2 + gap, cap_style=2))
    return unary_union([L, R])

def path_of(geom, nd=1):
    f = lambda v: f"{v:.{nd}f}".rstrip("0").rstrip(".")
    polys = geom.geoms if hasattr(geom, "geoms") else [geom]
    out = []
    for p in polys:
        for ring in [p.exterior, *p.interiors]:
            c = list(ring.coords)[:-1]
            out.append("M" + "L".join(f"{f(x)} {f(y)}" for x, y in c) + "Z")
    return "".join(out)

class PolyPen(BasePen):
    """Flatten glyph outlines into shapely polygons (even-odd composed)."""
    def __init__(self, gs, tf):
        super().__init__(gs); self.rings = []; self.cur = []; self.tf = tf
    def _moveTo(self, p): self.cur = [self.tf(p)]
    def _lineTo(self, p): self.cur.append(self.tf(p))
    def _curveToOne(self, p1, p2, p3):
        p0 = self.cur[-1]; q = [self.tf(p1), self.tf(p2), self.tf(p3)]
        for i in range(1, 13):
            s = i / 12; u = 1 - s
            self.cur.append(tuple(u**3 * p0[k] + 3 * u * u * s * q[0][k] + 3 * u * s * s * q[1][k] + s**3 * q[2][k] for k in (0, 1)))
    def _qCurveToOne(self, p1, p2):
        p0 = self.cur[-1]; q1, q2 = self.tf(p1), self.tf(p2)
        for i in range(1, 9):
            s = i / 8; u = 1 - s
            self.cur.append(tuple(u * u * p0[k] + 2 * u * s * q1[k] + s * s * q2[k] for k in (0, 1)))
    def _closePath(self):
        if len(self.cur) > 2: self.rings.append(self.cur)
        self.cur = []
    _endPath = _closePath
    def geom(self):
        # Nonzero winding: contours wound like the largest one fill, the
        # opposite way cut holes. Handles overlapping contours correctly.
        if not self.rings: return Polygon()
        def area(r): return sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r))) / 2
        rs = [(area(r), r) for r in self.rings if len(r) > 2]
        sign = 1 if max(rs, key=lambda t: abs(t[0]))[0] > 0 else -1
        fill = unary_union([Polygon(r).buffer(0) for a, r in rs if a * sign > 0])
        holes = unary_union([Polygon(r).buffer(0) for a, r in rs if a * sign < 0])
        return fill.difference(holes)

class Face:
    def __init__(self, files):
        self.fonts = [TTFont(f) for f in files]
        self.upm = self.fonts[0]["head"].unitsPerEm
        self.cap = self.fonts[0]["OS/2"].sCapHeight
    def glyph(self, ch):
        for f in self.fonts:
            c = f.getBestCmap()
            if ord(ch) in c: return f, c[ord(ch)]
        raise KeyError(ch)
    def draw(self, ch, x, size, y_base):
        f, g = self.glyph(ch); gs = f.getGlyphSet(); k = size / self.upm
        pen = PolyPen(gs, lambda p: (x + p[0] * k, y_base - p[1] * k))
        gs[g].draw(pen)
        return pen.geom(), gs[g].width * k
    def stem(self):
        f, g = self.glyph("I"); gs = f.getGlyphSet(); pen = PolyPen(gs, lambda p: p); gs[g].draw(pen)
        x0, _, x1, _ = pen.geom().bounds; return x1 - x0

def gable_A(x, size, y_base, cap, stem, bar=0.4):
    """A as a gable at the mark's pitch, with a collar-tie crossbar."""
    k = size / 1000; C = cap * k; t = stem * k
    half = C / math.tan(PITCH)
    outer = Polygon([(x, y_base), (x + half, y_base - C), (x + 2 * half, y_base)])
    a = math.pi / 2 - PITCH                     # half apex angle
    drop = t / math.sin(a)
    inner_apex = (x + half, y_base - C + drop)
    dx = (C + 50) / math.tan(PITCH)
    inner = Polygon([(inner_apex[0] - dx * 1.0, inner_apex[1] + (C + 50)), inner_apex, (inner_apex[0] + dx, inner_apex[1] + (C + 50))])
    legs = outer.difference(inner)
    yb = y_base - C * bar
    crossbar = box(x, yb - t * 0.42, x + 2 * half, yb + t * 0.42).intersection(outer)
    return unary_union([legs, crossbar]), 2 * half

def text_line(face, s, size, track_em, y_base, stem_A=None, custom_A=True, bar=0.4):
    x = 0; parts = []
    for i, ch in enumerate(s):
        if ch == " ":
            x += face.draw(" ", 0, size, 0)[1] + track_em * size; continue
        if ch == "A" and custom_A:
            g, w = gable_A(x, size, y_base, face.cap, stem_A or face.stem(), bar)
        else:
            g, w = face.draw(ch, x, size, y_base)
        parts.append(g); x += w + (track_em * size if i < len(s) - 1 else 0)
    return unary_union(parts), x

def lockup(face, word="MAKER BUILD", tag="BUILDERS · KINLOCH · TAUPŌ", track=0.5):
    size = 1000; C = face.cap
    wm, W = text_line(face, word, size, track, 0)
    wm = affinity.translate(wm, 0, 0)
    # mark centred above
    mk = mark()
    mx0, my0, mx1, my1 = mk.bounds
    s = (C * 3.1) / (my1 - my0)
    mk = affinity.scale(mk, s, s, origin=(0, 0))
    mx0, my0, mx1, my1 = mk.bounds
    mk = affinity.translate(mk, W / 2 - (mx0 + mx1) / 2, -C - C * 0.95 - my1)
    # tagline + rules
    tsize = 300
    tg, TW = text_line(face, tag, tsize, 0.36, 0, custom_A=False)
    tcap = C * tsize / 1000
    ty = C * 0.62 + tcap
    tg = affinity.translate(tg, W / 2 - TW / 2, ty)
    rule_t = max(face.stem() * tsize / 1000 * 0.9, 9)
    gapr = tsize * 0.9
    ry = ty - tcap / 2
    rules = unary_union([box(0, ry - rule_t / 2, W / 2 - TW / 2 - gapr, ry + rule_t / 2),
                         box(W / 2 + TW / 2 + gapr, ry - rule_t / 2, W, ry + rule_t / 2)])
    g = unary_union([mk, wm, tg, rules])
    return g, wm, W

def vb(geom, pad=0):
    x0, y0, x1, y1 = geom.bounds
    return f"{x0 - pad:.0f} {y0 - pad:.0f} {x1 - x0 + 2 * pad:.0f} {y1 - y0 + 2 * pad:.0f}"

faces = {
    "jost": Face([f"{FONTS}/fontsource-jost-5.3.0/files/jost-latin-300-normal.woff2", f"{FONTS}/fontsource-jost-5.3.0/files/jost-latin-ext-300-normal.woff2"]),
    "barlow": Face([f"{FONTS}/fontsource-barlow-5.3.0/files/barlow-latin-300-normal.woff2", f"{FONTS}/fontsource-barlow-5.3.0/files/barlow-latin-ext-300-normal.woff2"]),
    "tenor": Face([f"{FONTS}/fontsource-tenor-sans-5.3.0/files/tenor-sans-latin-400-normal.woff2", f"{FONTS}/fontsource-tenor-sans-5.3.0/files/tenor-sans-latin-ext-400-normal.woff2"]),
}
ts = ["// Maker Build line logo (navy + bone preview). Generated by the logo script; do not edit by hand.",
      "// Mark: the original interlocking gables at the same pitch, as single lines.",
      "// Wordmark: wide-tracked caps; the A is a gable at the mark's pitch with a collar-tie crossbar.",
      "type Shape = { viewBox: string; d: string };"]
m = mark(); ms = mark(stop=True); mb = mark(t=24, gap=10)
ts.append(f'export const MARK_LINE_BOLD: Shape = {{ viewBox: "{vb(mb, 2)}", d: "{path_of(mb, 2)}" }};')
ts.append(f'export const MARK_LINE: Shape = {{ viewBox: "{vb(m, 2)}", d: "{path_of(m, 2)}" }};')
ts.append(f'export const MARK_LINE_STOP: Shape = {{ viewBox: "{vb(ms, 2)}", d: "{path_of(ms, 2)}" }};')
files = {"mark-line.svg": (vb(m, 2), path_of(m, 2)), "mark-line-bold.svg": (vb(mb, 2), path_of(mb, 2))}
for name, face in faces.items():
    lk, wm, W = lockup(face)
    ts.append(f'export const LOCKUP_{name.upper()}: Shape = {{ viewBox: "{vb(lk, 40)}", d: "{path_of(lk)}" }};')
    ts.append(f'export const WORD_{name.upper()}: Shape = {{ viewBox: "{vb(wm, 4)}", d: "{path_of(wm)}" }};')
    files[f"lockup-{name}.svg"] = (vb(lk, 40), path_of(lk))
    files[f"wordmark-{name}.svg"] = (vb(wm, 4), path_of(wm))
open(f"{ROOT}/src/components/brand-line.ts", "w").write("\n".join(ts) + "\n")
for fn, (v, d) in files.items():
    open(f"{ROOT}/public/media/brand/navy/{fn}", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{v}"><path fill="#000" fill-rule="evenodd" d="{d}"/></svg>')
print({k: len(v[1]) for k, v in files.items()})
